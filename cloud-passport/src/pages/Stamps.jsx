import React, { useState, useEffect } from 'react';
import { generateClient } from 'aws-amplify/api';
import { getCurrentUser } from 'aws-amplify/auth';
import { listEvents, listAttendances } from '../graphql/queries';

export default function Stamps() {
  const [stamps, setStamps] = useState([]);
  const [rareStamps, setRareStamps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStamps() {
      try {
        const client = generateClient();
        const { userId } = await getCurrentUser();
        const [eRes, aRes] = await Promise.all([
          client.graphql({ query: listEvents }),
          client.graphql({ query: listAttendances, variables: { filter: { userID: { eq: userId } } } })
        ]);
        
        const allEvents = eRes.data.listEvents.items || [];
        const myAtts = aRes.data.listAttendances.items || [];

        const merged = allEvents.map(event => {
          const att = myAtts.find(a => a.eventID === event.id);
          return { 
            ...event, 
            collected: !!att, 
            earnedDate: att ? new Date(att.createdAt) : null 
          };
        });

        // STRICT SORTING: Collected stamps first (newest to oldest), then uncollected stamps
        merged.sort((a, b) => {
          if (a.collected && b.collected) return b.earnedDate - a.earnedDate; 
          if (a.collected) return -1;
          if (b.collected) return 1;
          return 0;
        });

        setStamps(merged.filter(s => s.xp_reward < 500)); 
        setRareStamps(merged.filter(s => s.xp_reward >= 500)); 
      } catch (err) { console.error(err); } finally { setLoading(false); }
    }
    loadStamps();
  }, []);

  if (loading) return <div style={{ padding: '50px', textAlign: 'center', fontWeight: '700', color: 'var(--ink)' }}>SYNCING REWARDS...</div>;

  // FORMATS DATE EXACTLY AS: "3 MAY 26"
  const formatDate = (date) => {
    if (!date) return '';
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: '2-digit' }).toUpperCase();
  };

  const renderGrid = (items) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '15px' }}>
      {items.map(s => (
        <div key={s.id} style={{ border: s.collected ? '1px solid var(--ep-line)' : '1.5px dashed var(--line)', padding: '15px 5px', textAlign: 'center', backgroundColor: s.collected ? 'var(--paper)' : 'var(--bg)', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
          <img src={s.emoji || "/icons/speaker.svg"} style={{ width: '40px', height: '40px', objectFit: 'contain', marginBottom: '8px', filter: s.collected ? 'none' : 'grayscale(1) opacity(0.2)' }} alt="stamp" />
          <div style={{ fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', wordWrap: 'break-word' }}>{s.name}</div>
          
          {s.collected && (
            <div style={{ fontSize: '9px', color: 'var(--muted)', marginTop: '8px', fontWeight: 'bold', borderTop: '2px dotted #ccc', paddingTop: '6px', width: '100%' }}>
              ACQUIRED:<br/><span style={{ color: 'var(--ink)' }}>{formatDate(s.earnedDate)}</span>
            </div>
          )}
          
          {s.collected && (
            <div style={{ position: 'absolute', top: '-6px', right: '-6px', backgroundColor: '#FF6200', border: '1px solid var(--ep-line)', width: '18px', height: '18px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow)' }}>
              <img src="/icons/check.png" style={{ width: '10px' }} alt="check" />
            </div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div style={{ backgroundColor: 'var(--paper)', padding: '25px', color: 'var(--ink)', boxSizing: 'border-box' }}>
      <h2 style={{ marginTop: 0, fontWeight: '700', fontSize: '18px', borderBottom: '1px solid var(--ep-line)', paddingBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <img src="/brand/sbg-checker.png" alt="AWS SBG" style={{ height: '26px', width: '26px', borderRadius: '6px' }} />
          [ STAMP LOG ]
        </h2>

      <div style={{ marginBottom: '40px', marginTop: '20px' }}>
        <h3 style={{ fontSize: '13px', fontWeight: '700', backgroundColor: '#B052FF', color: 'white', display: 'inline-block', padding: '5px 15px', marginBottom: '15px' }}>
          RARE COLLECTIONS
        </h3>
        {rareStamps.length === 0 ? (
          <div style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--muted)' }}>NO RARE STAMPS DISCOVERED YET.</div>
        ) : renderGrid(rareStamps)}
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ fontSize: '13px', fontWeight: '700', backgroundColor: 'var(--night)', color: 'white', display: 'inline-block', padding: '5px 15px', marginBottom: '15px' }}>
          ALL MISSION BADGES
        </h3>
        {stamps.length === 0 ? (
          <div style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--muted)' }}>NO DATA FOUND</div>
        ) : renderGrid(stamps)}
      </div>
    </div>
  );
}