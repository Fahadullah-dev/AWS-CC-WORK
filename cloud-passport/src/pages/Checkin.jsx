import React, { useState, useEffect, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { generateClient } from 'aws-amplify/api';
import { createAttendance, updateUser } from '../graphql/mutations';
import { getEvent, getUser, listAttendances } from '../graphql/queries';
import { listAll } from '../utils/listAll';

const CUSTOM_GET_USER = `
  query GetUser($id: ID!) {
    getUser(id: $id) {
      id xp tier xp_history
    }
  }
`;

const CUSTOM_UPDATE_USER = `
  mutation UpdateUser($input: UpdateUserInput!) {
    updateUser(input: $input) { id }
  }
`;

export default function Checkin({ user }) {
  const client = generateClient();
  const [scanning, setScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState('SENSORS OFFLINE');
  const scannerRef = useRef(null);
  const isProcessingRef = useRef(false); // THE LOCK TO PREVENT MULTIPLE SCANS
  
  const userId = user?.userId;

  useEffect(() => {
    if (scanning) {
      scannerRef.current = new Html5Qrcode("qr-reader");
      
      scannerRef.current.start(
        { facingMode: "environment" }, 
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decodedText) => {
          processScannedCode(decodedText);
        },
        (errorMessage) => { /* Silently ignore read errors while aiming */ }
      ).catch(err => {
        console.error("Camera access failed", err);
        setScanStatus("ERROR: CAMERA ACCESS DENIED");
        setScanning(false);
      });
    }

    return () => {
      if (scannerRef.current && scannerRef.current.isScanning) {
        scannerRef.current.stop().catch(console.error);
      }
    };
  }, [scanning]);

  const stopScanner = async () => {
    if (scannerRef.current && scannerRef.current.isScanning) {
      await scannerRef.current.stop();
    }
    setScanning(false);
    setScanStatus('SENSORS OFFLINE');
    isProcessingRef.current = false;
  };

  async function processScannedCode(text) {
    if (isProcessingRef.current) return; // IF ALREADY PROCESSING, IGNORE THIS SCAN!
    isProcessingRef.current = true; 
    setScanStatus("ANALYZING PAYLOAD...");
    
    try {
      const data = JSON.parse(text);
      const currentTime = Date.now();
      const timeDifference = currentTime - data.timestamp;

      if (timeDifference > 15000) {
        setScanStatus("ERROR: CODE EXPIRED. RE-SCAN PROJECTOR");
        return;
      }

      setScanStatus("SYNCING WITH DATABASE...");

      const alreadyClaimed = await listAll(client, listAttendances, 'listAttendances', {
        filter: { userID: { eq: userId }, eventID: { eq: data.eventId } }
      });

      if (alreadyClaimed.length > 0) {
        setScanStatus("ERROR: REWARD ALREADY CLAIMED");
        return;
      }

      const eventRes = await client.graphql({ query: getEvent, variables: { id: data.eventId } });
      const eventData = eventRes.data.getEvent;
      
      if (!eventData) {
        setScanStatus("ERROR: EVENT NOT FOUND");
        return;
      }

      const userProfileRes = await client.graphql({ query: CUSTOM_GET_USER, variables: { id: userId } });
      const userProfile = userProfileRes.data.getUser;
      
      const newXp = (userProfile.xp || 0) + eventData.xp_reward;
      let newTier = "EXPLORER";
      if (newXp >= 1200) newTier = "BUILDER";
      if (newXp >= 2600) newTier = "ARCHITECT";
      if (newXp >= 4000) newTier = "MASTER";

      const history = userProfile.xp_history ? JSON.parse(userProfile.xp_history) : [];
      history.push({
        date: new Date().toISOString(),
        reason: `Event: ${eventData.name}`,
        amount: eventData.xp_reward
      });

      await Promise.all([
        client.graphql({ 
          query: createAttendance, 
          variables: { input: { eventID: data.eventId, userID: userId } } 
        }),
        client.graphql({
          query: CUSTOM_UPDATE_USER,
          variables: { input: { id: userId, xp: newXp, tier: newTier, xp_history: JSON.stringify(history) } }
        })
      ]);

      setScanStatus(`SUCCESS: +${eventData.xp_reward} XP UNLOCKED!`);

    } catch (e) {
      console.error(e);
      setScanStatus("ERROR: INVALID PAYLOAD FORMAT");
    }
  }

  return (
  <div style={{ backgroundColor: 'var(--paper)', padding: '25px', color: 'var(--ink)', boxSizing: 'border-box', position: 'relative' }}>

    {scanStatus !== 'SENSORS OFFLINE' && !scanStatus.includes('CALIBRATING') && (
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.95)', zIndex: 9999, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
        <h1 style={{ color: scanStatus.includes('SUCCESS') ? '#10b981' : scanStatus.includes('ERROR') ? '#E5484D' : '#FF6200', textAlign: 'center', fontSize: '32px', fontWeight: '700', textTransform: 'uppercase', marginBottom: '40px', wordWrap: 'break-word', maxWidth: '800px' }}>
          {scanStatus}
        </h1>
        {(scanStatus.includes('SUCCESS') || scanStatus.includes('ERROR')) && (
          <button onClick={stopScanner} style={{ padding: '20px 40px', backgroundColor: 'var(--paper)', color: 'var(--ink)', fontSize: '18px', fontWeight: '700', border: '1px solid var(--ep-line)', cursor: 'pointer', boxShadow: 'var(--shadow)' }}>
            DISMISS AND RETURN
          </button>
        )}
      </div>
    )}

    <h2 style={{ marginTop: 0, fontWeight: '700', fontSize: '18px', borderBottom: '1px solid var(--ep-line)', paddingBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
      <img src="/brand/sbg-checker.png" alt="AWS SBG" style={{ height: '26px', width: '26px', borderRadius: '6px' }} />
        [ QR SCANNER ]
      </h2>

      <div style={{ marginTop: '20px' }}>
        <div style={{ 
          width: '100%', aspectRatio: '1/1', backgroundColor: '#000', 
          border: '1px solid var(--ep-line)', position: 'relative', overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'
        }}>
          <div style={{ position: 'absolute', top: '15px', left: '15px', width: '25px', height: '25px', borderTop: '4px solid #FF6200', borderLeft: '4px solid #FF6200', zIndex: 10 }}></div>
          <div style={{ position: 'absolute', top: '15px', right: '15px', width: '25px', height: '25px', borderTop: '4px solid #FF6200', borderRight: '4px solid #FF6200', zIndex: 10 }}></div>
          <div style={{ position: 'absolute', bottom: '15px', left: '15px', width: '25px', height: '25px', borderBottom: '4px solid #FF6200', borderLeft: '4px solid #FF6200', zIndex: 10 }}></div>
          <div style={{ position: 'absolute', bottom: '15px', right: '15px', width: '25px', height: '25px', borderBottom: '4px solid #FF6200', borderRight: '4px solid #FF6200', zIndex: 10 }}></div>

          <div id="qr-reader" style={{ width: '100%', height: '100%', display: scanning ? 'block' : 'none' }}></div>

          {!scanning && (
            <div style={{ textAlign: 'center', zIndex: 5, padding: '20px' }}>
              <button onClick={() => { setScanning(true); setScanStatus("CALIBRATING OPTICS..."); }}
                style={{ backgroundColor: '#FF6200', color: 'var(--ink)', border: '1px solid var(--ep-line)', padding: '12px 20px', fontWeight: '700', fontSize: '12px', cursor: 'pointer', boxShadow: 'var(--shadow)', display: 'flex', alignItems: 'center', gap: '8px', margin: '0 auto' }}>
                <img src="/icons/camera.png" alt="Camera" style={{ width: '16px', height: '16px' }} />
                ACTIVATE CAMERA
              </button>
            </div>
          )}
        </div>

        {scanning && (
            <div style={{ textAlign: 'center', marginTop: '15px' }}>
              <button onClick={stopScanner}
                style={{ backgroundColor: '#E5484D', color: 'white', border: '1px solid var(--ep-line)', padding: '10px 20px', fontWeight: '700', fontSize: '12px', cursor: 'pointer', boxShadow: 'var(--shadow)' }}>
                CANCEL SCAN
              </button>
            </div>
        )}
      </div>
    </div>
  );
}