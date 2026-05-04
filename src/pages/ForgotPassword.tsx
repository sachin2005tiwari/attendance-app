import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { Link } from 'react-router-dom';
import { KeyRound, Mail, ArrowLeft, Send } from 'lucide-react';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) throw error;
      setMessage("Reset link sent! Please check your email inbox.");
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', width: '100%', backgroundColor: '#020617', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', margin: 0, padding: '20px', boxSizing: 'border-box' }}>
      <style>{`body, html { background-color: #020617 !important; margin: 0; padding: 0; }`}</style>
      
      <div style={{ width: '100%', maxWidth: '450px', backgroundColor: 'rgba(30, 41, 59, 0.4)', backdropFilter: 'blur(15px)', borderRadius: '40px', padding: '50px 40px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px rgba(0,0,0,0.5)', textAlign: 'center' }}>
        
        {/* Icon box exactly like Login */}
        <div style={{ backgroundColor: '#6366f1', width: '70px', height: '70px', borderRadius: '25px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 25px', boxShadow: '0 10px 30px rgba(99, 102, 241, 0.4)' }}>
          <KeyRound size={35} color="white" />
        </div>

        <h2 style={{ fontSize: '36px', fontWeight: '900', color: 'white', margin: '0 0 10px', letterSpacing: '-1px' }}>Recover Access</h2>
        <p style={{ color: '#94a3b8', fontSize: '15px', marginBottom: '40px', fontWeight: '500' }}>Enter email to reset your security password</p>

        {message ? (
          <div style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', color: '#818cf8', padding: '20px', borderRadius: '20px', border: '1px solid rgba(99, 102, 241, 0.2)', fontWeight: 'bold', marginBottom: '20px', fontSize: '14px' }}>
            {message}
          </div>
        ) : (
          <form onSubmit={handleReset} style={{ textAlign: 'left' }}>
            <div style={{ marginBottom: '35px' }}>
              <label style={{ display: 'block', color: '#818cf8', fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px', marginLeft: '5px' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail style={{ position: 'absolute', left: '15px', top: '15px', color: '#64748b' }} size={20} />
                <input 
                  type="email" 
                  required 
                  style={{ width: '100%', padding: '16px 16px 16px 50px', borderRadius: '18px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white', outline: 'none', boxSizing: 'border-box', fontSize: '16px' }} 
                  placeholder="name@company.com" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                />
              </div>
            </div>

            <button disabled={loading} style={{ width: '100%', padding: '18px', borderRadius: '20px', border: 'none', background: 'linear-gradient(to right, #6366f1, #a855f7)', color: 'white', fontWeight: '900', fontSize: '16px', cursor: 'pointer', boxShadow: '0 10px 25px rgba(99, 102, 241, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', transition: '0.3s' }}>
              {loading ? "SENDING LINK..." : "SEND RECOVERY LINK"} <Send size={20} />
            </button>
          </form>
        )}

        <Link to="/login" style={{ marginTop: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#64748b', fontSize: '14px', fontWeight: 'bold', textDecoration: 'none' }}>
          <ArrowLeft size={16} /> Back to Sign In
        </Link>
      </div>
    </div>
  );
};

export default ForgotPassword;  