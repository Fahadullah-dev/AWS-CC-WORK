import React from 'react';
import { LINKS } from '../data/site';

export default function Guide() {
  const tiers = [
    { name: 'EXPLORER', level: '1-5', xp: '0 - 1,199 XP', color: '#3FBF2A', icon: '/icons/explorer.svg' },
    { name: 'BUILDER', level: '6-12', xp: '1,200 - 2,599 XP', color: '#B052FF', icon: '/icons/builder.svg' },
    { name: 'ARCHITECT', level: '13-19', xp: '2,600 - 3,999 XP', color: '#0578FF', icon: '/icons/architect.svg' },
    { name: 'MASTER', level: '20+', xp: '4,000+ XP', color: '#FF4D8B', icon: '/icons/master.svg' }
  ];

  return (
    <div style={{ backgroundColor: 'var(--paper)', padding: '25px', color: 'var(--ink)', boxSizing: 'border-box' }}>

      <h2 style={{ marginTop: 0, fontWeight: '700', fontSize: '18px', borderBottom: '1px solid var(--ep-line)', paddingBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <img src="/brand/sbg-checker.png" alt="AWS SBG" style={{ height: '26px', width: '26px', borderRadius: '6px' }} />
        [ SYSTEM DIRECTIVES ]
      </h2>

      <div style={{ backgroundColor: 'var(--t-orange)', border: '1px solid var(--ep-line)', padding: '20px', marginBottom: '30px', boxShadow: 'var(--shadow)', position: 'relative' }}>
        <div style={{ position: 'absolute', top: '-12px', left: '20px', background: 'var(--night)', color: 'white', padding: '2px 10px', fontSize: '10px', fontWeight: '700' }}>SYS MSG</div>
        <h3 style={{ margin: '0 0 10px 0', fontWeight: '700', fontSize: '15px', textTransform: 'uppercase' }}>12-Week Battle Pass Protocol</h3>
        <p style={{ margin: 0, fontSize: '13px', fontWeight: 'bold', lineHeight: '1.6' }}>
          Levels and Tiers reset every trimester! Every <span style={{ color: '#FF6200', fontWeight: '700', backgroundColor: 'var(--night)', padding: '2px 6px' }}>200 XP</span> earned unlocks a new Level. Attend official AWS Student Builder Group workshops, scan event projection nodes (QR), and build your technical identity before the season ends!
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap', padding: '18px', marginBottom: '30px', borderRadius: '20px', border: '1px solid var(--line)', backgroundColor: 'var(--t-blue)' }}>
        <a href={LINKS.builderCenter} target="_blank" rel="noreferrer" style={{ flexShrink: 0, padding: '8px', borderRadius: '16px', backgroundColor: '#FFFFFF', border: '1px solid #E6E0D6', boxShadow: 'var(--shadow)' }}>
          <img src="/brand/builder-center-qr.png" alt="QR code for the AWS Builder Center invite link" style={{ display: 'block', width: '112px', height: '112px', borderRadius: '8px' }} />
        </a>
        <div style={{ flex: '1 1 220px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <span style={{ alignSelf: 'flex-start', fontFamily: 'var(--display)', fontSize: '11px', padding: '4px 10px', borderRadius: '999px', backgroundColor: 'var(--paper)', border: '1px solid var(--line)' }}>AWS Builder Center</span>
          <h3 style={{ margin: 0, fontWeight: '400', fontSize: '17px' }}>Join the wider builder community</h3>
          <p style={{ margin: 0, fontSize: '13px', lineHeight: '1.55', color: 'var(--muted)' }}>Read articles, ask questions and follow AWS topics with builders worldwide. Scan the code or sign up with our invite link, it's free.</p>
          <a href={LINKS.builderCenter} target="_blank" rel="noreferrer" style={{ alignSelf: 'flex-start', padding: '11px 16px', borderRadius: '999px', backgroundColor: 'var(--ink)', color: 'var(--on-ink)', fontFamily: 'var(--display)', fontSize: '13px', textDecoration: 'none' }}>Join AWS Builder Center ↗</a>
        </div>
      </div>

      <h3 style={{ fontWeight: '700', fontSize: '15px', marginBottom: '15px', borderBottom: '1.5px dashed var(--line)', paddingBottom: '10px', textTransform: 'uppercase' }}>Trimester Classifications</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {tiers.map((t, i) => (
          <div key={i} style={{ border: '1px solid var(--ep-line)', display: 'flex', alignItems: 'stretch', backgroundColor: 'var(--paper)', boxShadow: 'var(--shadow)' }}>
            <div style={{ backgroundColor: 'var(--night)', padding: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: '60px' }}>
              <img src={t.icon} alt={t.name} style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
            </div>
            <div style={{ padding: '15px', flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <div style={{ fontWeight: '700', fontSize: '18px', color: 'var(--ink)' }}>{t.name}</div>
                <div style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--muted)', marginTop: '2px' }}>{t.xp}</div>
              </div>
              <div style={{ backgroundColor: t.color, color: t.name === 'EXPLORER' ? 'black' : 'white', fontWeight: '700', padding: '5px 12px', border: '1px solid var(--ep-line)', fontSize: '12px' }}>
                LVL {t.level}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}