"use strict";const _jsxFileName = "src\\features\\admin\\AdminLogin.jsx";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _react = require('react'); var _react2 = _interopRequireDefault(_react);
var _firebase = require('../../lib/firebase');
var _utils = require('../../utils');
var _Icon = require('../../components/Icon'); var _Icon2 = _interopRequireDefault(_Icon);

const AdminLogin = ({ config, onLogin, onClose }) => {
  const [loginId, setLoginId] = _react.useState.call(void 0, "");
  const [pw, setPw] = _react.useState.call(void 0, "");
  const [isLoggingIn, setIsLoggingIn] = _react.useState.call(void 0, false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoggingIn(true);
    try {
      if (loginId === 'locallink') {
        const masterSnap = await _firebase.getDoc.call(void 0, _firebase.doc.call(void 0, _firebase.db, 'artifacts', _firebase.APP_ID, 'public', 'data', 'merchants', 'master_admin'));
        const masterPass = masterSnap.exists() ? masterSnap.data().password : "1234";
        if (pw === masterPass) onLogin('master');
        else _utils.showAlert.call(void 0, "비밀번호가 틀렸습니다.");
      } else if (loginId === config.merchantId) {
        const snap = await _firebase.getDoc.call(void 0, _firebase.doc.call(void 0, _firebase.db, 'artifacts', _firebase.APP_ID, 'public', 'data', 'merchants', loginId));
        const storedPass = snap.exists() ? snap.data().password : "1234";
        if (pw === storedPass) onLogin('merchant');
        else _utils.showAlert.call(void 0, "비밀번호가 틀렸습니다.");
      } else {
        _utils.showAlert.call(void 0, "ID가 일치하지 않습니다.");
      }
    } catch (err) {
      console.error(err);
      _utils.showAlert.call(void 0, "로그인 처리 중 오류 발생");
    }
    setIsLoggingIn(false);
  };

  return (
    _react2.default.createElement('div', { className: "min-h-screen flex items-center justify-center bg-slate-50 w-full px-4"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 36}}
      , _react2.default.createElement('div', { className: "bg-white p-10 rounded-[3rem] shadow-2xl w-full max-w-md border border-slate-100"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 37}}
        , _react2.default.createElement('div', { className: "text-center mb-10" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 38}}
          , _react2.default.createElement('div', { className: "inline-block p-4 bg-indigo-50 rounded-3xl text-indigo-600 mb-4 animate-bounce"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 39}}
            , _react2.default.createElement(_Icon2.default, { name: "lock", size: 32, __self: this, __source: {fileName: _jsxFileName, lineNumber: 40}} )
          )
          , _react2.default.createElement('h2', { className: "text-3xl font-black italic underline decoration-indigo-500 decoration-8"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 42}}, "Admin Login" )
        )
        , _react2.default.createElement('form', { onSubmit: handleLogin, className: "space-y-6", __self: this, __source: {fileName: _jsxFileName, lineNumber: 44}}
          , _react2.default.createElement('input', { 
            type: "text", 
            placeholder: "Administrator ID" , 
            className: "w-full p-5 bg-slate-50 border-2 border-transparent focus:border-indigo-500 rounded-2xl font-black outline-none transition-all"         , 
            value: loginId, 
            onChange: e => setLoginId(e.target.value), __self: this, __source: {fileName: _jsxFileName, lineNumber: 45}} 
          )
          , _react2.default.createElement('input', { 
            type: "password", 
            placeholder: "Password", 
            className: "w-full p-5 bg-slate-50 border-2 border-transparent focus:border-indigo-500 rounded-2xl font-black outline-none transition-all"         , 
            value: pw, 
            onChange: e => setPw(e.target.value), __self: this, __source: {fileName: _jsxFileName, lineNumber: 52}} 
          )
          , _react2.default.createElement('button', { 
            type: "submit", 
            disabled: isLoggingIn,
            className: "w-full bg-slate-900 text-white p-5 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-black transition-all disabled:opacity-50"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 59}}

            , isLoggingIn ? 'Verifying...' : 'Access Dashboard'
          )
        )
        , _react2.default.createElement('button', { onClick: onClose, className: "w-full mt-6 text-[10px] font-black text-slate-300 uppercase tracking-widest hover:text-indigo-500"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 67}}, "Back to Survey"  )
      )
    )
  );
};

exports. default = AdminLogin;
