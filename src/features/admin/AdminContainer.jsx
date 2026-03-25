import React, { useState, useEffect, useMemo } from 'react';
import { db, APP_ID, auth, onAuthStateChanged, doc, getDoc, collection, onSnapshot } from '../../lib/firebase';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';
import AdminSettings from './AdminSettings';
import { showAlert } from '../../utils';

const AdminContainer = ({ config, setConfig, setView }) => {
  const [adminType, setAdminType] = useState(null); 
  const [user, setUser] = useState(null);
  const [leads, setLeads] = useState([]);
  const [allMerchants, setAllMerchants] = useState([]); 
  const [activeTab, setActiveTab] = useState("list");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setIsLoading(false);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (adminType && user) {
      const qLeads = collection(db, 'artifacts', APP_ID, 'public', 'data', 'leads');
      const unsubLeads = onSnapshot(qLeads, (snapshot) => {
        let data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        if (adminType === 'merchant') data = data.filter(l => l.merchantId === config.merchantId);
        setLeads(data.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)));
      });

      let unsubMerchants = () => {};
      if (adminType === 'master') {
        const qMerchants = collection(db, 'artifacts', APP_ID, 'public', 'data', 'merchants');
        unsubMerchants = onSnapshot(qMerchants, (snapshot) => {
          const data = snapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() }))
            .filter(m => m.id !== 'master_admin');
          setAllMerchants(data);
        });
      }
      return () => { unsubLeads(); unsubMerchants(); };
    }
  }, [adminType, user, config.merchantId]);

  if (isLoading) return <div className="p-10 text-center font-black">Loading...</div>;

  if (!adminType) {
    return (
      <AdminLogin 
        config={config} 
        onLogin={(type) => setAdminType(type)} 
        onClose={() => setView('survey')}
      />
    );
  }

  return (
    <div className="w-full max-w-7xl bg-slate-50 min-h-screen p-6 flex flex-col items-center">
      <header className="flex justify-between items-center mb-6 w-full">
        <div className="flex flex-col">
          <h1 className="text-2xl font-black italic underline decoration-indigo-500 decoration-[6px]">Control Center</h1>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            {adminType === 'master' ? 'Master Admin' : `Merchant: ${config.merchantId}`}
          </span>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setActiveTab("list")} className={`px-4 py-2 rounded-full text-[10px] font-black ${activeTab === 'list' ? 'bg-slate-900 text-white' : 'bg-white text-slate-400'}`}>Leads ({leads.length})</button>
          <button onClick={() => setActiveTab("settings")} className={`px-4 py-2 rounded-full text-[10px] font-black ${activeTab === 'settings' ? 'bg-slate-900 text-white' : 'bg-white text-slate-400'}`}>Settings</button>
          <button onClick={() => { setAdminType(null); setView('survey'); }} className="px-4 py-2 bg-rose-50 text-rose-500 rounded-full text-[10px] font-black uppercase">Logout</button>
        </div>
      </header>

      {activeTab === 'list' ? (
        <AdminDashboard 
          leads={leads} 
          adminType={adminType} 
          config={config} 
        />
      ) : (
        <AdminSettings 
          config={config} 
          setConfig={setConfig} 
          adminType={adminType}
          allMerchants={allMerchants}
        />
      )}
    </div>
  );
};

export default AdminContainer;
