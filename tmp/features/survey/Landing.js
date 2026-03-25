"use strict";const _jsxFileName = "src\\features\\survey\\Landing.jsx";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _react = require('react'); var _react2 = _interopRequireDefault(_react);
var _Icon = require('../../components/Icon'); var _Icon2 = _interopRequireDefault(_Icon);
var _FormattedText = require('../../components/FormattedText'); var _FormattedText2 = _interopRequireDefault(_FormattedText);

const Landing = ({ config, theme, onNext }) => {
  const displayTitle = config.themeType === 'medical' ? config.heroTitleMedical : config.heroTitle;
  const displaySubText = config.themeType === 'medical' ? config.heroSubTextMedical : config.heroSubText;
  const displayThanks = config.themeType === 'medical' ? config.medicalThanks : config.generalThanks;

  return (
    _react2.default.createElement('div', { className: "animate-fade-in flex flex-col min-h-screen"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 11}}
      , _react2.default.createElement('div', { className: "px-6 pt-10 pb-6 flex flex-col items-center bg-white text-center border-b border-slate-50"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 12}}
        , _react2.default.createElement('div', { className: "mt-4 flex flex-col items-center animate-fade-in"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 13}}
          , _react2.default.createElement('div', { className: "flex flex-col items-center gap-2"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 14}}
            , _react2.default.createElement('div', { className: "premium-verify-badge flex items-center gap-2.5 px-6 py-2.5 rounded-2xl"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 15}}
              , _react2.default.createElement(_Icon2.default, { name: "shield", size: 18, className: "text-indigo-600", __self: this, __source: {fileName: _jsxFileName, lineNumber: 16}} )
              , _react2.default.createElement('span', { className: "text-3xl font-black italic premium-shine-text tracking-tighter leading-none"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 17}}
                , config.merchantId
              )
              , _react2.default.createElement('div', { className: "verified-dot", __self: this, __source: {fileName: _jsxFileName, lineNumber: 20}})
            )
            , _react2.default.createElement('p', { className: "mt-2 text-[10px] font-black text-indigo-400 tracking-[0.25em] uppercase flex items-center gap-1.5 opacity-80"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 22}}, "Official Partner Verified"

            )
          )
        )
      )

      , _react2.default.createElement('div', { className: "px-8 py-10" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 29}}
        , _react2.default.createElement('div', { className: "text-left flex flex-col"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 30}}
          , _react2.default.createElement('h2', { className: "text-[1.75rem] font-black leading-[1.15] mb-6 break-keep text-slate-900 whitespace-pre-wrap"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 31}}
            , _react2.default.createElement(_FormattedText2.default, { text: displayTitle, isMedicalTheme: config.themeType === 'medical', __self: this, __source: {fileName: _jsxFileName, lineNumber: 32}} )
          )
          , _react2.default.createElement('p', { className: "text-[16px] font-bold text-slate-500 leading-relaxed break-keep mb-8 whitespace-pre-wrap"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 34}}
            , _react2.default.createElement(_FormattedText2.default, { text: displaySubText, isMedicalTheme: config.themeType === 'medical', __self: this, __source: {fileName: _jsxFileName, lineNumber: 35}} )
          )
        )
      )

      , _react2.default.createElement('div', { className: "px-6 mb-10" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 40}}
        , _react2.default.createElement('div', { className: "rounded-2xl overflow-hidden shadow-xl border border-slate-100 aspect-video bg-black"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 41}}
          , _react2.default.createElement('video', { 
            className: "w-full h-full object-cover"  ,
            src: "local.mp4",
            autoPlay: true,
            loop: true,
            muted: true,
            playsInline: true, __self: this, __source: {fileName: _jsxFileName, lineNumber: 42}}
, "해당 브라우저는 비디오 태그를 지원하지 않습니다."

          )
        )
      )

      , _react2.default.createElement('div', { className: "px-6 mb-10" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 55}}
        , _react2.default.createElement('div', { className: "flex justify-between items-center mb-4"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 56}}
          , _react2.default.createElement('h3', { className: "text-[13px] font-black italic text-slate-800"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 57}}, "활성화된 리워드 카테고리"  )
          , _react2.default.createElement('span', { className: "text-[10px] font-black text-indigo-600 uppercase"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 58}}, "1 ACTIVE" )
        )

        , _react2.default.createElement('div', { 
          onClick: () => onNext('standard'),
          className: "bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden cursor-pointer active:scale-[0.98] transition-all"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 61}}

          , _react2.default.createElement('div', { className: "absolute top-0 right-0 p-8 opacity-20 transform translate-x-4 -translate-y-4"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 65}}
            , _react2.default.createElement(_Icon2.default, { name: "target", size: 120, __self: this, __source: {fileName: _jsxFileName, lineNumber: 66}} )
          )
          , _react2.default.createElement('div', { className: "inline-block bg-indigo-600 text-[10px] font-black italic px-4 py-1.5 rounded-full mb-6 uppercase tracking-tighter"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 68}}, "NEW CAMPAIGN"

          )
          , _react2.default.createElement('div', { className: "absolute top-8 right-8"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 71}}
            , _react2.default.createElement(_Icon2.default, { name: "gift", size: 28, className: "text-emerald-400", __self: this, __source: {fileName: _jsxFileName, lineNumber: 72}} )
          )
          , _react2.default.createElement('h2', { className: "text-2xl font-black mb-4 break-keep"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 74}}, "인카금융 서포터즈 세미나"  )
          , _react2.default.createElement('div', { className: "flex flex-wrap gap-2 mb-10"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 75}}
            , _react2.default.createElement('span', { className: "bg-white/10 px-3 py-1 rounded-md text-[10px] font-bold"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 76}}, "#직장인 부업" )
            , _react2.default.createElement('span', { className: "bg-white/10 px-3 py-1 rounded-md text-[10px] font-bold"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 77}}, "#투명한 정보 공개"  )
            , _react2.default.createElement('span', { className: "bg-white/10 px-3 py-1 rounded-md text-[10px] font-bold"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 78}}, "#참여 즉시 지급"  )
          )
          , _react2.default.createElement('div', { className: "border-t border-white/10 pt-6 flex justify-between items-end"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 80}}
            , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 81}}
              , _react2.default.createElement('p', { className: "text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 italic"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 82}}, " 참여 보상금"  )
              , _react2.default.createElement('p', { className: "text-3xl font-black italic reward-underline leading-none"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 83}}, "₩"
                , config.stdReward.toLocaleString()
              )
            )
            , _react2.default.createElement('div', { className: "w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-lg"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 87}}
              , _react2.default.createElement(_Icon2.default, { name: "chevron-right", size: 24, __self: this, __source: {fileName: _jsxFileName, lineNumber: 88}} )
            )
          )
        )
      )

      , _react2.default.createElement('div', { className: "px-6 mb-12" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 94}}
        , _react2.default.createElement('h3', { className: "text-[13px] font-black italic text-slate-400 mb-4"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 95}}, "오픈 예정 카테고리 (IR Expansion)"    )
        , _react2.default.createElement('div', { className: "space-y-3", __self: this, __source: {fileName: _jsxFileName, lineNumber: 96}}
          , [
            { id: 'tv', title: '가전 체험 리워드' },
            { id: 'car', title: '모빌리티 시승 리워드' },
            { id: 'info', title: '실버케어 정보 리워드' }
          ].map(item => (
            _react2.default.createElement('div', { key: item.id, className: "bg-slate-50/50 border border-slate-100/50 rounded-3xl p-5 flex items-center justify-between opacity-50"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 102}}
              , _react2.default.createElement('div', { className: "flex items-center gap-4"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 103}}
                , _react2.default.createElement('div', { className: "w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-300 shadow-sm"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 104}}
                  , _react2.default.createElement(_Icon2.default, { name: item.id, size: 22, __self: this, __source: {fileName: _jsxFileName, lineNumber: 105}} )
                )
                , _react2.default.createElement('span', { className: "text-[13px] font-black text-slate-400"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 107}}, item.title)
              )
              , _react2.default.createElement('span', { className: "text-[9px] font-black text-slate-300 uppercase italic"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 109}}, "COMING SOON" )
            )
          ))
        )
      )

      , _react2.default.createElement('div', { className: "px-6 mb-10" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 115}}
        , _react2.default.createElement('div', { className: "relative pt-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 116}}
          , _react2.default.createElement('div', { className: "absolute -top-1 left-4 bg-indigo-600 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-sm z-10"             , __self: this, __source: {fileName: _jsxFileName, lineNumber: 117}}, "Legal Notice"

          )
          , _react2.default.createElement('div', { className: "bg-slate-50 border border-slate-100 rounded-3xl p-6 text-center"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 120}}
            , _react2.default.createElement('div', { className: "text-[11px] font-bold text-slate-500 leading-relaxed break-keep text-center whitespace-pre-wrap"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 121}}
              , _react2.default.createElement(_FormattedText2.default, { text: displayThanks, isMedicalTheme: config.themeType === 'medical', __self: this, __source: {fileName: _jsxFileName, lineNumber: 122}} )
            )
          )
        )
      )
    )
  );
};

exports. default = Landing;
