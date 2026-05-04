import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { useAuth } from '../AuthContext';
import { LogIn, LogOut, FileText, Zap, User, Clock, CheckCircle, Info, MapPin } from 'lucide-react';

const EmployeeDashboard: React.FC = () => {
  const { user, profile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [isPunchedIn, setIsPunchedIn] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [leaveReason, setLeaveReason] = useState('');
  const [recentLeave, setRecentLeave] = useState<any>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      if (!user) return;
      const { data: punchData } = await supabase
        .from('attendance')
        .select('id')
        .eq('user_id', user.id)
        .is('check_out', null)
        .maybeSingle();
      
      if (punchData) {
        setIsPunchedIn(true);
        setActiveId(punchData.id);
      }

      const { data: leaveData } = await supabase
        .from('attendance')
        .select('leave_approval_status, leave_description, created_at')
        .eq('user_id', user.id)
        .eq('leave_status', true)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (leaveData) setRecentLeave(leaveData);
    };
    fetchStatus();
  }, [user]);

  // --- Naya Location Fetch Logic ---
  const getFullAddress = (): Promise<string> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve("Geolocation not supported");
        return;
      }
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await res.json();
          resolve(data.display_name || `${latitude}, ${longitude}`);
        } catch {
          resolve(`${latitude}, ${longitude}`);
        }
      }, () => resolve("Location Denied"));
    });
  };

  const handlePunchIn = async () => {
    if (!user) return;
    setLoading(true);
    
    const address = await getFullAddress(); // Pata nikal rahe hain

    const { data, error } = await supabase
      .from('attendance')
      .insert([{ 
        user_id: user.id, 
        check_in: new Date().toISOString(),
        location: address // Database mein address save ho raha hai
      }])
      .select()
      .single();

    if (!error && data) {
      setIsPunchedIn(true);
      setActiveId(data.id);
      alert(`Success! Punched in from: ${address}`);
    }
    setLoading(false);
  };

  const handlePunchOut = async () => {
    if (!activeId) return;
    setLoading(true);
    const { data: record } = await supabase.from('attendance').select('check_in').eq('id', activeId).single();

    if (record) {
      const checkOutTime = new Date();
      const checkInTime = new Date(record.check_in);
      const diffMs = checkOutTime.getTime() - checkInTime.getTime();
      const hours = parseFloat((diffMs / 3600000).toFixed(2));

      await supabase
        .from('attendance')
        .update({ check_out: checkOutTime.toISOString(), work_hours: hours })
        .eq('id', activeId);

      setIsPunchedIn(false);
      setActiveId(null);
    }
    setLoading(false);
  };

  const submitLeave = async () => {
    if (!user || !leaveReason) return;
    setLoading(true);
    await supabase.from('attendance').insert([{
      user_id: user.id,
      leave_status: true,
      leave_description: leaveReason,
      check_in: new Date().toISOString(),
      check_out: new Date().toISOString(),
      leave_approval_status: 'pending'
    }]);
    setLeaveReason('');
    window.location.reload();
  };

  return (
    <div style={{ minHeight: '100vh', width: '100%', backgroundColor: '#020617', color: '#f8fafc', padding: '40px 20px', fontFamily: 'sans-serif', boxSizing: 'border-box' }}>
      <style>{`body, html { background-color: #020617 !important; margin: 0; padding: 0; overflow-x: hidden; }`}</style>

      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Welcome Card */}
        <div style={{ 
          background: 'rgba(30, 41, 59, 0.4)', padding: '40px', borderRadius: '40px', marginBottom: '30px', 
          border: `2px solid ${isPunchedIn ? '#10b981' : '#6366f1'}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: isPunchedIn ? '0 0 30px rgba(16, 185, 129, 0.1)' : '0 20px 40px rgba(0,0,0,0.3)'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: isPunchedIn ? '#10b981' : '#818cf8', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '2px', marginBottom: '10px' }}>
              <Zap size={16} fill="currentColor"/> {isPunchedIn ? 'On Duty' : 'Off Duty'}
            </div>
            <h1 style={{ color: 'white', fontSize: '40px', fontWeight: '900', margin: 0 }}>
              Hii, <span style={{ color: '#818cf8' }}>{profile?.full_name?.split(' ')[0] || 'User'}</span>
            </h1>
          </div>
          <User size={40} color={isPunchedIn ? '#10b981' : '#6366f1'} />
        </div>

        {/* Leave Status Card */}
        <div style={{ 
            marginBottom: '40px', backgroundColor: 'rgba(15, 23, 42, 0.6)', padding: '25px 35px', borderRadius: '30px', 
            border: `1px solid ${recentLeave ? (recentLeave.leave_approval_status === 'approved' ? '#10b981' : recentLeave.leave_approval_status === 'rejected' ? '#f43f5e' : '#fbbf24') : '#334155'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <Info size={24} color={recentLeave?.leave_approval_status === 'approved' ? '#10b981' : '#fbbf24'} />
              <div>
                <p style={{ margin: 0, fontSize: '11px', color: '#64748b', fontWeight: '900' }}>LATEST LEAVE STATUS</p>
                <p style={{ margin: '4px 0 0 0', fontSize: '18px', fontWeight: '800' }}>{recentLeave ? recentLeave.leave_description : "No requests"}</p>
              </div>
            </div>
            <div style={{ color: recentLeave?.leave_approval_status === 'approved' ? '#10b981' : '#fbbf24', fontWeight: '900', textTransform: 'uppercase' }}>
              {recentLeave ? recentLeave.leave_approval_status : '---'}
            </div>
          </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          
          {/* Attendance Card */}
          <div style={{ backgroundColor: 'rgba(30, 41, 59, 0.3)', padding: '35px', borderRadius: '40px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '30px', color: '#34d399', display: 'flex', gap: '10px' }}>
              <MapPin size={22} /> Live Attendance
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <button onClick={handlePunchIn} disabled={isPunchedIn || loading} style={{ padding: '20px', borderRadius: '22px', border: 'none', backgroundColor: isPunchedIn ? 'rgba(255,255,255,0.05)' : '#10b981', color: 'white', fontWeight: '900', cursor: 'pointer' }}>
                {loading ? 'Fetching Address...' : (isPunchedIn ? 'SHIFT ACTIVE' : 'START SHIFT')}
              </button>
              <button onClick={handlePunchOut} disabled={!isPunchedIn || loading} style={{ padding: '20px', borderRadius: '22px', border: 'none', backgroundColor: !isPunchedIn ? 'rgba(255,255,255,0.05)' : '#f43f5e', color: 'white', fontWeight: '900', cursor: 'pointer' }}>
                END SHIFT
              </button>
            </div>
          </div>

          {/* Leave Card */}
          <div style={{ backgroundColor: 'rgba(30, 41, 59, 0.3)', padding: '35px', borderRadius: '40px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '30px', color: '#fbbf24', display: 'flex', gap: '10px' }}>
              <FileText size={22} /> Request Leave
            </h2>
            <textarea style={{ width: '100%', padding: '18px', backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '22px', color: 'white', marginBottom: '25px', boxSizing: 'border-box' }} placeholder="Reason..." rows={4} value={leaveReason} onChange={(e) => setLeaveReason(e.target.value)} />
            <button onClick={submitLeave} disabled={loading} style={{ width: '100%', padding: '20px', borderRadius: '22px', border: 'none', backgroundColor: '#6366f1', color: 'white', fontWeight: '900', cursor: 'pointer' }}>
              SUBMIT LEAVE
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;