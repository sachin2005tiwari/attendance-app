import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, Briefcase } from 'lucide-react';

const Register: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('employee');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({ email, password });
      if (authError) throw authError;
      if (authData.user) {
        await supabase.from('profiles').insert([{ id: authData.user.id, full_name: fullName, role }]);
        alert("Registration Successful! Please login.");
        navigate('/login');
      }
    } catch (error: any) { alert(error.message); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', width: '100%', backgroundColor: '#020617', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', padding: '40px 20px', boxSizing: 'border-box' }}>
      <style>{`body, html { background-color: #020617 !important; margin: 0; }`}</style>
      
      <div style={{ width: '100%', maxWidth: '500px', backgroundColor: 'rgba(30, 41, 59, 0.4)', backdropFilter: 'blur(15px)', borderRadius: '40px', padding: '50px 40px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px rgba(0,0,0,0.5)', textAlign: 'center' }}>
        
        <div style={{ backgroundColor: '#a855f7', width: '70px', height: '70px', borderRadius: '25px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 25px', boxShadow: '0 10px 30px rgba(168, 85, 247, 0.4)' }}>
          <UserPlus size={35} color="white" />
        </div>

        <h2 style={{ fontSize: '36px', fontWeight: '900', color: 'white', margin: '0 0 10px', letterSpacing: '-1px' }}>Join the Team</h2>
        <p style={{ color: '#94a3b8', fontSize: '15px', marginBottom: '40px', fontWeight: '500' }}>Create your account to get started</p>

        <form onSubmit={handleRegister} style={{ textAlign: 'left' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div>
              <label style={{ display: 'block', color: '#a855f7', fontSize: '11px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User style={{ position: 'absolute', left: '12px', top: '14px', color: '#64748b' }} size={18} />
                <input type="text" required style={{ width: '100%', padding: '14px 12px 14px 40px', borderRadius: '15px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white', outline: 'none', boxSizing: 'border-box' }} placeholder="John Doe" value={fullName} onChange={(e) => setFullName(e.target.value)} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', color: '#a855f7', fontSize: '11px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px' }}>Your Role</label>
              <div style={{ position: 'relative' }}>
                <Briefcase style={{ position: 'absolute', left: '12px', top: '14px', color: '#64748b' }} size={18} />
                <select style={{ width: '100%', padding: '14px 12px 14px 40px', borderRadius: '15px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white', outline: 'none', appearance: 'none', cursor: 'pointer' }} value={role} onChange={(e) => setRole(e.target.value)}>
                  <option value="employee">Employee</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', color: '#a855f7', fontSize: '11px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail style={{ position: 'absolute', left: '15px', top: '14px', color: '#64748b' }} size={18} />
              <input type="email" required style={{ width: '100%', padding: '14px 14px 14px 45px', borderRadius: '15px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white', outline: 'none', boxSizing: 'border-box' }} placeholder="name@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <label style={{ display: 'block', color: '#a855f7', fontSize: '11px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px' }}>Security Password</label>
            <div style={{ position: 'relative' }}>
              <Lock style={{ position: 'absolute', left: '15px', top: '14px', color: '#64748b' }} size={18} />
              <input type="password" required style={{ width: '100%', padding: '14px 14px 14px 45px', borderRadius: '15px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white', outline: 'none', boxSizing: 'border-box' }} placeholder="Min 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
          </div>

          <button disabled={loading} style={{ width: '100%', padding: '18px', borderRadius: '20px', border: 'none', background: 'linear-gradient(to right, #a855f7, #6366f1)', color: 'white', fontWeight: '900', fontSize: '16px', cursor: 'pointer', boxShadow: '0 10px 25px rgba(168, 85, 247, 0.3)', transition: '0.3s' }}>
            {loading ? "CREATING..." : "CREATE ACCOUNT"}
          </button>
        </form>

        <p style={{ marginTop: '30px', color: '#64748b', fontSize: '14px', fontWeight: '500' }}>
          Already part of the team? <Link to="/login" style={{ color: '#a855f7', fontWeight: 'bold', textDecoration: 'none', marginLeft: '5px' }}>Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;