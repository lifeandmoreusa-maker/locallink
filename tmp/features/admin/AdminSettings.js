"use strict";const _jsxFileName = "src\\features\\admin\\AdminSettings.jsx";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _react = require('react'); var _react2 = _interopRequireDefault(_react);
var _Icon = require('../../components/Icon'); var _Icon2 = _interopRequireDefault(_Icon);
var _firebase = require('../../lib/firebase');
var _utils = require('../../utils');

const AdminSettings = ({ config, setConfig, adminType, allMerchants }) => {
  const [isMarketerLocked, setIsMarketerLocked] = _react.useState.call(void 0, !!(config.marketerName && config.marketerName.trim() !== ""));

  const handleSaveConfig = async () => {
    try {
      await _firebase.setDoc.call(void 0, _firebase.doc.call(void 0, _firebase.db, 'artifacts', _firebase.APP_ID, 'public', 'data', 'merchants', config.merchantId), config);
      if (config.marketerName && config.marketerName.trim() !== "") {
        setIsMarketerLocked(true);
      }
      _utils.showAlert.call(void 0, "설정이 저장되었습니다.");
    } catch (e) { 
      console.error(e);
      _utils.showAlert.call(void 0, "저장 실패"); 
    }
  };

  const handleUpdatePassword = async (newPw) => {
    if (!newPw) return _utils.showAlert.call(void 0, "비밀번호를 입력하세요.");
    try {
      const targetId = adminType === 'master' ? 'master_admin' : config.merchantId;
      const docRef = _firebase.doc.call(void 0, _firebase.db, 'artifacts', _firebase.APP_ID, 'public', 'data', 'merchants', targetId);
      const snap = await _firebase.getDoc.call(void 0, docRef);
      if (snap.exists()) await _firebase.updateDoc.call(void 0, docRef, { password: newPw });
      else await _firebase.setDoc.call(void 0, docRef, { ...config, password: newPw });
      _utils.showAlert.call(void 0, "비밀번호가 변경되었습니다.");
    } catch (e) { _utils.showAlert.call(void 0, "변경 실패"); }
  };

  const handleMasterPasswordReset = async (mId) => {
    if (!confirm(`${mId} 매장의 비밀번호를 '1234'로 초기화하시겠습니까?`)) return;
    try {
      await _firebase.updateDoc.call(void 0, _firebase.doc.call(void 0, _firebase.db, 'artifacts', _firebase.APP_ID, 'public', 'data', 'merchants', mId), { password: "1234" });
      _utils.showAlert.call(void 0, `${mId} 매장의 비밀번호가 초기화되었습니다.`);
    } catch (e) { _utils.showAlert.call(void 0, "비밀번호 초기화 실패"); }
  };

  const handleMasterMerchantDelete = async (mId) => {
    if (!confirm(`${mId} 매장을 시스템에서 완전히 삭제하시겠습니까? 삭제 후에는 복구가 불가능합니다.`)) return;
    try {
      await _firebase.deleteDoc.call(void 0, _firebase.doc.call(void 0, _firebase.db, 'artifacts', _firebase.APP_ID, 'public', 'data', 'merchants', mId));
      _utils.showAlert.call(void 0, `${mId} 매장이 정상적으로 삭제되었습니다.`);
    } catch (e) { _utils.showAlert.call(void 0, "매장 삭제 실패"); }
  };

  const theme = config.themeType === 'medical' ? { bg: 'bg-emerald-600' } : { bg: 'bg-indigo-600' };

  return (
    _react2.default.createElement('div', { className: "grid grid-cols-1 md:grid-cols-2 gap-6 w-full animate-fade-in pb-20"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 53}}
      , _react2.default.createElement('div', { className: "bg-white p-8 rounded-3xl shadow-sm border border-slate-100 h-fit"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 54}}
        , _react2.default.createElement('h3', { className: "font-black mb-6 italic text-indigo-600 uppercase tracking-tighter"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 55}}, "Category & Theme Settings"   )
        , _react2.default.createElement('div', { className: "space-y-6", __self: this, __source: {fileName: _jsxFileName, lineNumber: 56}}
          , _react2.default.createElement('div', { className: "p-5 bg-slate-900 rounded-3xl"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 57}}
            , _react2.default.createElement('p', { className: "text-[10px] font-black text-indigo-400 uppercase italic mb-3 flex items-center gap-1.5"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 58}}, _react2.default.createElement(_Icon2.default, { name: "settings", size: 12, __self: this, __source: {fileName: _jsxFileName, lineNumber: 58}}), " 매장 카테고리 선택"   )
            , _react2.default.createElement('div', { className: "flex gap-2" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 59}}
              , _react2.default.createElement('button', { onClick: () => setConfig({...config, themeType: 'general'}), className: `flex-1 p-4 rounded-2xl font-black text-[10px] uppercase transition-all ${config.themeType === 'general' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white/5 text-white/30 border border-white/10'}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 60}}, "카테고리 1 (일반매장)"  )
              , _react2.default.createElement('button', { onClick: () => setConfig({...config, themeType: 'medical'}), className: `flex-1 p-4 rounded-2xl font-black text-[10px] uppercase transition-all ${config.themeType === 'medical' ? 'bg-emerald-600 text-white shadow-lg' : 'bg-white/5 text-white/30 border border-white/10'}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 61}}, "카테고리 2 (병원/의원)"  )
            )
          )
          , _react2.default.createElement('div', { className: "space-y-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 64}}
            , _react2.default.createElement('div', { className: "flex justify-between items-center border-b pb-2"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 65}}
              , _react2.default.createElement('h4', { className: "text-[11px] font-black text-slate-800 uppercase flex items-center gap-1.5"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 66}}, _react2.default.createElement(_Icon2.default, { name: "edit", size: 12, __self: this, __source: {fileName: _jsxFileName, lineNumber: 66}}), " Content Customization"  )
              , _react2.default.createElement('span', { className: "text-[9px] font-bold text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded italic"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 67}}, "태그 지원: [#코드]내용[/#]"  )
            )
            , config.themeType === 'general' ? (
              _react2.default.createElement(_react2.default.Fragment, null
                , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 71}}
                  , _react2.default.createElement('label', { className: "text-[10px] font-black text-slate-400 ml-1 uppercase mb-1 block"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 72}}, "Main Title (일반 매장)"   )
                  , _react2.default.createElement('textarea', { className: "w-full p-4 bg-slate-50 border border-slate-100 rounded-xl font-bold text-xs h-24 resize-none"         , value: config.heroTitle, onChange: e => setConfig({...config, heroTitle: e.target.value}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 73}} )
                )
                , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 75}}
                  , _react2.default.createElement('label', { className: "text-[10px] font-black text-slate-400 ml-1 uppercase mb-1 block"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 76}}, "Sub Text (일반 매장)"   )
                  , _react2.default.createElement('textarea', { className: "w-full p-4 bg-slate-50 border border-slate-100 rounded-xl font-bold text-xs h-32 resize-none"         , value: config.heroSubText, onChange: e => setConfig({...config, heroSubText: e.target.value}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 77}} )
                )
                , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 79}}
                  , _react2.default.createElement('label', { className: "text-[10px] font-black text-indigo-600 ml-1 uppercase mb-1 block"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 80}}, "Legal Notice (감사 멘트)"   )
                  , _react2.default.createElement('textarea', { className: "w-full p-4 bg-indigo-50 border border-indigo-100 rounded-xl font-bold text-xs h-28 resize-none"         , value: config.generalThanks, onChange: e => setConfig({...config, generalThanks: e.target.value}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 81}} )
                )
              )
            ) : (
              _react2.default.createElement(_react2.default.Fragment, null
                , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 86}}
                  , _react2.default.createElement('label', { className: "text-[10px] font-black text-emerald-600 ml-1 uppercase mb-1 block"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 87}}, "Main Title (병원/의원)"  )
                  , _react2.default.createElement('textarea', { className: "w-full p-4 bg-emerald-50 border border-emerald-100 rounded-xl font-bold text-xs h-24 resize-none"         , value: config.heroTitleMedical, onChange: e => setConfig({...config, heroTitleMedical: e.target.value}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 88}} )
                )
                , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 90}}
                  , _react2.default.createElement('label', { className: "text-[10px] font-black text-emerald-600 ml-1 uppercase mb-1 block"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 91}}, "Sub Text (병원/의원)"  )
                  , _react2.default.createElement('textarea', { className: "w-full p-4 bg-emerald-50 border border-emerald-100 rounded-xl font-bold text-xs h-32 resize-none"         , value: config.heroSubTextMedical, onChange: e => setConfig({...config, heroSubTextMedical: e.target.value}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 92}} )
                )
                , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 94}}
                  , _react2.default.createElement('label', { className: "text-[10px] font-black text-emerald-700 ml-1 uppercase mb-1 block"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 95}}, "Legal Notice (감사 멘트)"   )
                  , _react2.default.createElement('textarea', { className: "w-full p-4 bg-emerald-100/50 border border-emerald-200 rounded-xl font-bold text-xs h-28 resize-none"         , value: config.medicalThanks, onChange: e => setConfig({...config, medicalThanks: e.target.value}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 96}} )
                )
              )
            )
          )

          , _react2.default.createElement('div', { className: "grid grid-cols-2 gap-4"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 102}}
            , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 103}}, _react2.default.createElement('label', { className: "text-[10px] font-black text-slate-400 ml-1 uppercase mb-2 block"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 103}}, "Merchant Name" ), _react2.default.createElement('input', { className: "w-full p-4 bg-slate-50 border border-slate-100 rounded-xl font-bold text-xs"       , value: config.merchantName, onChange: e => setConfig({...config, merchantName: e.target.value}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 103}} ))
            , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 104}}, _react2.default.createElement('label', { className: "text-[10px] font-black text-slate-400 ml-1 uppercase mb-2 block"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 104}}, "영업자명"), _react2.default.createElement('input', { className: `w-full p-4 rounded-xl font-bold text-xs border ${isMarketerLocked ? 'bg-slate-100 text-slate-400 cursor-not-allowed border-slate-200' : 'bg-white border-slate-100'}`, value: config.marketerName, onChange: e => !isMarketerLocked && setConfig({...config, marketerName: e.target.value}), disabled: isMarketerLocked, placeholder: "영업자 성함" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 104}} ))
          )
          , _react2.default.createElement('button', { onClick: handleSaveConfig, className: `w-full ${theme.bg} text-white py-4 rounded-2xl font-black text-xs uppercase shadow-xl flex items-center justify-center gap-2 hover:opacity-90 transition-all`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 106}}, _react2.default.createElement(_Icon2.default, { name: "save", size: 16, __self: this, __source: {fileName: _jsxFileName, lineNumber: 106}}), " Save All Category Settings"    )
        )
      )

      , _react2.default.createElement('div', { className: "bg-white p-8 rounded-3xl shadow-sm border border-slate-100 h-fit space-y-8"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 110}}
        , _react2.default.createElement('div', { className: "h-fit", __self: this, __source: {fileName: _jsxFileName, lineNumber: 111}}
          , _react2.default.createElement('h3', { className: "font-black mb-6 italic text-rose-600 uppercase tracking-tighter"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 112}}, "Pricing & Security"  )
          , _react2.default.createElement('div', { className: "space-y-6", __self: this, __source: {fileName: _jsxFileName, lineNumber: 113}}
            , _react2.default.createElement('div', { className: "grid grid-cols-2 gap-4"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 114}}
              , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 115}}
                , _react2.default.createElement('label', { className: "text-[10px] font-black text-indigo-600 ml-1 uppercase mb-2 block italic"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 116}}, "Std Price (판매가)"  )
                , _react2.default.createElement('input', { 
                  type: "number", 
                  className: `w-full p-4 rounded-xl font-black text-xs border ${adminType === 'master' ? 'bg-indigo-50 border-indigo-100' : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'}`, 
                  value: config.stdPrice, 
                  onChange: e => adminType === 'master' && setConfig({...config, stdPrice: Number(e.target.value)}), 
                  disabled: adminType !== 'master', __self: this, __source: {fileName: _jsxFileName, lineNumber: 117}} 
                )
              )
              , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 125}}
                , _react2.default.createElement('label', { className: "text-[10px] font-black text-indigo-600 ml-1 uppercase mb-2 block italic"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 126}}, "Std Reward (고객 리워드)"   )
                , _react2.default.createElement('input', { 
                  type: "number", 
                  className: `w-full p-4 rounded-xl font-black text-xs border ${adminType === 'master' ? 'bg-indigo-50 border-indigo-100' : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'}`, 
                  value: config.stdReward, 
                  onChange: e => adminType === 'master' && setConfig({...config, stdReward: Number(e.target.value)}), 
                  disabled: adminType !== 'master', __self: this, __source: {fileName: _jsxFileName, lineNumber: 127}} 
                )
              )
            )
            , adminType === 'master' && (
              _react2.default.createElement('div', { className: "p-4 bg-indigo-50 rounded-2xl border border-indigo-100"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 137}}
                , _react2.default.createElement('p', { className: "text-[10px] font-black text-indigo-600 uppercase mb-2"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 138}}, "Master Only Info"  )
                , _react2.default.createElement('p', { className: "text-[11px] font-bold text-slate-600"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 139}}, "위 가격 정책은 모든 매장의 기본값으로 적용됩니다."      )
              )
            )
            , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 142}}
              , _react2.default.createElement('label', { className: "text-[10px] font-black text-slate-400 ml-1 uppercase mb-2 block"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 143}}, "Change Password" )
              , _react2.default.createElement('div', { className: "flex gap-2" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 144}}
                , _react2.default.createElement('input', { id: "newAdminPw", type: "password", placeholder: "새 비밀번호 입력"  , className: "flex-1 p-4 bg-slate-50 border border-slate-100 rounded-xl font-bold text-xs"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 145}} )
                , _react2.default.createElement('button', { onClick: () => handleUpdatePassword(document.getElementById('newAdminPw').value), className: "bg-slate-900 text-white px-6 py-4 rounded-xl font-black text-[10px] uppercase shadow-md"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 146}}, "Update")
              )
            )
          )
        )

        , adminType === 'master' && (
          _react2.default.createElement('div', { className: "pt-8 border-t border-slate-100"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 153}}
            , _react2.default.createElement('h3', { className: "font-black mb-6 italic text-emerald-600 uppercase tracking-tighter"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 154}}, "Merchant Management (Master Only)"   )
            , _react2.default.createElement('div', { className: "space-y-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 155}}
              , allMerchants.map(m => (
                _react2.default.createElement('div', { key: m.id, className: "p-4 bg-slate-50 border border-slate-100 rounded-3xl flex justify-between items-center group hover:bg-white hover:shadow-xl transition-all"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 157}}
                  , _react2.default.createElement('div', { className: "flex items-center gap-4"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 158}}
                    , _react2.default.createElement('div', { className: "w-10 h-10 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 font-black italic"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 159}}, m.id.substring(0,2).toUpperCase())
                    , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 160}}
                      , _react2.default.createElement('p', { className: "text-[12px] font-black" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 161}}, m.id)
                      , _react2.default.createElement('p', { className: "text-[10px] font-bold text-slate-400"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 162}}, m.merchantName || 'Unnamed')
                    )
                  )
                  , _react2.default.createElement('div', { className: "flex gap-2" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 165}}
                    , _react2.default.createElement('button', { onClick: () => handleMasterPasswordReset(m.id), className: "p-2 bg-white text-slate-400 rounded-xl hover:text-indigo-600 shadow-sm transition-all"      , title: "비밀번호 초기화" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 166}}, _react2.default.createElement(_Icon2.default, { name: "refresh", size: 14, __self: this, __source: {fileName: _jsxFileName, lineNumber: 166}}))
                    , _react2.default.createElement('button', { onClick: () => handleMasterMerchantDelete(m.id), className: "p-2 bg-white text-slate-400 rounded-xl hover:text-rose-600 shadow-sm transition-all"      , title: "매장 삭제" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 167}}, _react2.default.createElement(_Icon2.default, { name: "trash", size: 14, __self: this, __source: {fileName: _jsxFileName, lineNumber: 167}}))
                  )
                )
              ))
            )
          )
        )
      )
    )
  );
};

exports. default = AdminSettings;
