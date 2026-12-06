import React, { useState } from 'react';
import { signIn, signUp, confirmSignUp, resendSignUpCode, resetPassword, confirmResetPassword, getCurrentUser } from 'aws-amplify/auth';
import { generateClient } from 'aws-amplify/api';
import { createUser } from '../graphql/mutations';
import EpShell from '../components/EpShell';

const AVAILABLE_MAJORS = ['AI', 'CS', 'Cyber', 'BIS', 'Game Dev'];
const AVATAR_PRESETS = [
  "/avatars/pfp1.jpg", "/avatars/pfp2.jpg", "/avatars/pfp3.jpg", "/avatars/pfp4.jpg", "/avatars/pfp5.jpg",
  "/avatars/pfp6.jpg", "/avatars/pfp7.jpg", "/avatars/pfp8.jpg", "/avatars/pfp9.jpg", "/avatars/pfp10.jpg"
];

export default function Auth({ onAuthSuccess }) {
  const [view, setView] = useState('login'); 
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState(null); 
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [code, setCode] = useState('');
  const [fullName, setFullName] = useState(''); 
  const [major, setMajor] = useState([]);
  const [year, setYear] = useState(3);
  
  const [intakeMonth, setIntakeMonth] = useState('Jan');
  const [intakeYear, setIntakeYear] = useState('2026');
  
  const [avatarUrl, setAvatarUrl] = useState(AVATAR_PRESETS[0]); 

  const toggleMajor = (m) => {
    setMajor(prev => {
      const isSelected = prev.includes(m);
      if (isSelected) return prev.filter(x => x !== m);
      if (prev.length >= 2) { setPopup({ type: 'error', message: "MAXIMUM 2 MAJORS ALLOWED PER PASSPORT." }); return prev; }
      return [...prev, m];
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try { 
      const { isSignedIn, nextStep } = await signIn({ username: email, password }); 
      if (nextStep?.signInStep === 'CONFIRM_SIGN_UP') {
        setPopup({ type: 'error', message: "Identity not verified. Redirecting to verification terminal..." });
        setView('confirm');
      } else if (isSignedIn || nextStep?.signInStep === 'DONE') {
        onAuthSuccess();
      }
    } catch (err) { 
      if (err.name === 'UserNotConfirmedException') {
        setPopup({ type: 'error', message: "Identity not verified. Redirecting to verification terminal..." });
        setView('confirm');
      } else { setPopup({ type: 'error', message: err.message }); }
    }
    setLoading(false);
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (major.length === 0) { setPopup({ type: 'error', message: "Please select at least 1 major." }); return; }
    const isMurdoch = email.endsWith('@student.murdoch.edu.au') || email.endsWith('@murdoch.edu.au');
    if (!isMurdoch) {
      setPopup({ type: 'error', message: "You must use a valid Murdoch University email domain to register." });
      return;
    }
    setLoading(true);
    try {
      await signUp({ username: email, password, options: { userAttributes: { email } } });
      setView('confirm');
    } catch (err) { setPopup({ type: 'error', message: err.message }); }
    setLoading(false);
  };

  const handleConfirm = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await confirmSignUp({ username: email, confirmationCode: code });
      await signIn({ username: email, password });
      
      try {
        const { userId } = await getCurrentUser();
        const client = generateClient();
        const studentID = email.split('@')[0];

        await client.graphql({
          query: createUser,
          variables: {
            input: {
              id: userId,
              email: email,
              full_name: fullName || studentID,
              major: major.length > 0 ? major : ['General'],
              year: parseInt(year),
              intake: `${intakeMonth} ${intakeYear}`,
              avatar_url: avatarUrl,
              member_id: studentID,
              xp: 0,
              tier: "EXPLORER"
            }
          }
        });
      } catch (dbError) {
        console.error("Profile sync error:", dbError);
      }

      onAuthSuccess(); 
    } catch (err) { setPopup({ type: 'error', message: err.message }); }
    setLoading(false);
  };

  const handleResendCode = async () => {
    try {
      await resendSignUpCode({ username: email });
      setPopup({ type: 'success', message: "Verification code re-sent to your email!" });
    } catch (err) { setPopup({ type: 'error', message: err.message }); }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await resetPassword({ username: email });
      setView('reset');
    } catch (err) { setPopup({ type: 'error', message: err.message }); }
    setLoading(false);
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await confirmResetPassword({ username: email, confirmationCode: code, newPassword });
      setPopup({ type: 'success', message: "Password reset successfully. Please login." });
      setView('login');
    } catch (err) { setPopup({ type: 'error', message: err.message }); }
    setLoading(false);
  };

  return (
    <EpShell width={520}>
      <style>{`
        @keyframes slideBg {
          0% { background-position: 0 0; }
          100% { background-position: 28px 0; }
        }
      `}</style>
      
      {popup && (
        <div style={overlayStyle} onClick={() => setPopup(null)}>
          <div style={popupCardStyle} onClick={e => e.stopPropagation()}>
            <div style={{ ...popupHeaderStyle, backgroundColor: popup.type === 'error' ? '#E5484D' : '#3FBF2A' }}>
              {popup.type === 'error' ? 'Something went wrong' : 'Done'}
            </div>
            <div style={popupBodyStyle}>{popup.message}</div>
            <button onClick={() => setPopup(null)} style={{...popupBtnStyle}}>OK</button>
          </div>
        </div>
      )}

      <div style={cardStyle}>
        {view !== 'login' && (
          <button onClick={() => { setView('login'); setShowPassword(false); }} style={backBtnStyle}>← Back</button>
        )}
        
        <div style={headerStyle}>
            <span style={kickerStyle}>Builder Passport</span>
            <h2 style={{ margin: '10px 0 0', fontSize: '28px', fontWeight: '400', letterSpacing: '-0.02em' }}>
                {view === 'login' ? 'Welcome back.' : view === 'signup' ? 'Create your passport.' : view === 'confirm' ? 'Verify your email.' : view === 'forgot' ? 'Recover access.' : 'Set a new password.'}
            </h2>
        </div>

        <div style={{ padding: '25px' }}>
            {view === 'login' && (
            <form onSubmit={handleLogin} style={formStyle}>
                <div style={inputGroup}><label style={labelStyle}>University email</label><input type="email" required value={email} onChange={e => setEmail(e.target.value)} style={inputStyle} /></div>
                <div style={inputGroup}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <label style={labelStyle}>Password</label>
                        <span onClick={() => setShowPassword(!showPassword)} style={{ fontSize: '10px', fontWeight: '900', cursor: 'pointer', color: 'var(--blue)' }}>{showPassword ? 'Hide' : 'Show'}</span>
                    </div>
                    <input type={showPassword ? "text" : "password"} required value={password} onChange={e => setPassword(e.target.value)} style={inputStyle} />
                </div>
                <button type="submit" disabled={loading} style={primaryBtnStyle}>{loading ? 'Signing in…' : 'Open my passport →'}</button>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px', fontSize: '11px', fontWeight: '900' }}>
                    <span style={{ color: 'var(--muted)', cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: '3px' }} onClick={() => setView('forgot')}>Forgot password?</span>
                    <span style={{ color: 'var(--orange)', cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: '3px' }} onClick={() => setView('signup')}>Create a passport</span>
                </div>
            </form>
            )}

            {view === 'forgot' && (
            <form onSubmit={handleForgotPassword} style={formStyle}>
                <p style={{ fontSize: '14px', color: 'var(--muted)' }}>Enter your email to receive a recovery code.</p>
                <div style={inputGroup}><label style={labelStyle}>University email</label><input type="email" required value={email} onChange={e => setEmail(e.target.value)} style={inputStyle} /></div>
                <button type="submit" disabled={loading} style={primaryBtnStyle}>Send recovery code</button>
            </form>
            )}

            {view === 'reset' && (
            <form onSubmit={handleResetPassword} style={formStyle}>
                <div style={inputGroup}><label style={labelStyle}>Recovery code</label><input type="text" required value={code} onChange={e => setCode(e.target.value)} style={inputStyle} /></div>
                <div style={inputGroup}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <label style={labelStyle}>New password</label>
                        <span onClick={() => setShowPassword(!showPassword)} style={{ fontSize: '10px', fontWeight: '900', cursor: 'pointer', color: 'var(--blue)' }}>{showPassword ? 'Hide' : 'Show'}</span>
                    </div>
                    <input type={showPassword ? "text" : "password"} required value={newPassword} onChange={e => setNewPassword(e.target.value)} style={inputStyle} />
                </div>
                <button type="submit" disabled={loading} style={primaryBtnStyle}>Save new password</button>
            </form>
            )}

            {view === 'signup' && (
            <form onSubmit={handleSignUp} style={formStyle}>
                <div style={inputGroup}><label style={labelStyle}>Full name</label><input type="text" required value={fullName} onChange={e => setFullName(e.target.value)} style={inputStyle} /></div>
                
                <div style={inputGroup}><label style={labelStyle}>Murdoch email (@student.murdoch.edu.au)</label><input type="email" required value={email} onChange={e => setEmail(e.target.value)} style={inputStyle} /></div>
                <div style={inputGroup}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <label style={labelStyle}>Password</label>
                        <span onClick={() => setShowPassword(!showPassword)} style={{ fontSize: '10px', fontWeight: '900', cursor: 'pointer', color: 'var(--blue)' }}>{showPassword ? 'Hide' : 'Show'}</span>
                    </div>
                    <input type={showPassword ? "text" : "password"} required value={password} onChange={e => setPassword(e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Majors (max 2)</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {AVAILABLE_MAJORS.map(m => {
                        const isSelected = major.includes(m);
                        return (
                          <div key={m} onClick={() => toggleMajor(m)} style={{ ...pillStyle, backgroundColor: isSelected ? 'var(--t-orange)' : 'var(--bg)', border: isSelected ? '1.5px solid var(--orange)' : '1.5px solid var(--line)' }}>
                            {m}
                          </div>
                        )
                      })}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <div style={{ flex: 1 }}>
                      <label style={labelStyle}>Year level</label>
                      <select value={year} onChange={e => setYear(e.target.value)} style={inputStyle}>
                        <option value={1}>1</option><option value={2}>2</option><option value={3}>3</option><option value={4}>4</option>
                      </select>
                    </div>
                    <div style={{ flex: 1.5 }}>
                      <label style={labelStyle}>First intake</label>
                      <div style={{ display: 'flex', gap: '5px' }}>
                        <select value={intakeMonth} onChange={e => setIntakeMonth(e.target.value)} style={inputStyle}>
                          <option value="Jan">Jan</option><option value="May">May</option><option value="Sep">Sep</option>
                        </select>
                        <select value={intakeYear} onChange={e => setIntakeYear(e.target.value)} style={inputStyle}>
                          {Array.from({length: 11}, (_, i) => 2020 + i).map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                      </div>
                    </div>
                </div>
                <div style={{ border: '1px solid var(--line)', borderRadius: '16px', padding: '15px', backgroundColor: 'var(--bg)' }}>
                    <label style={labelStyle}>Pick an avatar</label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px' }}>
                        {AVATAR_PRESETS.map(url => (<img key={url} src={url} onClick={() => setAvatarUrl(url)} style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', borderRadius: '12px', border: avatarUrl === url ? '3px solid var(--blue)' : '1px solid var(--line)', cursor: 'pointer' }} />))}
                    </div>
                </div>
                <button type="submit" disabled={loading} style={primaryBtnStyle}>Create my passport →</button>
            </form>
            )}

            {view === 'confirm' && (
            <form onSubmit={handleConfirm} style={formStyle}>
                <label style={{...labelStyle, textAlign: 'center'}}>Enter the code we emailed you</label>
                <input type="text" required value={code} onChange={e => setCode(e.target.value)} style={{ ...inputStyle, textAlign: 'center', fontSize: '28px', letterSpacing: '5px' }} disabled={loading} />
                
                {/* LOADING BAR FOR VERIFICATION */}
                {loading && (
                  <div style={{ width: '100%', border: '1px solid var(--line)', borderRadius: '999px', overflow: 'hidden', padding: '3px', boxSizing: 'border-box', backgroundColor: 'var(--bg)' }}>
                    <div style={{ 
                      width: '100%', height: '14px', borderRadius: '999px', backgroundColor: '#6EE750', 
                      backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.2) 10px, rgba(0,0,0,0.2) 20px)', 
                      animation: 'slideBg 1s linear infinite' 
                    }}></div>
                  </div>
                )}

                <button type="submit" disabled={loading} style={primaryBtnStyle}>{loading ? 'Verifying…' : 'Confirm email'}</button>
                <div style={{ textAlign: 'center', marginTop: '10px' }}><span onClick={handleResendCode} style={{ fontSize: '12px', fontWeight: '600', color: 'var(--blue)', cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Didn't get it? Resend code</span></div>
            </form>
            )}
        </div>
      </div>
    </EpShell>
  );
}

const cardStyle = { position: 'relative', color: 'var(--ink)' };
const headerStyle = { padding: '34px 28px 6px', textAlign: 'left' };
const kickerStyle = { display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--display)', fontSize: '12px', padding: '5px 12px', borderRadius: '999px', background: 'var(--t-orange)', color: 'var(--ink)' };
const backBtnStyle = { position: 'absolute', top: '16px', right: '16px', background: 'var(--bg)', border: '1px solid var(--line)', color: 'var(--ink)', fontSize: '12px', padding: '6px 12px', cursor: 'pointer', zIndex: 10 };
const formStyle = { display: 'flex', flexDirection: 'column', gap: '18px' };
const inputGroup = { display: 'flex', flexDirection: 'column', gap: '6px' };
const labelStyle = { fontSize: '13px', fontWeight: '600', color: 'var(--ink)' };
const inputStyle = { width: '100%', padding: '13px 14px', border: '1px solid var(--line)', fontSize: '15px', outline: 'none', color: 'var(--ink)', backgroundColor: 'var(--paper)', boxSizing: 'border-box' };
const pillStyle = { padding: '7px 14px', borderRadius: '999px', fontSize: '12px', fontWeight: '600', cursor: 'pointer', color: 'var(--ink)' };
const primaryBtnStyle = { padding: '15px', border: 'none', backgroundColor: 'var(--ink)', color: 'var(--on-ink)', fontSize: '15px', cursor: 'pointer', width: '100%', marginTop: '4px' };
const overlayStyle = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(13, 18, 32, 0.6)', backdropFilter: 'blur(4px)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' };
const popupCardStyle = { backgroundColor: 'var(--paper)', border: '1px solid var(--line)', width: '100%', maxWidth: '400px', textAlign: 'center', overflow: 'hidden' };
const popupHeaderStyle = { color: 'white', padding: '14px', fontFamily: 'var(--display)', fontSize: '15px' };
const popupBodyStyle = { padding: '22px', fontSize: '15px', color: 'var(--ink)', lineHeight: '1.5' };
const popupBtnStyle = { width: '100%', padding: '14px', backgroundColor: 'var(--ink)', color: 'var(--on-ink)', border: 'none', cursor: 'pointer', fontSize: '14px', borderRadius: 0 };
