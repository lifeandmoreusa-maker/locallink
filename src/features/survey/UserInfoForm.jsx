import React, { useState } from 'react';
import Icon from '../../components/Icon';
import { db, APP_ID, collection, addDoc, serverTimestamp, getDocs, query } from '../../lib/firebase';
import { showAlert } from '../../utils';

const UserInfoForm = ({ config, theme, formData, setFormData, agreed, setAgreed, onBack, onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!agreed.collect || !agreed.thirdParty) return showAlert("필수 동의 항목에 모두 체크해주세요.");
    if (!formData.name || !formData.phone) return showAlert("성함과 연락처를 입력해 주세요.");
    
    setIsSubmitting(true);
    try {
      const leadsCol = collection(db, 'artifacts', APP_ID, 'public', 'data', 'leads');
      const leadsSnap = await getDocs(leadsCol);
      const userLeads = leadsSnap.docs.map(d => d.data()).filter(l => l.name === formData.name && l.phone === formData.phone);
      
      if (userLeads.length >= 2) { 
        setIsSubmitting(false); 
        return showAlert("해당 정보로 이미 2회 신청이 완료되었습니다."); 
      }
      
      const premiumCategories = ['전문직', '자산가', '법인 대표', '개인사업자'];
      const isPremium = premiumCategories.includes(formData.category);
      const tierKey = isPremium ? "premium" : "standard";
      const sellingPrice = isPremium ? config.prePrice : config.stdPrice;
      const customerReward = isPremium ? config.preReward : config.stdReward;
      
      const leadData = {
        ...formData, 
        q6Choice: "자동 수락됨", 
        merchantId: config.merchantId, 
        merchantName: config.merchantName,
        marketerName: config.marketerName, 
        marketerRecipient: config.marketerRecipient || "정보 없음",
        tier: tierKey, 
        sellingPrice, 
        customerReward, 
        isConsulted: false, 
        isFake: false, 
        isRewardPaid: false, 
        isCustomerPaid: false, 
        isMerchantPaid: false, 
        createdAt: serverTimestamp()
      };

      await addDoc(leadsCol, leadData);
      onSuccess();
    } catch (e) { 
      console.error(e);
      showAlert("저장 중 오류가 발생했습니다."); 
    }
    setIsSubmitting(false);
  };

  return (
    <div className="p-8 animate-fade-in overflow-y-auto pb-20">
      <button onClick={onBack} className="mb-6 text-slate-400 flex items-center gap-1 font-bold text-xs">
        <Icon name="arrow-left" size={14}/> 이전으로
      </button>
      
      <h2 className="text-2xl font-black text-slate-900 mb-8 italic uppercase tracking-tighter underline decoration-emerald-500 decoration-4">OWNERSHIP</h2>
      <p className="text-slate-500 text-[13px] font-bold mb-6 ml-0.5 break-keep leading-snug">소유주 정보를 입력해 주세요.</p>
      
      <div className="space-y-4 mb-6">
        <input 
          type="text" 
          placeholder="성함" 
          className={`w-full p-4 bg-slate-50 rounded-xl font-bold outline-none border-2 border-transparent focus:${theme.border}`}
          value={formData.name} 
          onChange={e => setFormData({...formData, name: e.target.value})} 
        />
        <div className="grid grid-cols-2 gap-3">
          <input 
            type="text" 
            placeholder="생년월일 (6자리)" 
            inputMode="numeric"
            maxLength="6"
            className={`w-full p-4 bg-slate-50 rounded-xl font-bold outline-none border-2 border-transparent focus:${theme.border}`}
            value={formData.birth} 
            onChange={e => {
              const filteredValue = e.target.value.replace(/[^0-9]/g, "");
              setFormData({...formData, birth: filteredValue});
            }} 
          />
          <input 
            type="tel" 
            placeholder="연락처 (-제외)" 
            className={`w-full p-4 bg-slate-50 rounded-xl font-bold outline-none border-2 border-transparent focus:${theme.border}`}
            value={formData.phone} 
            onChange={e => {
              const filteredValue = e.target.value.replace(/[^0-9]/g, "");
              setFormData({...formData, phone: filteredValue});
            }} 
          />
        </div>
        <input 
          type="text" 
          placeholder="거주 지역 (시/군/구)" 
          className={`w-full p-4 bg-slate-50 rounded-xl font-bold outline-none border-2 border-transparent focus:${theme.border}`}
          value={formData.region} 
          onChange={e => setFormData({...formData, region: e.target.value})} 
        />
      </div>

      <div className="p-5 mb-8 bg-slate-900 rounded-2xl border-l-4 border-indigo-500 shadow-lg animate-fade-in">
        <div className="flex gap-3">
          <div className="mt-0.5">
            <Icon name="wallet" size={18} className={theme.text === 'text-emerald-400' ? 'text-emerald-400' : 'text-indigo-400'} />
          </div>
          <div className="space-y-2">
            <p className="text-[12px] font-black text-white leading-tight">
              동의 후에도 언제든 참여 철회 가능합니다
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4 mb-10">
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
          <div className="flex items-center gap-3 mb-4 cursor-pointer" onClick={() => setAgreed({...agreed, collect: !agreed.collect})}>
            <div className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-all ${agreed.collect ? `${theme.bg} ${theme.border} shadow-md shadow-indigo-200` : 'bg-white border-slate-200'}`}>
              {agreed.collect && <Icon name="check" size={14} className="text-white"/>}
            </div>
            <span className="text-[11px] font-black text-slate-700 uppercase italic">[필수] 개인정보 수집 및 이용 동의</span>
          </div>
          <div className="bg-white p-3 rounded-xl border border-slate-100 text-[9px] text-slate-500 font-bold leading-relaxed">
            <p className={`text-[10px] ${theme.text} mb-1 font-black`}>개인정보 수집 및 이용 안내</p>
            <p>• 수집 항목: 성명, 생년월일, 연락처, 주소, 응답 데이터</p>
            <p>• 수집 목적 : 데이터 상거래 및 현금 지급, 내용 확인 담당자 안내</p>
            <p>• 보유 기간: 정산 지급 완료 후 1년 또는 정보 주체의 파기 요청 시까지</p>
          </div>
        </div>
      
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
          <div className="flex items-center gap-3 mb-4 cursor-pointer" onClick={() => setAgreed({...agreed, thirdParty: !agreed.thirdParty})}>
            <div className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-all ${agreed.thirdParty ? `${theme.bg} ${theme.border} shadow-md shadow-indigo-200` : 'bg-white border-slate-200'}`}>
              {agreed.thirdParty && <Icon name="check" size={14} className="text-white"/>}
            </div>
            <span className="text-[11px] font-black text-slate-700 uppercase italic">[필수] 개인정보 제3자 제공 동의</span>
          </div>
          <div className="bg-white p-3 rounded-xl border border-slate-100 text-[9px] text-slate-500 font-bold leading-relaxed">
            <p className={`text-[10px] ${config.themeType === 'medical' ? 'text-emerald-600' : 'text-indigo-600'} mb-1 font-black`}>제공받는 자 및 제3자 동의 안내</p>
            <p>• 제공받는 자: 로컬링크 제휴 내용 확인 담당자</p>
            <p>• 제공 목적: 약 20분내외 내용 확인 (오프라인) </p>
            <p>• 제공 항목: {config.thirdPartyItems || "수집된 개인정보 및 응답 데이터 일체"}</p>
          </div>
        </div>
      </div>

      <button 
        onClick={handleSubmit} 
        disabled={isSubmitting}
        className={`w-full ${theme.bg} text-white py-5 rounded-2xl font-black text-lg shadow-xl uppercase tracking-widest disabled:opacity-50`}
      >
        {isSubmitting ? '처리 중...' : '신청하기'}
      </button>
    </div>
  );
};

export default UserInfoForm;
