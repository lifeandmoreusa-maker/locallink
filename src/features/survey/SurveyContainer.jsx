import React, { useState } from 'react';
import Landing from './Landing';
import SeminarDetails from './SeminarDetails';
import UserInfoForm from './UserInfoForm';
import SuccessView from './SuccessView';

const SurveyContainer = ({ config, theme }) => {
  const [step, setStep] = useState(0);
  const [tier, setTier] = useState(null);
  const [formData, setFormData] = useState({ 
    name: "", birth: "", phone: "", region: "", category: "", 
    interest: "", threat: "", interestTopic: "", extraDetail: "",
    selectedFinancialTopics: [], 
    userSituation: "" 
  });
  const [agreed, setAgreed] = useState({ collect: false, thirdParty: false, contract: false });

  const nextStep = (s) => setStep(s);

  return (
    <div className="w-full max-w-md bg-white min-h-screen flex flex-col relative shadow-2xl">
      <div className="flex-1 pb-10">
        {step === 0 && (
          <Landing 
            config={config} 
            theme={theme} 
            onNext={(t) => { setTier(t); setStep(1); }} 
          />
        )}
        {step === 1 && (
          <SeminarDetails 
            config={config} 
            theme={theme} 
            onBack={() => setStep(0)}
            onNext={() => {
              setFormData({ ...formData, category: "인카 서포터즈 세미나", interest: "금융 보상 체계" });
              setStep(9);
            }}
          />
        )}
        {step === 9 && (
          <UserInfoForm 
            config={config} 
            theme={theme} 
            formData={formData}
            setFormData={setFormData}
            agreed={agreed}
            setAgreed={setAgreed}
            onBack={() => setStep(1)}
            onSuccess={() => setStep(10)}
          />
        )}
        {step === 10 && (
          <SuccessView 
            config={config} 
            theme={theme} 
          />
        )}
      </div>

      {/* Footer */}
      <a 
        href="https://locallink-web.vercel.app/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="mt-auto block bg-[#0a0b14] w-full py-8 border-t border-white/5 cursor-pointer hover:bg-[#0f111a] transition-colors"
      >
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-2 transition-transform hover:scale-105">
            <img src="/incar_white_top.png" alt="INCAR" className="h-[28px] object-contain" onError={(e) => {e.target.style.display='none'}} />
          </div>

          <p className="text-[#2eadff] font-bold tracking-[0.25em] text-[11px] md:text-xs uppercase">
            YOUR LIFETIME FINANCIAL PARTNER
          </p>

          <div className="flex items-center gap-2 text-slate-500 text-[10px] mt-2 opacity-50">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            <span className="tracking-widest font-bold">MANAGEMENT ACCESS</span>
          </div>
        </div>
      </a>
    </div>
  );
};

export default SurveyContainer;
