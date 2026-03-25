"use strict";const _jsxFileName = "src\\features\\survey\\SeminarDetails.jsx";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _react = require('react'); var _react2 = _interopRequireDefault(_react);
var _Icon = require('../../components/Icon'); var _Icon2 = _interopRequireDefault(_Icon);

const SeminarDetails = ({ config, theme, onBack, onNext }) => {
  return (
    _react2.default.createElement('div', { className: "animate-fade-in flex flex-col min-h-screen"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 6}}
      , _react2.default.createElement('div', { className: "p-6 flex items-center justify-between border-b border-slate-50 sticky top-0 bg-white z-10"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 7}}
        , _react2.default.createElement('button', { onClick: onBack, className: "text-slate-400 flex items-center gap-1 font-bold text-xs hover:text-slate-600 transition-colors"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 8}}
          , _react2.default.createElement(_Icon2.default, { name: "arrow-left", size: 16, __self: this, __source: {fileName: _jsxFileName, lineNumber: 9}}), " 이전으로"
        )
        , _react2.default.createElement('h2', { className: "text-[14px] font-black text-slate-900 tracking-tight"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 11}}, "인카금융 서포터즈 세미나"  )
        , _react2.default.createElement('div', { className: "w-10", __self: this, __source: {fileName: _jsxFileName, lineNumber: 12}})
      )

      , _react2.default.createElement('div', { className: "flex-1 overflow-y-auto p-8 space-y-10 pb-32"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 15}}
        , _react2.default.createElement('section', { className: "space-y-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 16}}
          , _react2.default.createElement('div', { className: "flex items-center gap-2"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 17}}
            , _react2.default.createElement('div', { className: "w-1.5 h-6 bg-indigo-600 rounded-full"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 18}})
            , _react2.default.createElement('h3', { className: "text-xl font-black text-slate-900"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 19}}, "보험 N잡러의 새로운 기준"   )
          )
          , _react2.default.createElement('div', { className: "bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100 shadow-sm"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 21}}
            , _react2.default.createElement('p', { className: "text-[14px] font-bold text-slate-700 leading-relaxed break-keep"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 22}}
              , _react2.default.createElement('span', { className: "text-rose-600 font-black text-[15px]"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 23}}, "N잡 시대, 보험N잡러 부업 선택은 필수시대!"     ), _react2.default.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 23}} ), _react2.default.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 23}} ), "메리츠화재 - \"메리츠 파트너스\" "
                  , _react2.default.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 24}} ), "롯데손해보험 - 'Wonder'"
                , _react2.default.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 25}} ), "삼성화재보험 - 'N잡크루' "
                 , _react2.default.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 26}} ), _react2.default.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 26}} )
              , _react2.default.createElement('span', { className: "text-slate-800", __self: this, __source: {fileName: _jsxFileName, lineNumber: 27}}, "제대로 알고 선택해야 합니다!"   ), _react2.default.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 27}} ), _react2.default.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 27}} ), "'N잡러 선택'의 기준을 알려드립니다."

            )
          )
        )

        , _react2.default.createElement('section', { className: "grid grid-cols-1 gap-8"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 33}}
          , _react2.default.createElement('div', { className: "space-y-3", __self: this, __source: {fileName: _jsxFileName, lineNumber: 34}}
            , _react2.default.createElement('h4', { className: "text-[13px] font-black text-indigo-600 uppercase italic tracking-wider"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 35}}, "01. 인카금융" )
            , _react2.default.createElement('div', { className: "p-5 bg-white border border-slate-100 rounded-2xl shadow-sm"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 36}}
              , _react2.default.createElement('p', { className: "text-[13px] font-bold text-slate-600 leading-relaxed break-keep"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 37}}, "코스닥 상장 기업이자 국내 최대 규모의 독립보험대리점(GA)으로, 투명하고 전문적인 금융 인프라를 제공하는 금융 혁신 리더입니다."

              )
            )
          )
          , _react2.default.createElement('div', { className: "space-y-3", __self: this, __source: {fileName: _jsxFileName, lineNumber: 42}}
            , _react2.default.createElement('h4', { className: "text-[13px] font-black text-emerald-600 uppercase italic tracking-wider"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 43}}, "02. 인카 서포터즈란?"  )
            , _react2.default.createElement('div', { className: "p-5 bg-white border border-slate-100 rounded-2xl shadow-sm"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 44}}
              , _react2.default.createElement('p', { className: "text-[13px] font-bold text-slate-600 leading-relaxed break-keep"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 45}}, "현명한 금융 선택을 위한 정보 전달자 입니다."
                      , _react2.default.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 46}} ), _react2.default.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 46}} ), "현명한 선택을 위해 검증된 금융전문가와 함께 금융지식을 배워 나가며, 금융지식으로 주변에 선한 영향력을 펼칩니다."

              )
            )
          )

          , _react2.default.createElement('div', { className: "space-y-3 pt-2" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 52}}
            , _react2.default.createElement('h4', { className: "text-[13px] font-black text-indigo-600 uppercase italic tracking-wider"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 53}}, "03. 인카 서포터즈 대표님 인터뷰"    )
            , _react2.default.createElement('div', { className: "rounded-2xl overflow-hidden shadow-xl border border-slate-100 aspect-video"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 54}}
              , _react2.default.createElement('iframe', { 
                className: "w-full h-full" ,
                src: "https://www.youtube.com/embed/jdfu7NRKtbY?si=sZRiA8wgi5ND_nLp", 
                title: "보험 N잡러 시스템 소개 영상"    ,
                frameBorder: "0", 
                allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"      , 
                allowFullScreen: true, __self: this, __source: {fileName: _jsxFileName, lineNumber: 55}}
)
            )
          )

          , _react2.default.createElement('div', { className: "space-y-3", __self: this, __source: {fileName: _jsxFileName, lineNumber: 66}}
            , _react2.default.createElement('h4', { className: "text-[13px] font-black text-emerald-600 uppercase italic tracking-wider"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 67}}, "04. 인카 서포터즈 홈페이지"   )
            , _react2.default.createElement('a', { 
              href: "https://locallink-nyui6ieyu-jaeyeong-muns-projects.vercel.app/", 
              target: "_blank", 
              className: "block p-6 bg-slate-900 rounded-3xl shadow-xl border border-slate-800 click-pulse hover:bg-black transition-all group"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 68}}

              , _react2.default.createElement('div', { className: "flex items-center justify-between"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 73}}
                , _react2.default.createElement('div', { className: "flex items-center gap-4"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 74}}
                  , _react2.default.createElement('div', { className: "w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 75}}
                    , _react2.default.createElement(_Icon2.default, { name: "home", size: 24, __self: this, __source: {fileName: _jsxFileName, lineNumber: 76}} )
                  )
                  , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 78}}
                    , _react2.default.createElement('p', { className: "text-white font-black text-lg"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 79}}, "서포터즈 홈페이지" )
                    , _react2.default.createElement('p', { className: "text-slate-400 text-[11px] font-bold"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 80}}, "지금 바로 시스템을 확인해보세요"   )
                  )
                )
                , _react2.default.createElement(_Icon2.default, { name: "external-link", size: 20, className: "text-slate-500 group-hover:text-white" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 83}} )
              )
            )
          )
        )

        , _react2.default.createElement('section', { className: "space-y-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 89}}
          , _react2.default.createElement('div', { className: "bg-slate-900 p-8 rounded-[2.5rem] text-white space-y-6 shadow-xl"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 90}}
            , _react2.default.createElement('div', { className: "flex items-start gap-4"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 91}}
              , _react2.default.createElement(_Icon2.default, { name: "calendar", size: 24, className: "text-indigo-400 mt-1" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 92}} )
              , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 93}}
                , _react2.default.createElement('p', { className: "text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 94}}, "Schedule")
                , _react2.default.createElement('p', { className: "text-[15px] font-bold" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 95}}, "2026년 3월 중순 (개별 안내)"    )
              )
            )
            , _react2.default.createElement('div', { className: "flex items-start gap-4"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 98}}
              , _react2.default.createElement(_Icon2.default, { name: "clock", size: 24, className: "text-indigo-400 mt-1" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 99}} )
              , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 100}}
                , _react2.default.createElement('p', { className: "text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 101}}, "Time")
                , _react2.default.createElement('p', { className: "text-[15px] font-bold" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 102}}, "오후 2:00 - 3:00 (약 50분)"     )
              )
            )
            , _react2.default.createElement('div', { className: "flex items-start gap-4"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 105}}
              , _react2.default.createElement(_Icon2.default, { name: "map-pin", size: 24, className: "text-indigo-400 mt-1" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 106}} )
              , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 107}}
                , _react2.default.createElement('p', { className: "text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 108}}, "Location")
                , _react2.default.createElement('p', { className: "text-[15px] font-bold" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 109}}, "서울 및 주요 수도권 거점 (확정 후 문자 발송)"        )
              )
            )
          )
        )

        , _react2.default.createElement('section', { className: "space-y-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 115}}
          , _react2.default.createElement('h3', { className: "text-lg font-black text-slate-900"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 116}}, "무엇을 배우나요?" )
          , _react2.default.createElement('ul', { className: "space-y-3", __self: this, __source: {fileName: _jsxFileName, lineNumber: 117}}
            , [
              "금융 시대변화 및 보험 수수료 투명한 공개",
              "인공지능(AI) 기반 맞춤형 자산 방어 전략",
              "직장인을 위한 리스크 없는 부업 수익화 사례",
              "보험 N잡러를 위한 실전 마케팅 및 SYSTEM 소개"
            ].map((text, idx) => (
              _react2.default.createElement('li', { key: idx, className: "flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 124}}
                , _react2.default.createElement('div', { className: "w-6 h-6 bg-white rounded-lg flex items-center justify-center text-indigo-600 font-black text-xs shadow-sm border border-slate-100"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 125}}, idx+1)
                , _react2.default.createElement('span', { className: "text-[13px] font-bold text-slate-700"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 126}}, text)
              )
            ))
          )
        )
      )

      , _react2.default.createElement('div', { className: "p-6 bg-white border-t border-slate-50 fixed bottom-0 left-0 right-0 max-w-md mx-auto z-20"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 133}}
        , _react2.default.createElement('button', { 
          onClick: onNext, 
          className: `w-full ${theme.bg} text-white py-5 rounded-2xl font-black text-lg shadow-xl uppercase tracking-widest active:scale-95 transition-all`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 134}}
, "참여 및 4만원 정산받기 >"

        )
      )
    )
  );
};

exports. default = SeminarDetails;
