import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, ArrowRight } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      if (data.user) {
        const { data: profile } = await supabase.from('profiles').select('role').eq('id', data.user.id).single();
        navigate(profile?.role === 'admin' ? '/admin' : '/dashboard');
      }
    } catch (error: any) { alert(error.message); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', width: '100%', backgroundColor: '#020617', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', margin: 0, padding: '20px', boxSizing: 'border-box' }}>
      <style>{`body, html { background-color: #020617 !important; margin: 0; }`}</style>
      
      <div style={{ width: '100%', maxWidth: '450px', backgroundColor: 'rgba(30, 41, 59, 0.4)', backdropFilter: 'blur(15px)', borderRadius: '40px', padding: '50px 40px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px rgba(0,0,0,0.5)', textAlign: 'center' }}>
        
        <div style={{ backgroundColor: '#6366f1', width: '70px', height: '70px', borderRadius: '25px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 25px', boxShadow: '0 10px 30px rgba(99, 102, 241, 0.4)' }}>
          <ShieldCheck size={35} color="white" />
        </div>

        <h2 style={{ fontSize: '36px', fontWeight: '900', color: 'white', margin: '0 0 10px', letterSpacing: '-1px' }}>Calcify login!</h2>
        <p style={{ color: '#94a3b8', fontSize: '15px', marginBottom: '40px', fontWeight: '500' }}>Enter your details to access your portal</p>

        <form onSubmit={handleLogin} style={{ textAlign: 'left' }}>
          {/* Email Field */}
          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', color: '#818cf8', fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px', marginLeft: '5px' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail style={{ position: 'absolute', left: '15px', top: '15px', color: '#64748b' }} size={20} />
              <input type="email" required style={{ width: '100%', padding: '16px 16px 16px 50px', borderRadius: '18px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white', outline: 'none', boxSizing: 'border-box', fontSize: '16px' }} placeholder="name@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>

          {/* Password Field */}
          <div style={{ marginBottom: '10px' }}> {/* Margin kam kiya taaki forgot link pas aaye */}
            <label style={{ display: 'block', color: '#818cf8', fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px', marginLeft: '5px' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock style={{ position: 'absolute', left: '15px', top: '15px', color: '#64748b' }} size={20} />
              <input type="password" required style={{ width: '100%', padding: '16px 16px 16px 50px', borderRadius: '18px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white', outline: 'none', boxSizing: 'border-box', fontSize: '16px' }} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
          </div>

          {/* Forgot Password Link - RIGHT ALIGNED */}
          <div style={{ textAlign: 'right', marginBottom: '35px' }}>
            <Link to="/forgot-password" style={{ color: '#64748b', fontSize: '13px', fontWeight: 'bold', textDecoration: 'none' }}>
              Forgot Password?
            </Link>
          </div>

          <button disabled={loading} style={{ width: '100%', padding: '18px', borderRadius: '20px', border: 'none', background: 'linear-gradient(to right, #6366f1, #a855f7)', color: 'white', fontWeight: '900', fontSize: '16px', cursor: 'pointer', boxShadow: '0 10px 25px rgba(99, 102, 241, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
            {loading ? "AUTHENTICATING..." : "SIGN IN NOW"} <ArrowRight size={20} />
          </button>
        </form>

        {/* Create Account Link - CENTERED AT BOTTOM */}
        <p style={{ marginTop: '35px', color: '#64748b', fontSize: '14px', fontWeight: '500' }}>
          Don't have an account? <Link to="/register" style={{ color: '#818cf8', fontWeight: 'bold', textDecoration: 'none', marginLeft: '5px' }}>Create one</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;