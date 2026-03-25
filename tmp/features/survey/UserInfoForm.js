"use strict";const _jsxFileName = "src\\features\\survey\\UserInfoForm.jsx";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _react = require('react'); var _react2 = _interopRequireDefault(_react);
var _Icon = require('../../components/Icon'); var _Icon2 = _interopRequireDefault(_Icon);
var _firebase = require('../../lib/firebase');
var _utils = require('../../utils');

const UserInfoForm = ({ config, theme, formData, setFormData, agreed, setAgreed, onBack, onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = _react.useState.call(void 0, false);

  const handleSubmit = async () => {
    if (!agreed.collect || !agreed.thirdParty) return _utils.showAlert.call(void 0, "필수 동의 항목에 모두 체크해주세요.");
    if (!formData.name || !formData.phone) return _utils.showAlert.call(void 0, "성함과 연락처를 입력해 주세요.");
    
    setIsSubmitting(true);
    try {
      const leadsCol = _firebase.collection.call(void 0, _firebase.db, 'artifacts', _firebase.APP_ID, 'public', 'data', 'leads');
      const leadsSnap = await _firebase.getDocs.call(void 0, leadsCol);
      const userLeads = leadsSnap.docs.map(d => d.data()).filter(l => l.name === formData.name && l.phone === formData.phone);
      
      if (userLeads.length >= 2) { 
        setIsSubmitting(false); 
        return _utils.showAlert.call(void 0, "해당 정보로 이미 2회 신청이 완료되었습니다."); 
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
        createdAt: _firebase.serverTimestamp.call(void 0, )
      };

      await _firebase.addDoc.call(void 0, leadsCol, leadData);
      onSuccess();
    } catch (e) { 
      console.error(e);
      _utils.showAlert.call(void 0, "저장 중 오류가 발생했습니다."); 
    }
    setIsSubmitting(false);
  };

  return (
    _react2.default.createElement('div', { className: "p-8 animate-fade-in overflow-y-auto pb-20"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 58}}
      , _react2.default.createElement('button', { onClick: onBack, className: "mb-6 text-slate-400 flex items-center gap-1 font-bold text-xs"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 59}}
        , _react2.default.createElement(_Icon2.default, { name: "arrow-left", size: 14, __self: this, __source: {fileName: _jsxFileName, lineNumber: 60}}), " 이전으로"
      )

      , _react2.default.createElement('h2', { className: "text-2xl font-black text-slate-900 mb-8 italic uppercase tracking-tighter underline decoration-emerald-500 decoration-4"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 63}}, "OWNERSHIP")
      , _react2.default.createElement('p', { className: "text-slate-500 text-[13px] font-bold mb-6 ml-0.5 break-keep leading-snug"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 64}}, "소유주 정보를 입력해 주세요."   )

      , _react2.default.createElement('div', { className: "space-y-4 mb-6" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 66}}
        , _react2.default.createElement('input', { 
          type: "text", 
          placeholder: "성함", 
          className: `w-full p-4 bg-slate-50 rounded-xl font-bold outline-none border-2 border-transparent focus:${theme.border}`,
          value: formData.name, 
          onChange: e => setFormData({...formData, name: e.target.value}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 67}} 
        )
        , _react2.default.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 74}}
          , _react2.default.createElement('input', { 
            type: "text", 
            placeholder: "생년월일 (6자리)" , 
            inputMode: "numeric",
            maxLength: "6",
            className: `w-full p-4 bg-slate-50 rounded-xl font-bold outline-none border-2 border-transparent focus:${theme.border}`,
            value: formData.birth, 
            onChange: e => {
              const filteredValue = e.target.value.replace(/[^0-9]/g, "");
              setFormData({...formData, birth: filteredValue});
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 75}} 
          )
          , _react2.default.createElement('input', { 
            type: "tel", 
            placeholder: "연락처 (-제외)" , 
            className: `w-full p-4 bg-slate-50 rounded-xl font-bold outline-none border-2 border-transparent focus:${theme.border}`,
            value: formData.phone, 
            onChange: e => {
              const filteredValue = e.target.value.replace(/[^0-9]/g, "");
              setFormData({...formData, phone: filteredValue});
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 87}} 
          )
        )
        , _react2.default.createElement('input', { 
          type: "text", 
          placeholder: "거주 지역 (시/군/구)"  , 
          className: `w-full p-4 bg-slate-50 rounded-xl font-bold outline-none border-2 border-transparent focus:${theme.border}`,
          value: formData.region, 
          onChange: e => setFormData({...formData, region: e.target.value}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 98}} 
        )
      )

      , _react2.default.createElement('div', { className: "p-5 mb-8 bg-slate-900 rounded-2xl border-l-4 border-indigo-500 shadow-lg animate-fade-in"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 107}}
        , _react2.default.createElement('div', { className: "flex gap-3" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 108}}
          , _react2.default.createElement('div', { className: "mt-0.5", __self: this, __source: {fileName: _jsxFileName, lineNumber: 109}}
            , _react2.default.createElement(_Icon2.default, { name: "wallet", size: 18, className: theme.text === 'text-emerald-400' ? 'text-emerald-400' : 'text-indigo-400', __self: this, __source: {fileName: _jsxFileName, lineNumber: 110}} )
          )
          , _react2.default.createElement('div', { className: "space-y-2", __self: this, __source: {fileName: _jsxFileName, lineNumber: 112}}
            , _react2.default.createElement('p', { className: "text-[12px] font-black text-white leading-tight"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 113}}, "동의 후에도 언제든 참여 철회 가능합니다"

            )
          )
        )
      )

      , _react2.default.createElement('div', { className: "space-y-4 mb-10" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 120}}
        , _react2.default.createElement('div', { className: "bg-slate-50 p-5 rounded-2xl border border-slate-100"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 121}}
          , _react2.default.createElement('div', { className: "flex items-center gap-3 mb-4 cursor-pointer"    , onClick: () => setAgreed({...agreed, collect: !agreed.collect}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 122}}
            , _react2.default.createElement('div', { className: `w-5 h-5 rounded flex items-center justify-center border-2 transition-all ${agreed.collect ? `${theme.bg} ${theme.border} shadow-md shadow-indigo-200` : 'bg-white border-slate-200'}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 123}}
              , agreed.collect && _react2.default.createElement(_Icon2.default, { name: "check", size: 14, className: "text-white", __self: this, __source: {fileName: _jsxFileName, lineNumber: 124}})
            )
            , _react2.default.createElement('span', { className: "text-[11px] font-black text-slate-700 uppercase italic"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 126}}, "[필수] 개인정보 수집 및 이용 동의"     )
          )
          , _react2.default.createElement('div', { className: "bg-white p-3 rounded-xl border border-slate-100 text-[9px] text-slate-500 font-bold leading-relaxed"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 128}}
            , _react2.default.createElement('p', { className: `text-[10px] ${theme.text} mb-1 font-black`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 129}}, "개인정보 수집 및 이용 안내"    )
            , _react2.default.createElement('p', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 130}}, "• 수집 항목: 성명, 생년월일, 연락처, 주소, 응답 데이터"        )
            , _react2.default.createElement('p', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 131}}, "• 수집 목적 : 데이터 상거래 및 현금 지급, 내용 확인 담당자 안내"            )
            , _react2.default.createElement('p', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 132}}, "• 보유 기간: 정산 지급 완료 후 1년 또는 정보 주체의 파기 요청 시까지"             )
          )
        )

        , _react2.default.createElement('div', { className: "bg-slate-50 p-5 rounded-2xl border border-slate-100"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 136}}
          , _react2.default.createElement('div', { className: "flex items-center gap-3 mb-4 cursor-pointer"    , onClick: () => setAgreed({...agreed, thirdParty: !agreed.thirdParty}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 137}}
            , _react2.default.createElement('div', { className: `w-5 h-5 rounded flex items-center justify-center border-2 transition-all ${agreed.thirdParty ? `${theme.bg} ${theme.border} shadow-md shadow-indigo-200` : 'bg-white border-slate-200'}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 138}}
              , agreed.thirdParty && _react2.default.createElement(_Icon2.default, { name: "check", size: 14, className: "text-white", __self: this, __source: {fileName: _jsxFileName, lineNumber: 139}})
            )
            , _react2.default.createElement('span', { className: "text-[11px] font-black text-slate-700 uppercase italic"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 141}}, "[필수] 개인정보 제3자 제공 동의"    )
          )
          , _react2.default.createElement('div', { className: "bg-white p-3 rounded-xl border border-slate-100 text-[9px] text-slate-500 font-bold leading-relaxed"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 143}}
            , _react2.default.createElement('p', { className: `text-[10px] ${config.themeType === 'medical' ? 'text-emerald-600' : 'text-indigo-600'} mb-1 font-black`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 144}}, "제공받는 자 및 제3자 동의 안내"     )
            , _react2.default.createElement('p', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 145}}, "• 제공받는 자: 로컬링크 제휴 내용 확인 담당자"       )
            , _react2.default.createElement('p', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 146}}, "• 제공 목적: 약 20분내외 내용 확인 (오프라인) "        )
            , _react2.default.createElement('p', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 147}}, "• 제공 항목: "   , config.thirdPartyItems || "수집된 개인정보 및 응답 데이터 일체")
          )
        )
      )

      , _react2.default.createElement('button', { 
        onClick: handleSubmit, 
        disabled: isSubmitting,
        className: `w-full ${theme.bg} text-white py-5 rounded-2xl font-black text-lg shadow-xl uppercase tracking-widest disabled:opacity-50`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 152}}

        , isSubmitting ? '처리 중...' : '신청하기'
      )
    )
  );
};

exports. default = UserInfoForm;
