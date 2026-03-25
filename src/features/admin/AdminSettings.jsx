import React, { useState } from 'react';
import Icon from '../../components/Icon';
import { db, APP_ID, doc, setDoc, updateDoc, getDoc, deleteDoc } from '../../lib/firebase';
import { showAlert } from '../../utils';

const AdminSettings = ({ config, setConfig, adminType, allMerchants }) => {
  const [isMarketerLocked, setIsMarketerLocked] = useState(!!(config.marketerName && config.marketerName.trim() !== ""));

  const handleSaveConfig = async () => {
    try {
      await setDoc(doc(db, 'artifacts', APP_ID, 'public', 'data', 'merchants', config.merchantId), config);
      if (config.marketerName && config.marketerName.trim() !== "") {
        setIsMarketerLocked(true);
      }
      showAlert("설정이 저장되었습니다.");
    } catch (e) { 
      console.error(e);
      showAlert("저장 실패"); 
    }
  };

  const handleUpdatePassword = async (newPw) => {
    if (!newPw) return showAlert("비밀번호를 입력하세요.");
    try {
      const targetId = adminType === 'master' ? 'master_admin' : config.merchantId;
      const docRef = doc(db, 'artifacts', APP_ID, 'public', 'data', 'merchants', targetId);
      const snap = await getDoc(docRef);
      if (snap.exists()) await updateDoc(docRef, { password: newPw });
      else await setDoc(docRef, { ...config, password: newPw });
      showAlert("비밀번호가 변경되었습니다.");
    } catch (e) { showAlert("변경 실패"); }
  };

  const handleMasterPasswordReset = async (mId) => {
    if (!confirm(`${mId} 매장의 비밀번호를 '1234'로 초기화하시겠습니까?`)) return;
    try {
      await updateDoc(doc(db, 'artifacts', APP_ID, 'public', 'data', 'merchants', mId), { password: "1234" });
      showAlert(`${mId} 매장의 비밀번호가 초기화되었습니다.`);
    } catch (e) { showAlert("비밀번호 초기화 실패"); }
  };

  const handleMasterMerchantDelete = async (mId) => {
    if (!confirm(`${mId} 매장을 시스템에서 완전히 삭제하시겠습니까? 삭제 후에는 복구가 불가능합니다.`)) return;
    try {
      await deleteDoc(doc(db, 'artifacts', APP_ID, 'public', 'data', 'merchants', mId));
      showAlert(`${mId} 매장이 정상적으로 삭제되었습니다.`);
    } catch (e) { showAlert("매장 삭제 실패"); }
  };

  const theme = config.themeType === 'medical' ? { bg: 'bg-emerald-600' } : { bg: 'bg-indigo-600' };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full animate-fade-in pb-20">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 h-fit">
        <h3 className="font-black mb-6 italic text-indigo-600 uppercase tracking-tighter">Category & Theme Settings</h3>
        <div className="space-y-6">
          <div className="p-5 bg-slate-900 rounded-3xl">
            <p className="text-[10px] font-black text-indigo-400 uppercase italic mb-3 flex items-center gap-1.5"><Icon name="settings" size={12}/> 매장 카테고리 선택</p>
            <div className="flex gap-2">
              <button onClick={() => setConfig({...config, themeType: 'general'})} className={`flex-1 p-4 rounded-2xl font-black text-[10px] uppercase transition-all ${config.themeType === 'general' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white/5 text-white/30 border border-white/10'}`}>카테고리 1 (일반매장)</button>
              <button onClick={() => setConfig({...config, themeType: 'medical'})} className={`flex-1 p-4 rounded-2xl font-black text-[10px] uppercase transition-all ${config.themeType === 'medical' ? 'bg-emerald-600 text-white shadow-lg' : 'bg-white/5 text-white/30 border border-white/10'}`}>카테고리 2 (병원/의원)</button>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <h4 className="text-[11px] font-black text-slate-800 uppercase flex items-center gap-1.5"><Icon name="edit" size={12}/> Content Customization</h4>
              <span className="text-[9px] font-bold text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded italic">태그 지원: [#코드]내용[/#]</span>
            </div>
            {config.themeType === 'general' ? (
              <>
                <div>
                  <label className="text-[10px] font-black text-slate-400 ml-1 uppercase mb-1 block">Main Title (일반 매장)</label>
                  <textarea className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl font-bold text-xs h-24 resize-none" value={config.heroTitle} onChange={e => setConfig({...config, heroTitle: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 ml-1 uppercase mb-1 block">Sub Text (일반 매장)</label>
                  <textarea className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl font-bold text-xs h-32 resize-none" value={config.heroSubText} onChange={e => setConfig({...config, heroSubText: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-indigo-600 ml-1 uppercase mb-1 block">Legal Notice (감사 멘트)</label>
                  <textarea className="w-full p-4 bg-indigo-50 border border-indigo-100 rounded-xl font-bold text-xs h-28 resize-none" value={config.generalThanks} onChange={e => setConfig({...config, generalThanks: e.target.value})} />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="text-[10px] font-black text-emerald-600 ml-1 uppercase mb-1 block">Main Title (병원/의원)</label>
                  <textarea className="w-full p-4 bg-emerald-50 border border-emerald-100 rounded-xl font-bold text-xs h-24 resize-none" value={config.heroTitleMedical} onChange={e => setConfig({...config, heroTitleMedical: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-emerald-600 ml-1 uppercase mb-1 block">Sub Text (병원/의원)</label>
                  <textarea className="w-full p-4 bg-emerald-50 border border-emerald-100 rounded-xl font-bold text-xs h-32 resize-none" value={config.heroSubTextMedical} onChange={e => setConfig({...config, heroSubTextMedical: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-emerald-700 ml-1 uppercase mb-1 block">Legal Notice (감사 멘트)</label>
                  <textarea className="w-full p-4 bg-emerald-100/50 border border-emerald-200 rounded-xl font-bold text-xs h-28 resize-none" value={config.medicalThanks} onChange={e => setConfig({...config, medicalThanks: e.target.value})} />
                </div>
              </>
            )}
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-[10px] font-black text-slate-400 ml-1 uppercase mb-2 block">Merchant Name</label><input className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl font-bold text-xs" value={config.merchantName} onChange={e => setConfig({...config, merchantName: e.target.value})} /></div>
            <div><label className="text-[10px] font-black text-slate-400 ml-1 uppercase mb-2 block">영업자명</label><input className={`w-full p-4 rounded-xl font-bold text-xs border ${isMarketerLocked ? 'bg-slate-100 text-slate-400 cursor-not-allowed border-slate-200' : 'bg-white border-slate-100'}`} value={config.marketerName} onChange={e => !isMarketerLocked && setConfig({...config, marketerName: e.target.value})} disabled={isMarketerLocked} placeholder="영업자 성함" /></div>
          </div>
          <button onClick={handleSaveConfig} className={`w-full ${theme.bg} text-white py-4 rounded-2xl font-black text-xs uppercase shadow-xl flex items-center justify-center gap-2 hover:opacity-90 transition-all`}><Icon name="save" size={16}/> Save All Category Settings</button>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 h-fit space-y-8">
        <div className="h-fit">
          <h3 className="font-black mb-6 italic text-rose-600 uppercase tracking-tighter">Pricing & Security</h3>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black text-indigo-600 ml-1 uppercase mb-2 block italic">Std Price (판매가)</label>
                <input 
                  type="number" 
                  className={`w-full p-4 rounded-xl font-black text-xs border ${adminType === 'master' ? 'bg-indigo-50 border-indigo-100' : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'}`} 
                  value={config.stdPrice} 
                  onChange={e => adminType === 'master' && setConfig({...config, stdPrice: Number(e.target.value)})} 
                  disabled={adminType !== 'master'} 
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-indigo-600 ml-1 uppercase mb-2 block italic">Std Reward (고객 리워드)</label>
                <input 
                  type="number" 
                  className={`w-full p-4 rounded-xl font-black text-xs border ${adminType === 'master' ? 'bg-indigo-50 border-indigo-100' : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'}`} 
                  value={config.stdReward} 
                  onChange={e => adminType === 'master' && setConfig({...config, stdReward: Number(e.target.value)})} 
                  disabled={adminType !== 'master'} 
                />
              </div>
            </div>
            {adminType === 'master' && (
              <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                <p className="text-[10px] font-black text-indigo-600 uppercase mb-2">Master Only Info</p>
                <p className="text-[11px] font-bold text-slate-600">위 가격 정책은 모든 매장의 기본값으로 적용됩니다.</p>
              </div>
            )}
            <div>
              <label className="text-[10px] font-black text-slate-400 ml-1 uppercase mb-2 block">Change Password</label>
              <div className="flex gap-2">
                <input id="newAdminPw" type="password" placeholder="새 비밀번호 입력" className="flex-1 p-4 bg-slate-50 border border-slate-100 rounded-xl font-bold text-xs" />
                <button onClick={() => handleUpdatePassword(document.getElementById('newAdminPw').value)} className="bg-slate-900 text-white px-6 py-4 rounded-xl font-black text-[10px] uppercase shadow-md">Update</button>
              </div>
            </div>
          </div>
        </div>

        {adminType === 'master' && (
          <div className="pt-8 border-t border-slate-100">
            <h3 className="font-black mb-6 italic text-emerald-600 uppercase tracking-tighter">Merchant Management (Master Only)</h3>
            <div className="space-y-4">
              {allMerchants.map(m => (
                <div key={m.id} className="p-4 bg-slate-50 border border-slate-100 rounded-3xl flex justify-between items-center group hover:bg-white hover:shadow-xl transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 font-black italic">{m.id.substring(0,2).toUpperCase()}</div>
                    <div>
                      <p className="text-[12px] font-black">{m.id}</p>
                      <p className="text-[10px] font-bold text-slate-400">{m.merchantName || 'Unnamed'}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleMasterPasswordReset(m.id)} className="p-2 bg-white text-slate-400 rounded-xl hover:text-indigo-600 shadow-sm transition-all" title="비밀번호 초기화"><Icon name="refresh" size={14}/></button>
                    <button onClick={() => handleMasterMerchantDelete(m.id)} className="p-2 bg-white text-slate-400 rounded-xl hover:text-rose-600 shadow-sm transition-all" title="매장 삭제"><Icon name="trash" size={14}/></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminSettings;
