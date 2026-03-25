"use strict";const _jsxFileName = "src\\features\\survey\\SuccessView.jsx";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _react = require('react'); var _react2 = _interopRequireDefault(_react);
var _Icon = require('../../components/Icon'); var _Icon2 = _interopRequireDefault(_Icon);

const SuccessView = ({ config, theme }) => {
  return (
    _react2.default.createElement('div', { className: "flex-1 flex flex-col items-center justify-center p-8 text-center animate-fade-in overflow-y-auto"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 6}}
      , _react2.default.createElement('div', { className: `w-24 h-24 ${theme.light} ${theme.text} rounded-full flex items-center justify-center mb-10 shadow-inner`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7}}
        , _react2.default.createElement(_Icon2.default, { name: "clipboard-check", size: 48, __self: this, __source: {fileName: _jsxFileName, lineNumber: 8}} )
      )
      , _react2.default.createElement('h2', { className: "text-3xl font-black mb-6 italic uppercase tracking-tighter underline decoration-indigo-500 decoration-8 break-keep text-center leading-tight"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 10}}, "신청이 완료 되었습니다."

      )
      , _react2.default.createElement('div', { className: "text-slate-600 font-bold mb-6 break-keep italic leading-relaxed text-center whitespace-pre-wrap"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 13}}
        , _react2.default.createElement('p', { className: "mb-2", __self: this, __source: {fileName: _jsxFileName, lineNumber: 14}}, "• 일정 안내로 다시 연락 드리겠습니다.."     )
      )

      , _react2.default.createElement('a', { href: "https://pf.kakao.com/_mxhAgn/chat", target: "_blank", rel: "noopener noreferrer" , className: "w-full mb-8 animate-blink block relative"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 17}}
        , _react2.default.createElement('div', { className: "p-5 bg-yellow-400 rounded-2xl shadow-lg border-2 border-yellow-500 flex items-center justify-center gap-3 relative overflow-hidden"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 18}}
          , _react2.default.createElement(_Icon2.default, { name: "message", size: 20, className: "text-yellow-900", __self: this, __source: {fileName: _jsxFileName, lineNumber: 19}} )
          , _react2.default.createElement('p', { className: "text-[14px] font-black text-yellow-950 leading-tight whitespace-pre-wrap text-center"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 20}}, "철회 및 궁금하신 사항은"
               , "\n"
            , _react2.default.createElement('span', { className: "text-rose-600 underline decoration-2 font-black"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 22}}, "카카오채널 '로컬링크'" ), "로 문의 주세요"
          )
          , _react2.default.createElement('span', { className: "absolute bottom-1 right-3 text-[10px] font-black text-yellow-950/40 italic uppercase tracking-tighter"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 24}}, "click")
        )
      )

      , _react2.default.createElement('div', { className: "w-full mb-8 text-center"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 28}}
        , _react2.default.createElement('button', { className: "w-full bg-slate-900 text-white p-5 rounded-2xl font-black uppercase shadow-xl mb-4 active:scale-[0.98] transition-all text-[11px] leading-relaxed"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 29}}, "\"뺏기면 정보, 팔면 자산입니다.\""
             , _react2.default.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 30}}), _react2.default.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 30}}), "\"정당한 '가격표'가 붙어야 합니다.\""

        )

        , _react2.default.createElement('div', { className: "p-4 bg-rose-50 border-2 border-dotted border-rose-500 rounded-2xl flex items-center gap-3 animate-fade-in w-full"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 34}}
          , _react2.default.createElement(_Icon2.default, { name: "shield", size: 20, className: "text-rose-600 flex-shrink-0" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 35}} )
          , _react2.default.createElement('div', { className: "text-[11px] font-black text-rose-700 break-keep leading-relaxed text-left"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 36}}, "-금융 전문가(보험, 재무, 경영, 세무)는 "
                 , _react2.default.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 37}}), "   확인 절차에 참여하실수 없습니다!"
                , _react2.default.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 38}}), "- 신청 철회를 요청해주세요!"

          )
        )
      )
    )
  );
};

exports. default = SuccessView;
