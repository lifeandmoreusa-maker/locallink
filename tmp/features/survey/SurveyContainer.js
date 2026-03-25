"use strict";const _jsxFileName = "src\\features\\survey\\SurveyContainer.jsx";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _react = require('react'); var _react2 = _interopRequireDefault(_react);
var _Landing = require('./Landing'); var _Landing2 = _interopRequireDefault(_Landing);
var _SeminarDetails = require('./SeminarDetails'); var _SeminarDetails2 = _interopRequireDefault(_SeminarDetails);
var _UserInfoForm = require('./UserInfoForm'); var _UserInfoForm2 = _interopRequireDefault(_UserInfoForm);
var _SuccessView = require('./SuccessView'); var _SuccessView2 = _interopRequireDefault(_SuccessView);

const SurveyContainer = ({ config, theme }) => {
  const [step, setStep] = _react.useState.call(void 0, 0);
  const [tier, setTier] = _react.useState.call(void 0, null);
  const [formData, setFormData] = _react.useState.call(void 0, { 
    name: "", birth: "", phone: "", region: "", category: "", 
    interest: "", threat: "", interestTopic: "", extraDetail: "",
    selectedFinancialTopics: [], 
    userSituation: "" 
  });
  const [agreed, setAgreed] = _react.useState.call(void 0, { collect: false, thirdParty: false, contract: false });

  const nextStep = (s) => setStep(s);

  return (
    _react2.default.createElement('div', { className: "w-full max-w-md bg-white min-h-screen flex flex-col relative shadow-2xl"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 21}}
      , _react2.default.createElement('div', { className: "flex-1 pb-10" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 22}}
        , step === 0 && (
          _react2.default.createElement(_Landing2.default, { 
            config: config, 
            theme: theme, 
            onNext: (t) => { setTier(t); setStep(1); }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 24}} 
          )
        )
        , step === 1 && (
          _react2.default.createElement(_SeminarDetails2.default, { 
            config: config, 
            theme: theme, 
            onBack: () => setStep(0),
            onNext: () => {
              setFormData({ ...formData, category: "인카금융 서포터즈 세미나", interest: "금융 보상 체계" });
              setStep(9);
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 31}}
          )
        )
        , step === 9 && (
          _react2.default.createElement(_UserInfoForm2.default, { 
            config: config, 
            theme: theme, 
            formData: formData,
            setFormData: setFormData,
            agreed: agreed,
            setAgreed: setAgreed,
            onBack: () => setStep(1),
            onSuccess: () => setStep(10), __self: this, __source: {fileName: _jsxFileName, lineNumber: 42}}
          )
        )
        , step === 10 && (
          _react2.default.createElement(_SuccessView2.default, { 
            config: config, 
            theme: theme, __self: this, __source: {fileName: _jsxFileName, lineNumber: 54}} 
          )
        )
      )

      /* Footer */
      , _react2.default.createElement('div', { className: "mt-auto", __self: this, __source: {fileName: _jsxFileName, lineNumber: 62}}
        , _react2.default.createElement('div', { className: "bg-slate-900 w-full py-10 px-8 text-center shadow-inner"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 63}}
          , _react2.default.createElement('p', { className: "text-[12px] font-black text-white uppercase tracking-[0.15em] mb-2 leading-none"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 64}}, "Locallink AD-Cash Platform"

          )
          , _react2.default.createElement('p', { className: "text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 67}}, "© 2026 Locallink Corp. All rights reserved."

          )
        )
      )
    )
  );
};

exports. default = SurveyContainer;
