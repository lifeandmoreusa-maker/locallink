import React from 'react';
import Icon from '../../components/Icon';
import { db, APP_ID, doc, updateDoc, deleteDoc } from '../../lib/firebase';
import { getCalculatedReward, showAlert } from '../../utils';

const LeadsTable = ({ filteredLeads, adminType, config }) => {

  const handleStatusUpdate = async (leadId, field, value) => {
    try {
      await updateDoc(doc(db, 'artifacts', APP_ID, 'public', 'data', 'leads', leadId), { [field]: value });
    } catch (e) {
      console.error(e);
      showAlert("상태 업데이트 실패");
    }
  };

  const handleDeleteLead = async (leadId) => {
    if (!confirm("이 고객 데이터를 영구적으로 삭제하시겠습니까? 삭제 후에는 복구가 불가능합니다.")) return;
    try {
      await deleteDoc(doc(db, 'artifacts', APP_ID, 'public', 'data', 'leads', leadId));
      showAlert("데이터가 정상적으로 삭제되었습니다.");
    } catch (e) {
      console.error(e);
      showAlert("삭제 실패");
    }
  };

  return (
    <div className="admin-table-container">
      <table className="w-full text-left text-[11px] font-bold">
        <thead className="bg-slate-900 text-white text-[9px] font-black uppercase italic">
          <tr>
            <th className="p-4 w-12">No.</th>
            <th className="p-4">접수일</th>
            <th className="p-4">고객/연락처/생년월일</th>
            <th className="p-4">등급/지역</th>
            {adminType === 'master' && <th className="p-4">선택자산</th>}
            <th className="p-4">매장 ID</th>
            <th className="p-4">영업자</th>
            <th className="p-4">상담/허위</th>
            <th className="p-4">판매금액</th>
            <th className="p-4">고객대금</th>
            <th className="p-4">리워드 정산</th>
            <th className="p-4">본사지급상태</th>
            <th className="p-4 text-center">고객지급상태</th>
            <th className="p-4">매장용(할인)</th>
            {adminType === 'master' && <th className="p-4 text-center">관리</th>}
          </tr>
        </thead>
        <tbody>
          {filteredLeads.map((l, i) => { 
            const rewards = getCalculatedReward(l); 
            const dateOnly = l.createdAt?.toDate() ? new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(l.createdAt.toDate()) : "-"; 
            return (
              <tr key={l.id} className={`border-b border-slate-50 ${l.isFake ? 'bg-rose-50 opacity-60' : ''}`}>
                <td className="p-4 text-slate-400 italic">{filteredLeads.length - i}</td>
                <td className="p-4 text-slate-500 font-medium">{dateOnly}</td>
                <td className="p-4">
                  {l.name}<br/>
                  <span className="text-slate-400 font-medium">{l.phone}</span><br/>
                  <span className="text-slate-400 font-medium">{l.birth}</span>
                </td>
                <td className="p-4 uppercase">{l.tier}<br/><span className="text-slate-400 font-medium">{l.region}</span></td>
                {adminType === 'master' && (
                  <td className="p-4 text-slate-500 font-medium break-keep">
                    <span className="text-[10px] text-indigo-400 font-bold block mb-0.5">[{l.category}]</span>
                    {l.interest}
                  </td>
                )}
                <td className="p-4 font-black text-indigo-600 italic">{l.merchantId}</td>
                <td className="p-4 text-emerald-600 font-black italic">{l.marketerName}</td>
                <td className="p-4 space-y-1">
                  {adminType === 'master' ? (
                    <>
                      <label className="flex items-center gap-1 cursor-pointer"><input type="checkbox" checked={l.isConsulted} onChange={(e) => handleStatusUpdate(l.id, 'isConsulted', e.target.checked)} /> 상담완료</label>
                      <label className="flex items-center gap-1 cursor-pointer text-rose-500"><input type="checkbox" checked={l.isFake} onChange={(e) => handleStatusUpdate(l.id, 'isFake', e.target.checked)} /> 허위정보</label>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-1"><Icon name={l.isConsulted ? "check" : "loader"} size={12} className={l.isConsulted ? "text-indigo-600" : "text-slate-300"} /> <span className={l.isConsulted ? "text-indigo-600" : "text-slate-400"}>상담{l.isConsulted ? '완료' : '대기'}</span></div>
                      {l.isFake && <div className="flex items-center gap-1 text-rose-500"><Icon name="alert-circle" size={12} /> 허위정보</div>}
                    </>
                  )}
                </td>
                <td className="p-4">
                  {adminType === 'master' ? (
                    <div className="flex items-center gap-1">
                      <input 
                        type="number" 
                        className="w-24 p-1.5 border rounded-lg bg-slate-50 font-black text-indigo-600 outline-none focus:ring-2 focus:ring-indigo-500" 
                        defaultValue={l.sellingPrice} 
                        onBlur={(e) => handleStatusUpdate(l.id, 'sellingPrice', Number(e.target.value))}
                      />
                      <span className="text-[9px] text-slate-400 font-black uppercase">won</span>
                    </div>
                  ) : (
                    <span className="font-black text-slate-700">{Number(l.sellingPrice).toLocaleString()}원</span>
                  )}
                </td>
                <td className="p-4">
                  {adminType === 'master' ? (
                    <div className="flex items-center gap-1">
                      <input 
                        type="number" 
                        className="w-24 p-1.5 border rounded-lg bg-slate-50 font-black text-rose-600 outline-none focus:ring-2 focus:ring-indigo-500" 
                        defaultValue={l.customerReward} 
                        onBlur={(e) => handleStatusUpdate(l.id, 'customerReward', Number(e.target.value))}
                      />
                      <span className="text-[9px] text-slate-400 font-black uppercase">won</span>
                    </div>
                  ) : (
                    <span className="font-black text-slate-700">{Number(l.customerReward).toLocaleString()}원</span>
                  )}
                </td>
                <td className="p-4">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-indigo-600 font-black">매장: {rewards.owner.toLocaleString()}원</span>
                    <span className="text-slate-500 text-[10px]">플랫폼: {rewards.platform.toLocaleString()}원</span>
                    <span className="text-emerald-600 text-[10px]">영업: {rewards.marketer.toLocaleString()}원</span>
                  </div>
                </td>
                <td className="p-4">
                  {adminType === 'master' ? (
                    <button onClick={() => handleStatusUpdate(l.id, 'isRewardPaid', !l.isRewardPaid)} className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-colors ${l.isRewardPaid ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}>{l.isRewardPaid ? '지급완료' : '지급대기'}</button>
                  ) : (
                    <span className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase ${l.isRewardPaid ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-400'}`}>{l.isRewardPaid ? '지급완료' : '지급대기'}</span>
                  )}
                </td>
                <td className="p-4">
                  <div className="flex flex-col items-center gap-2">
                    {adminType === 'master' ? (
                      <button onClick={() => handleStatusUpdate(l.id, 'isCustomerPaid', !l.isCustomerPaid)} className={`w-full px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-colors ${l.isCustomerPaid ? 'bg-emerald-500 text-white shadow-md' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}>{l.isCustomerPaid ? '지급완료' : '지급대기'}</button>
                    ) : (
                      <span className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase ${l.isCustomerPaid ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>{l.isCustomerPaid ? '지급완료' : '지급대기'}</span>
                    )}
                  </div>
                </td>
                <td className="p-4 text-center">
                  <button onClick={() => handleStatusUpdate(l.id, 'isMerchantPaid', !l.isMerchantPaid)} className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-colors ${l.isMerchantPaid ? 'bg-orange-500 text-white shadow-md' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}>{l.isMerchantPaid ? '지급완료' : '지급대기'}</button>
                </td>
                {adminType === 'master' && (
                  <td className="p-4 text-center">
                    <button 
                      onClick={() => handleDeleteLead(l.id)} 
                      className="p-2 bg-rose-100 text-rose-600 rounded-lg hover:bg-rose-200 transition-all shadow-sm"
                      title="데이터 삭제"
                    >
                      <Icon name="trash" size={14} />
                    </button>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default LeadsTable;
