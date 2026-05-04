import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { Clock, RefreshCcw, Zap, FileText, CheckCircle, XCircle, MapPin } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchLogs = async () => {
    setLoading(true);
    try {
      console.log('====================================');
      console.log(loading);
      console.log('====================================');
      const { data, error } = await supabase
        .from('attendance')
        .select(`*, profiles:user_id (full_name)`)
        .order('check_in', { ascending: false });
      if (error) throw error;
      setLogs(data || []);
    } catch (error: any) { console.error(error); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchLogs(); }, []);

  const handleLeaveAction = async (id: string, action: 'approved' | 'rejected') => {
    try {
      const { error } = await supabase
        .from('attendance')
        .update({ leave_approval_status: action })
        .eq('id', id);

      if (error) throw error;
      alert(`Leave Request ${action.toUpperCase()}!`);
      fetchLogs();
    } catch (error: any) { alert(error.message); }
  };

  const filteredLogs = logs.filter(log => 
    log.profiles?.full_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pendingLeaves = logs.filter(log => log.leave_status === true && log.leave_approval_status === 'pending');

  return (
    <div style={{ 
      minHeight: '100vh', width: '100%', backgroundColor: '#020617', 
      backgroundImage: 'radial-gradient(circle at top right, #1e1b4b, #020617)', 
      color: '#f8fafc', padding: '40px 20px', fontFamily: 'sans-serif', boxSizing: 'border-box' 
    }}>
      
      <style>{`
        body, html, #root { background-color: #020617 !important; margin: 0; padding: 0; width: 100%; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #020617; }
        ::-webkit-scrollbar-thumb { background: #312e81; border-radius: 10px; }
      `}</style>

      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        
        {/* Header Card */}
        <div style={{ 
          backgroundColor: 'rgba(30, 41, 59, 0.5)', backdropFilter: 'blur(10px)',
          padding: '40px', borderRadius: '40px', textAlign: 'center',
          border: '1px solid rgba(255,255,255,0.1)', marginBottom: '40px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
        }}>
          <div style={{ backgroundColor: '#6366f1', width: '60px', height: '60px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', boxShadow: '0 0 30px rgba(99, 102, 241, 0.5)' }}>
            <Zap size={30} color="white" fill="white" />
          </div>
          <h1 style={{ color: 'white', fontSize: '42px', fontWeight: '900', letterSpacing: '-1.5px', marginBottom: '10px' }}>ADMIN CONTROL</h1>
          <p style={{ color: '#818cf8', fontWeight: 'bold', fontSize: '14px', letterSpacing: '4px', textTransform: 'uppercase' }}>Tracking & Approvals</p>
          
          <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap' }}>
            <input 
              type="text" placeholder="🔍 Search employee name..." 
              style={{ padding: '15px 25px', borderRadius: '20px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white', width: '350px', outline: 'none', fontSize: '16px' }}
              value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button onClick={fetchLogs} style={{ padding: '15px 30px', backgroundColor: '#6366f1', border: 'none', borderRadius: '20px', cursor: 'pointer', color: 'white', fontWeight: 'bold', display: 'flex', gap: '10px', alignItems: 'center' }}>
              <RefreshCcw size={20} /> REFRESH
            </button>
          </div>
        </div>

        {/* Pending Leaves Section */}
        {pendingLeaves.length > 0 && (
          <div style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: '900', marginBottom: '20px', color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FileText size={24} /> PENDING LEAVES
            </h2>
            <div style={{ backgroundColor: 'rgba(251, 191, 36, 0.05)', borderRadius: '30px', border: '1px solid rgba(251, 191, 36, 0.2)', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: 'rgba(251, 191, 36, 0.1)' }}>
                    <th style={{ padding: '20px', textAlign: 'left', color: '#fbbf24', fontSize: '12px' }}>Employee</th>
                    <th style={{ padding: '20px', textAlign: 'left', color: '#fbbf24', fontSize: '12px' }}>Reason</th>
                    <th style={{ padding: '20px', textAlign: 'center', color: '#fbbf24', fontSize: '12px' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingLeaves.map((leave) => (
                    <tr key={leave.id} style={{ borderBottom: '1px solid rgba(251, 191, 36, 0.1)' }}>
                      <td style={{ padding: '20px', fontWeight: 'bold' }}>{leave.profiles?.full_name}</td>
                      <td style={{ padding: '20px', color: '#94a3b8' }}>{leave.leave_description}</td>
                      <td style={{ padding: '20px', display: 'flex', justifyContent: 'center', gap: '10px' }}>
                        <button onClick={() => handleLeaveAction(leave.id, 'approved')} style={{ padding: '10px 15px', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <CheckCircle size={16} /> Approve
                        </button>
                        <button onClick={() => handleLeaveAction(leave.id, 'rejected')} style={{ padding: '10px 15px', backgroundColor: '#f43f5e', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <XCircle size={16} /> Reject
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Main Attendance Table */}
        <h2 style={{ fontSize: '24px', fontWeight: '900', marginBottom: '20px', color: '#818cf8', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Clock size={24} /> ATTENDANCE LOGS
        </h2>
        <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.8)', borderRadius: '40px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)', boxShadow: '0 30px 60px rgba(0,0,0,0.4)' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1000px' }}>
              <thead>
                <tr style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}>
                  <th style={{ padding: '25px', color: '#818cf8', textAlign: 'left', fontSize: '11px', textTransform: 'uppercase', borderRight: '1px solid rgba(255,255,255,0.05)' }}>Employee</th>
                  <th style={{ padding: '25px', color: '#34d399', textAlign: 'left', fontSize: '11px', textTransform: 'uppercase', borderRight: '1px solid rgba(255,255,255,0.05)' }}>Punched In</th>
                  <th style={{ padding: '25px', color: '#fb7185', textAlign: 'left', fontSize: '11px', textTransform: 'uppercase', borderRight: '1px solid rgba(255,255,255,0.05)' }}>Status / Out</th>
                  <th style={{ padding: '25px', color: '#a78bfa', textAlign: 'left', fontSize: '11px', textTransform: 'uppercase', borderRight: '1px solid rgba(255,255,255,0.05)' }}>Location (Address)</th>
                  <th style={{ padding: '25px', color: '#fbbf24', textAlign: 'center', fontSize: '11px', textTransform: 'uppercase' }}>Work Hrs</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log) => (
                  <tr key={log.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '25px', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '40px', height: '40px', background: 'linear-gradient(45deg, #6366f1, #a855f7)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                          {log.profiles?.full_name?.charAt(0).toUpperCase()}
                        </div>
                        <span style={{ fontWeight: '700', color: '#f1f5f9' }}>{log.profiles?.full_name || 'Staff'}</span>
                      </div>
                    </td>
                    <td style={{ padding: '25px', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
                      <div style={{ color: '#34d399', fontWeight: 'bold' }}>{new Date(log.check_in).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', hour12: true})}</div>
                      <div style={{ fontSize: '10px', color: '#64748b' }}>{new Date(log.check_in).toLocaleDateString()}</div>
                    </td>
                    <td style={{ padding: '25px', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
                      {log.leave_status ? (
                        <div style={{ color: log.leave_approval_status === 'approved' ? '#10b981' : '#f43f5e', fontSize: '10px', fontWeight: '900' }}>
                          ● LEAVE {log.leave_approval_status.toUpperCase()}
                        </div>
                      ) : log.check_out ? (
                        <div style={{ color: '#fb7185', fontWeight: 'bold' }}>{new Date(log.check_out).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', hour12: true})}</div>
                      ) : (
                        <div style={{ color: '#fbbf24', fontSize: '10px', fontWeight: '900' }}>● ON DUTY</div>
                      )}
                    </td>
                    <td style={{ padding: '25px', borderRight: '1px solid rgba(255,255,255,0.05)', maxWidth: '300px' }}>
                      <div style={{ fontSize: '11px', color: '#94a3b8', lineHeight: '1.4', display: 'flex', gap: '5px' }}>
                        <MapPin size={12} style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{log.location || 'Address not captured'}</span>
                      </div>
                    </td>
                    <td style={{ padding: '25px', textAlign: 'center' }}>
                      <div style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', padding: '5px 12px', borderRadius: '10px', color: '#818cf8', fontWeight: 'bold', fontSize: '12px' }}>
                        {log.work_hours ? `${log.work_hours.toFixed(2)}h` : '--'}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;