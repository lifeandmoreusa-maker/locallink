import React from 'react';
import Icon from '../../components/Icon';

const SuccessView = ({ config, theme }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-fade-in overflow-y-auto">
      <div className={`w-24 h-24 ${theme.light} ${theme.text} rounded-full flex items-center justify-center mb-10 shadow-inner`}>
        <Icon name="clipboard-check" size={48} />
      </div>
      <h2 className="text-3xl font-black mb-6 italic uppercase tracking-tighter underline decoration-indigo-500 decoration-8 break-keep text-center leading-tight">
        신청이 완료 되었습니다.
      </h2>
      <div className="text-slate-600 font-bold mb-6 break-keep italic leading-relaxed text-center whitespace-pre-wrap">
        <p className="mb-2">• 일정 안내로 다시 연락 드리겠습니다..</p>
      </div>
      
      <a href="https://pf.kakao.com/_mxhAgn/chat" target="_blank" rel="noopener noreferrer" className="w-full mb-8 animate-blink block relative">
        <div className="p-5 bg-yellow-400 rounded-2xl shadow-lg border-2 border-yellow-500 flex items-center justify-center gap-3 relative overflow-hidden">
          <Icon name="message" size={20} className="text-yellow-900" />
          <p className="text-[14px] font-black text-yellow-950 leading-tight whitespace-pre-wrap text-center">
            철회 및 궁금하신 사항은{"\n"}
            <span className="text-rose-600 underline decoration-2 font-black">카카오채널 '로컬링크'</span>로 문의 주세요
          </p>
          <span className="absolute bottom-1 right-3 text-[10px] font-black text-yellow-950/40 italic uppercase tracking-tighter">click</span>
        </div>
      </a>

      <div className="w-full mb-8 text-center">
        <button className="w-full bg-slate-900 text-white p-5 rounded-2xl font-black uppercase shadow-xl mb-4 active:scale-[0.98] transition-all text-[11px] leading-relaxed">
          "뺏기면 정보, 팔면 자산입니다."<br/><br/>
          "정당한 '가격표'가 붙어야 합니다."
        </button>
        
        <div className="p-4 bg-rose-50 border-2 border-dotted border-rose-500 rounded-2xl flex items-center gap-3 animate-fade-in w-full">
          <Icon name="shield" size={20} className="text-rose-600 flex-shrink-0" />
          <div className="text-[11px] font-black text-rose-700 break-keep leading-relaxed text-left">
            -금융 전문가(보험, 재무, 경영, 세무)는 <br/>
            &nbsp;&nbsp; 확인 절차에 참여하실수 없습니다!<br/>
            - 신청 철회를 요청해주세요!
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessView;
