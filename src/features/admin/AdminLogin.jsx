import React, { useState } from 'react';
import { db, APP_ID, doc, getDoc } from '../../lib/firebase';
import { showAlert } from '../../utils';
import Icon from '../../components/Icon';

const AdminLogin = ({ config, onLogin, onClose }) => {
  const [loginId, setLoginId] = useState("");
  const [pw, setPw] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoggingIn(true);
    try {
      if (loginId === 'locallink') {
        const masterSnap = await getDoc(doc(db, 'artifacts', APP_ID, 'public', 'data', 'merchants', 'master_admin'));
        const masterPass = masterSnap.exists() ? masterSnap.data().password : "1234";
        if (pw === masterPass) onLogin('master');
        else showAlert("비밀번호가 틀렸습니다.");
      } else if (loginId === config.merchantId) {
        const snap = await getDoc(doc(db, 'artifacts', APP_ID, 'public', 'data', 'merchants', loginId));
        const storedPass = snap.exists() ? snap.data().password : "1234";
        if (pw === storedPass) onLogin('merchant');
        else showAlert("비밀번호가 틀렸습니다.");
      } else {
        showAlert("ID가 일치하지 않습니다.");
      }
    } catch (err) {
      console.error(err);
      showAlert("로그인 처리 중 오류 발생");
    }
    setIsLoggingIn(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 w-full px-4">
      <div className="bg-white p-10 rounded-[3rem] shadow-2xl w-full max-w-md border border-slate-100">
        <div className="text-center mb-10">
          <div className="inline-block p-4 bg-indigo-50 rounded-3xl text-indigo-600 mb-4 animate-bounce">
            <Icon name="lock" size={32} />
          </div>
          <h2 className="text-3xl font-black italic underline decoration-indigo-500 decoration-8">Admin Login</h2>
        </div>
        <form onSubmit={handleLogin} className="space-y-6">
          <input 
            type="text" 
            placeholder="Administrator ID" 
            className="w-full p-5 bg-slate-50 border-2 border-transparent focus:border-indigo-500 rounded-2xl font-black outline-none transition-all" 
            value={loginId} 
            onChange={e => setLoginId(e.target.value)} 
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="w-full p-5 bg-slate-50 border-2 border-transparent focus:border-indigo-500 rounded-2xl font-black outline-none transition-all" 
            value={pw} 
            onChange={e => setPw(e.target.value)} 
          />
          <button 
            type="submit" 
            disabled={isLoggingIn}
            className="w-full bg-slate-900 text-white p-5 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-black transition-all disabled:opacity-50"
          >
            {isLoggingIn ? 'Verifying...' : 'Access Dashboard'}
          </button>
        </form>
        <button onClick={onClose} className="w-full mt-6 text-[10px] font-black text-slate-300 uppercase tracking-widest hover:text-indigo-500">Back to Survey</button>
      </div>
    </div>
  );
};

export default AdminLogin;
