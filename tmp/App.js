"use strict";const _jsxFileName = "src\\App.jsx";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _react = require('react'); var _react2 = _interopRequireDefault(_react);
var _firebase = require('./lib/firebase');
var _constants = require('./constants');
var _SurveyContainer = require('./features/survey/SurveyContainer'); var _SurveyContainer2 = _interopRequireDefault(_SurveyContainer);
var _AdminContainer = require('./features/admin/AdminContainer'); var _AdminContainer2 = _interopRequireDefault(_AdminContainer);
var _Icon = require('./components/Icon'); var _Icon2 = _interopRequireDefault(_Icon);

function App() {
  const [view, setView] = _react.useState.call(void 0, 'survey'); 
  const [config, setConfig] = _react.useState.call(void 0, {
    merchantId: "default", 
    merchantName: "로컬링크 파트너", 
    themeType: "general", 
    marketerName: "",
    marketerRecipient: "", 
    password: "1234",
    deliveryType: "owner",
    stdPrice: 120000, 
    prePrice: 200000, 
    stdReward: 40000, 
    preReward: 50000,
    stdOptions: _constants.LATEST_DEFAULTS.stdOptions,
    preOptions: "법인 대표, 개인사업자, 전문직, 자산가",
    stdQuestions: "월 고정비 지출|생활 단계별 자금(주택/교육/노후) 등|예상치 못한 상황에 대한 대비|세무 비용 및 건보료 가계 부담|사업 운전자금/시설자금|사업 구조 전환에 따른 자산 가치|미정산 재무계정의 리스크 및 정산 효율성|사내 유보 자본의 유동화 및 자본구조 최적화|기업 승계 및 세대 간 자산 이동 효율성",
    heroTitle: "광고를 보는 시대에서\n[#PRIMARY]광고비 를 받는[/#] 시대로.",
    heroTitleColor: "#0f172a",
    heroSubText: "대기업 광고 예산을 직접 정산 받으세요!\n소비자에게 광고비를 정당하게 환원! '플랫폼'",
    heroSubTextColor: "#64748b",
    heroTitleMedical: "광고를 보는 시대에서\n[#PRIMARY]광고비 를 받는[/#] 시대로.",
    heroTitleMedicalColor: "#0f172a",
    heroSubTextMedical: "대기업 광고 예산을 직접 정산 받으세요!\n소비자에게 광고비를 정당하게 환원! '플랫폼'",
    heroSubTextMedicalColor: "#64748b",
    medicalThanks: _constants.LATEST_DEFAULTS.commonLegalNotice,
    generalThanks: _constants.LATEST_DEFAULTS.commonLegalNotice,
    generalThanksColor: "#334155",
    thirdPartyRecipient: "로컬링크 제휴 분석 전문가",
    thirdPartyPurpose: "약 20분 내외 심층 인터뷰 진행 ",
    thirdPartyItems: "수집된 개인정보 및 응답 데이터 일체",
    contractIntro: _constants.LATEST_DEFAULTS.contractIntro,
  });
  const [isLoading, setIsLoading] = _react.useState.call(void 0, true);

  _react.useEffect.call(void 0, () => {
    const init = async () => {
      try {
        await _firebase.signInAnonymously.call(void 0, _firebase.auth);
        
        const params = new URLSearchParams(window.location.search);
        let mid = params.get('id');
        
        if (!mid && window.location.search.length > 1) {
          const search = decodeURIComponent(window.location.search.substring(1));
          if (search.startsWith('id=')) mid = search.substring(3);
          else mid = search;
        }
        
        if (mid) {
          mid = decodeURIComponent(mid);
          const snap = await _firebase.getDoc.call(void 0, _firebase.doc.call(void 0, _firebase.db, 'artifacts', _firebase.APP_ID, 'public', 'data', 'merchants', mid));
          if (snap.exists()) {
            const data = snap.data();
            const mergedConfig = { ...data, merchantId: mid };
            if (!data.stdOptions || data.stdOptions.includes("사회 초년생")) {
              mergedConfig.stdOptions = _constants.LATEST_DEFAULTS.stdOptions;
            }
            if (!data.contractIntro || data.contractIntro.includes("상업적으로 활용하는 대가")) {
              mergedConfig.contractIntro = _constants.LATEST_DEFAULTS.contractIntro;
            }
            setConfig(prev => ({ ...prev, ...mergedConfig }));
          } else {
            setConfig(prev => ({ ...prev, merchantId: mid }));
          }
        }
      } catch (e) {
        console.error("Initialization failed", e);
      } finally {
        setIsLoading(false);
      }
    };
    init();
  }, []);

  const theme = _constants.THEMES[config.themeType] || _constants.THEMES.general;

  if (isLoading) return (
    _react2.default.createElement('div', { className: "min-h-screen flex flex-col items-center justify-center bg-white space-y-8 px-8"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 86}}
      , _react2.default.createElement('div', { className: "relative", __self: this, __source: {fileName: _jsxFileName, lineNumber: 87}}
        , _react2.default.createElement(_Icon2.default, { name: "loader", size: 80, className: "text-indigo-600", __self: this, __source: {fileName: _jsxFileName, lineNumber: 88}} )
      )
      , _react2.default.createElement('div', { className: "text-center", __self: this, __source: {fileName: _jsxFileName, lineNumber: 90}}
        , _react2.default.createElement('p', { className: "text-indigo-600 font-black text-2xl tracking-tighter italic"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 91}}, "처리 중입니다..." )
      )
    )
  );

  return (
    _react2.default.createElement('div', { className: "min-h-screen flex flex-col items-center overflow-x-hidden relative"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 97}}
      , view === 'survey' ? (
        _react2.default.createElement(_react2.default.Fragment, null
          , _react2.default.createElement(_SurveyContainer2.default, { 
            config: config, 
            theme: theme, __self: this, __source: {fileName: _jsxFileName, lineNumber: 100}} 
          )
          , _react2.default.createElement('div', { className: "pb-8 pt-6 flex flex-col items-center bg-white px-6 text-center w-full max-w-md"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 104}}
            , _react2.default.createElement('div', { className: "flex justify-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 105}}
              , _react2.default.createElement('button', { onClick: () => setView('admin'), className: "text-[9px] font-black text-slate-300 uppercase tracking-[0.2em] flex items-center gap-1.5 hover:text-indigo-400 transition-colors"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 106}}
                , _react2.default.createElement(_Icon2.default, { name: "lock", size: 9, __self: this, __source: {fileName: _jsxFileName, lineNumber: 107}} ), " Administrator"
              )
            )
          )
        )
      ) : (
        _react2.default.createElement(_AdminContainer2.default, { 
          config: config, 
          setConfig: setConfig, 
          setView: setView, __self: this, __source: {fileName: _jsxFileName, lineNumber: 113}} 
        )
      )
    )
  );
}

exports. default = App;
