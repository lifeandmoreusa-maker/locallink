import React from 'react';
import Icon from '../../components/Icon';
import FormattedText from '../../components/FormattedText';

const Landing = ({ config, theme, onNext }) => {
  const displayTitle = config.themeType === 'medical' ? config.heroTitleMedical : config.heroTitle;
  const displaySubText = config.themeType === 'medical' ? config.heroSubTextMedical : config.heroSubText;
  const displayThanks = config.themeType === 'medical' ? config.medicalThanks : config.generalThanks;

  return (
    <div className="animate-fade-in flex flex-col min-h-screen">
      <div className="px-6 pt-10 pb-6 flex flex-col items-center bg-white text-center border-b border-slate-50">
        <div className="mt-4 flex flex-col items-center animate-fade-in">
          <div className="flex flex-col items-center gap-2">
            <div className="bg-gradient-to-tr from-slate-900 via-slate-800 to-indigo-950 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-700 backdrop-blur-md flex items-center gap-3 px-8 py-3.5 rounded-3xl transform hover:scale-105 transition-all duration-300">
              <Icon name="shield" size={20} className="text-emerald-400 drop-shadow-md" />
              <span className="text-[2rem] font-black italic text-white tracking-tighter leading-none drop-shadow-md">
                {config.merchantId}
              </span>
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]"></div>
            </div>
            <p className="mt-3 text-[11px] font-black text-slate-400 tracking-[0.3em] uppercase flex items-center gap-1.5 opacity-90">
              Official Partner Verified
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 py-10">
        <div className="text-left flex flex-col gap-8">
          {/* 관심 유도 */}
          <div className="animate-fade-in" style={{animationDelay: '0.1s'}}>
            <span className="inline-block bg-indigo-50 text-indigo-600 text-[10px] font-black px-3 py-1.5 rounded-lg mb-4 tracking-widest uppercase border border-indigo-100/50">
              New Era of Ad-Rewards
            </span>
            <h2 className="text-[2.2rem] font-black leading-[1.2] break-keep text-slate-900 tracking-tight">
              보는 광고에서<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">돈을 받는 광고</span>로.
            </h2>
          </div>

          {/* 이해 */}
          <div className="animate-fade-in" style={{animationDelay: '0.2s'}}>
            <div className="border-l-[3px] border-indigo-500 pl-4 py-1">
              <p className="text-[1.15rem] font-bold text-slate-700 leading-relaxed break-keep">
                광고주 <span className="text-indigo-600 font-black">인카금융서비스</span>가<br/>
                고객님께 직접 <span className="text-rose-500 font-black text-[1.25rem]">40,000원</span>의<br/>
                광고 예산을 돌려드립니다.
              </p>
            </div>
          </div>

          {/* 신뢰 */}
          <div className="animate-fade-in bg-slate-50/80 rounded-2xl p-5 border border-slate-100 shadow-sm" style={{animationDelay: '0.3s'}}>
            <div className="flex items-start gap-3">
              <div className="mt-0.5">
                <Icon name="shield-check" size={20} className="text-emerald-500" />
              </div>
              <p className="text-[13px] font-bold text-slate-600 leading-relaxed break-keep">
                본 캠페인은 <strong className="text-slate-900">실제 참여자</strong>를 대상으로 진행되는 정식 마케팅 정산 프로그램입니다. 투명하고 안전하게 보상받으세요.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 mb-12">
        <div className="rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)] border border-slate-100/80 aspect-video bg-black relative transform hover:-translate-y-1 transition-all duration-500">
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none z-10"></div>
          <video 
            className="w-full h-full object-cover"
            src="수정 완료.mp4"
            autoPlay
            loop
            muted
            playsInline
          >
            해당 브라우저는 비디오 태그를 지원하지 않습니다.
          </video>
        </div>
      </div>

      <div className="px-6 mb-12">

        <div 
          onClick={() => onNext('standard')}
          className="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 rounded-[2.5rem] p-8 text-white shadow-[0_20px_50px_rgba(30,58,138,0.25)] border border-indigo-500/20 relative overflow-hidden cursor-pointer active:scale-[0.98] transform hover:-translate-y-1 hover:shadow-[0_30px_60px_rgba(30,58,138,0.4)] transition-all duration-300 group"
        >
          <div className="absolute right-0 bottom-0 w-3/5 h-[120%] pointer-events-none transform translate-x-4 translate-y-8 group-hover:scale-105 group-hover:-translate-y-0 transition-transform duration-700 ease-out z-0">
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-slate-900/90 z-10"></div>
            <img src="/jus-character.png" alt="J-US Mascot" className="w-[120%] h-[120%] object-cover object-bottom" onError={(e) => {e.target.style.display='none'}} />
          </div>
          
          <div className="flex justify-between items-start mb-6 relative z-10">
            <div className="inline-block bg-indigo-500/20 backdrop-blur-md border border-indigo-400/30 text-indigo-300 text-[10px] font-black italic px-4 py-1.5 rounded-full uppercase tracking-tighter">
              세미나 참여 리워드
            </div>
            <div className="w-10 h-10 bg-white/5 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-300">
              <Icon name="gift" size={20} className="text-emerald-400" />
            </div>
          </div>

          <h2 className="text-[1.75rem] font-black mb-5 break-keep leading-[1.2] text-white drop-shadow-md">
            인카 서포터즈<br/>프리미엄 세미나
          </h2>
          
          <div className="flex flex-wrap gap-2 mb-10 relative z-10">
            <span className="bg-white/10 border border-white/5 px-3 py-1.5 rounded-lg text-[11px] font-bold text-slate-200">#직장인 부업</span>
            <span className="bg-white/10 border border-white/5 px-3 py-1.5 rounded-lg text-[11px] font-bold text-slate-200">#투명한 정보 공개</span>
            <span className="bg-white/10 border border-white/5 px-3 py-1.5 rounded-lg text-[11px] font-bold text-slate-200">#참여 즉시 지급</span>
          </div>

          <div className="border-t border-white/10 pt-6 flex justify-between items-end relative z-10">
            <div>
              <p className="text-[11px] font-black text-indigo-300 uppercase tracking-widest mb-1 opacity-90">참여 당일 보상금</p>
              <p className="text-[2.5rem] font-black italic text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-yellow-200 leading-none drop-shadow-[0_2px_10px_rgba(251,191,36,0.3)]">
                ₩{(config.stdReward || 40000).toLocaleString()}
              </p>
            </div>
            <div className="flex bg-amber-400 hover:bg-amber-300 text-slate-900 rounded-full items-center justify-center px-6 py-3.5 shadow-[0_0_20px_rgba(251,191,36,0.4)] group-hover:shadow-[0_0_30px_rgba(251,191,36,0.6)] group-hover:scale-105 transition-all duration-300">
              <span className="font-black mr-2 tracking-tighter">참여하기</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:translate-x-1 transition-transform">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>



    </div>
  );
};

export default Landing;
