"use strict";const _jsxFileName = "src\\features\\admin\\AdminContainer.jsx";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }var _react = require('react'); var _react2 = _interopRequireDefault(_react);
var _firebase = require('../../lib/firebase');
var _AdminLogin = require('./AdminLogin'); var _AdminLogin2 = _interopRequireDefault(_AdminLogin);
var _AdminDashboard = require('./AdminDashboard'); var _AdminDashboard2 = _interopRequireDefault(_AdminDashboard);
var _AdminSettings = require('./AdminSettings'); var _AdminSettings2 = _interopRequireDefault(_AdminSettings);
var _utils = require('../../utils');

const AdminContainer = ({ config, setConfig, setView }) => {
  const [adminType, setAdminType] = _react.useState.call(void 0, null); 
  const [user, setUser] = _react.useState.call(void 0, null);
  const [leads, setLeads] = _react.useState.call(void 0, []);
  const [allMerchants, setAllMerchants] = _react.useState.call(void 0, []); 
  const [activeTab, setActiveTab] = _react.useState.call(void 0, "list");
  const [isLoading, setIsLoading] = _react.useState.call(void 0, true);

  _react.useEffect.call(void 0, () => {
    const unsub = _firebase.onAuthStateChanged.call(void 0, _firebase.auth, (u) => {
      setUser(u);
      setIsLoading(false);
    });
    return unsub;
  }, []);

  _react.useEffect.call(void 0, () => {
    if (adminType && user) {
      const qLeads = _firebase.collection.call(void 0, _firebase.db, 'artifacts', _firebase.APP_ID, 'public', 'data', 'leads');
      const unsubLeads = _firebase.onSnapshot.call(void 0, qLeads, (snapshot) => {
        let data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        if (adminType === 'merchant') data = data.filter(l => l.merchantId === config.merchantId);
        setLeads(data.sort((a, b) => (_optionalChain([b, 'access', _ => _.createdAt, 'optionalAccess', _2 => _2.seconds]) || 0) - (_optionalChain([a, 'access', _3 => _3.createdAt, 'optionalAccess', _4 => _4.seconds]) || 0)));
      });

      let unsubMerchants = () => {};
      if (adminType === 'master') {
        const qMerchants = _firebase.collection.call(void 0, _firebase.db, 'artifacts', _firebase.APP_ID, 'public', 'data', 'merchants');
        unsubMerchants = _firebase.onSnapshot.call(void 0, qMerchants, (snapshot) => {
          const data = snapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() }))
            .filter(m => m.id !== 'master_admin');
          setAllMerchants(data);
        });
      }
      return () => { unsubLeads(); unsubMerchants(); };
    }
  }, [adminType, user, config.merchantId]);

  if (isLoading) return _react2.default.createElement('div', { className: "p-10 text-center font-black"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 47}}, "Loading...");

  if (!adminType) {
    return (
      _react2.default.createElement(_AdminLogin2.default, { 
        config: config, 
        onLogin: (type) => setAdminType(type), 
        onClose: () => setView('survey'), __self: this, __source: {fileName: _jsxFileName, lineNumber: 51}}
      )
    );
  }

  return (
    _react2.default.createElement('div', { className: "w-full max-w-7xl bg-slate-50 min-h-screen p-6 flex flex-col items-center"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 60}}
      , _react2.default.createElement('header', { className: "flex justify-between items-center mb-6 w-full"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 61}}
        , _react2.default.createElement('div', { className: "flex flex-col" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 62}}
          , _react2.default.createElement('h1', { className: "text-2xl font-black italic underline decoration-indigo-500 decoration-[6px]"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 63}}, "Control Center" )
          , _react2.default.createElement('span', { className: "text-[10px] font-bold text-slate-400 uppercase tracking-widest"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 64}}
            , adminType === 'master' ? 'Master Admin' : `Merchant: ${config.merchantId}`
          )
        )
        , _react2.default.createElement('div', { className: "flex gap-2" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 68}}
          , _react2.default.createElement('button', { onClick: () => setActiveTab("list"), className: `px-4 py-2 rounded-full text-[10px] font-black ${activeTab === 'list' ? 'bg-slate-900 text-white' : 'bg-white text-slate-400'}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 69}}, "Leads (" , leads.length, ")")
          , _react2.default.createElement('button', { onClick: () => setActiveTab("settings"), className: `px-4 py-2 rounded-full text-[10px] font-black ${activeTab === 'settings' ? 'bg-slate-900 text-white' : 'bg-white text-slate-400'}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 70}}, "Settings")
          , _react2.default.createElement('button', { onClick: () => { setAdminType(null); setView('survey'); }, className: "px-4 py-2 bg-rose-50 text-rose-500 rounded-full text-[10px] font-black uppercase"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 71}}, "Logout")
        )
      )

      , activeTab === 'list' ? (
        _react2.default.createElement(_AdminDashboard2.default, { 
          leads: leads, 
          adminType: adminType, 
          config: config, __self: this, __source: {fileName: _jsxFileName, lineNumber: 76}} 
        )
      ) : (
        _react2.default.createElement(_AdminSettings2.default, { 
          config: config, 
          setConfig: setConfig, 
          adminType: adminType,
          allMerchants: allMerchants, __self: this, __source: {fileName: _jsxFileName, lineNumber: 82}}
        )
      )
    )
  );
};

exports. default = AdminContainer;
