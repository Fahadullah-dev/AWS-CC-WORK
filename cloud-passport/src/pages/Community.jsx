import React, { useState, useEffect } from 'react';
import { generateClient } from 'aws-amplify/api';
import { getCurrentUser } from 'aws-amplify/auth';
import { listUsers } from '../graphql/queries';
import html2canvas from 'html2canvas';

const TIER_ICONS = {
  EXPLORER: '/icons/explorer.svg',
  BUILDER: '/icons/builder.svg',
  ARCHITECT: '/icons/architect.svg',
  MASTER: '/icons/master.svg'
};

export default function Community() {
  const [users, setUsers] = useState([]);
  const [myProfile, setMyProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const client = generateClient();
        const { userId } = await getCurrentUser();
        const res = await client.graphql({ query: listUsers });
        
        const allUsers = res.data.listUsers.items || [];
        setUsers(allUsers.sort((a, b) => (b.xp || 0) - (a.xp || 0)));
        setMyProfile(allUsers.find(u => u.id === userId));
      } catch (err) { console.error(err); } finally { setLoading(false); }
    }
    loadData();
  }, []);

  const downloadCard = async () => {
    const element = document.getElementById('linkedin-passport-card');
    const canvas = await html2canvas(element, { scale: 3, backgroundColor: null, useCORS: true }); 
    const data = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = data;
    link.download = `AWS_Builder_Badge_${myProfile?.full_name?.replace(' ', '_')}.png`;
    link.click();
  };

  if (loading) return <div style={{ padding: '50px', textAlign: 'center', fontWeight: '700', color: 'var(--ink)' }}>SYNCING NETWORK...</div>;

  const currentTotalXp = myProfile?.xp || 0;
  const currentLevel = Math.floor(currentTotalXp / 200) + 1; // 12-Week Math
  const filteredUsers = users.filter(u => u.full_name?.toLowerCase().includes(searchQuery.toLowerCase()));

  const myRank = myProfile ? users.findIndex(u => u.id === myProfile.id) + 1 : '-';
  const totalUsers = users.length;

  let currentTier = "EXPLORER";
  if (currentLevel >= 6) currentTier = "BUILDER";
  if (currentLevel >= 13) currentTier = "ARCHITECT";
  if (currentLevel >= 20) currentTier = "MASTER";

  return (
    <div style={{ backgroundColor: 'var(--paper)', padding: '20px', color: 'var(--ink)', boxSizing: 'border-box' }}>
      <h2 style={{ marginTop: 0, fontWeight: '700', fontSize: '18px', borderBottom: '1px solid var(--ep-line)', paddingBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <img src="/brand/sbg-checker.png" alt="AWS SBG" style={{ height: '26px', width: '26px', borderRadius: '6px' }} />
        Network & leaderboard
      </h2>

      {myProfile && (
        <div style={{ marginBottom: '36px', padding: '18px', borderRadius: '20px', backgroundColor: 'var(--paper)', border: '1px solid var(--line)', boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
            <h3 style={{ margin: 0, fontWeight: '400', fontSize: '17px', color: 'var(--ink)' }}>Share your badge on LinkedIn</h3>
            <span style={{ fontFamily: 'var(--display)', fontSize: '11px', padding: '4px 10px', borderRadius: '999px', background: 'var(--t-blue)', color: 'var(--ink)' }}>PNG · ready to post</span>
          </div>

          <div style={{ width: '100%', overflowX: 'auto', paddingBottom: '6px' }}>
            {/* Fixed colours so the downloaded image looks the same in light and dark mode */}
            <div id="linkedin-passport-card" style={{
              width: '440px', height: '260px', margin: '0 auto', boxSizing: 'border-box', position: 'relative', overflow: 'hidden',
              backgroundColor: '#F6F3EE', borderRadius: '22px', padding: '18px', color: '#131A2A', border: '1px solid #E6E0D6',
              fontFamily: "'Amazon Ember Duospace', ui-monospace, monospace", display: 'flex', flexDirection: 'column', gap: '12px'
            }}>
              {/* brand tiles in the corner */}
              <div style={{ position: 'absolute', right: '-14px', bottom: '-14px', display: 'grid', gridTemplateColumns: 'repeat(2, 46px)', gap: '0', transform: 'rotate(-8deg)', opacity: 0.95 }}>
                <img src="/brand/icons/spark-orange.svg" style={{ width: '46px', height: '46px' }} alt="" />
                <img src="/brand/icons/nodes-blue.svg" style={{ width: '46px', height: '46px' }} alt="" />
                <img src="/brand/sbg-checker.png" style={{ width: '46px', height: '46px' }} alt="" />
                <img src="/brand/icons/loops-green.svg" style={{ width: '46px', height: '46px' }} alt="" />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <img src="/brand/sbg-banner-light.png" style={{ height: '30px', width: 'auto' }} alt="AWS Student Builder Groups, Murdoch University Dubai" />
                <span style={{ fontSize: '10px', padding: '4px 10px', borderRadius: '999px', backgroundColor: '#131A2A', color: '#FFFFFF' }}>Builder Passport</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '12px', border: '1px solid #E6E0D6' }}>
                <div style={{ width: '62px', height: '62px', flexShrink: 0, borderRadius: '14px', backgroundColor: '#FFE7D6', backgroundImage: `url(${myProfile.avatar_url})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '21px', lineHeight: '1.15', letterSpacing: '-0.02em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{myProfile.full_name}</div>
                  <div style={{ display: 'flex', gap: '6px', marginTop: '6px', alignItems: 'center' }}>
                    <span style={{ fontSize: '10px', padding: '3px 9px', borderRadius: '999px', backgroundColor: '#E2F8DA' }}>{myProfile.major?.join(' + ')}</span>
                    <span style={{ fontSize: '10px', padding: '3px 9px', borderRadius: '999px', backgroundColor: '#F0E3FF', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <img src={TIER_ICONS[currentTier]} style={{ width: '11px', height: '11px' }} alt="" />{currentTier.charAt(0) + currentTier.slice(1).toLowerCase()}
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px', paddingRight: '70px' }}>
                {[
                  { value: currentTotalXp, label: 'Total XP', bg: '#FFE7D6' },
                  { value: `Lvl ${currentLevel}`, label: 'Builder level', bg: '#DDEBFF' },
                  { value: `#${myRank}`, label: `of ${totalUsers} builders`, bg: '#FFE1EC' },
                ].map((s) => (
                  <div key={s.label} style={{ flex: 1, backgroundColor: s.bg, borderRadius: '14px', padding: '10px 12px' }}>
                    <div style={{ fontSize: '20px', lineHeight: '1', letterSpacing: '-0.03em' }}>{s.value}</div>
                    <div style={{ fontSize: '9px', color: '#5B6272', marginTop: '5px', fontFamily: "'Inter', system-ui, sans-serif" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button onClick={downloadCard} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '100%', maxWidth: '440px', margin: '14px auto 0', padding: '13px', backgroundColor: 'var(--ink)', color: 'var(--on-ink)', border: 'none', cursor: 'pointer', fontSize: '13px' }}>
            Download badge for LinkedIn ↓
          </button>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--ep-line)', paddingBottom: '10px', marginBottom: '15px', flexWrap: 'nowrap', gap: '10px' }}>
        <h3 style={{ margin: 0, fontWeight: '700', fontSize: '14px', flexShrink: 0 }}>MURDOCH LEADERBOARD</h3>
        <div style={{ flex: 1, maxWidth: '200px', display: 'flex', justifyContent: 'flex-end' }}>
          <input type="text" placeholder="SEARCH BUILDER..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ width: '100%', border: '1px solid var(--ep-line)', padding: '6px 10px', fontSize: '10px', fontWeight: '700', outline: 'none', boxSizing: 'border-box' }} />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {filteredUsers.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', fontWeight: 'bold', color: 'var(--muted)' }}>NO BUILDERS FOUND</div>
        ) : (
          filteredUsers.map((u, i) => {
            let bgColor = 'var(--paper)'; let rankColor = 'var(--ink)'; 
            let icon = `#${i + 1}`;
            const userXp = u.xp || 0;
            
            // FIXED 0 XP BUG: Only show medals if they actually have points!
            if (searchQuery === '' && userXp > 0) {
              if (i === 0) { bgColor = 'var(--t-orange)'; rankColor = '#FF6200'; icon = <img src="/icons/first.png" alt="1st" style={{ width: '20px' }} />; }
              else if (i === 1) { bgColor = 'var(--bg)'; rankColor = '#94a3b8'; icon = <img src="/icons/second.png" alt="2nd" style={{ width: '20px' }} />; }
              else if (i === 2) { bgColor = 'var(--t-orange)'; rankColor = '#b45309'; icon = <img src="/icons/third.png" alt="3rd" style={{ width: '20px' }} />; }
            }

            return (
              <div key={u.id} style={{ display: 'flex', alignItems: 'center', padding: '10px', backgroundColor: bgColor, border: '1px solid var(--ep-line)', boxShadow: i === 0 && searchQuery === '' && userXp > 0 ? 'var(--shadow)' : 'var(--shadow)' }}>
                <div style={{ width: '30px', fontWeight: '700', fontSize: i < 3 && searchQuery === '' && userXp > 0 ? '16px' : '12px', color: rankColor, textAlign: 'center' }}>
                  {icon}
                </div>
                <img src={u.avatar_url || '/icons/speaker.svg'} style={{ width: '32px', height: '32px', border: '1px solid var(--ep-line)', objectFit: 'cover', margin: '0 10px' }} alt="Avatar" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: '700', textTransform: 'uppercase', fontSize: '11px', wordWrap: 'break-word' }}>{u.full_name}</div>
                  <div style={{ fontSize: '9px', fontWeight: 'bold', color: 'var(--muted)' }}>{u.major?.join(' + ')}</div>
                </div>
                <div style={{ fontWeight: '700', fontSize: '11px', color: '#B052FF', backgroundColor: 'var(--bg)', padding: '4px 6px', border: '1px solid var(--ep-line)' }}>
                  {userXp} XP
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}