"use strict";const _jsxFileName = "src\\features\\admin\\LeadsTable.jsx";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }var _react = require('react'); var _react2 = _interopRequireDefault(_react);
var _Icon = require('../../components/Icon'); var _Icon2 = _interopRequireDefault(_Icon);
var _firebase = require('../../lib/firebase');
var _utils = require('../../utils');

const LeadsTable = ({ filteredLeads, adminType, config }) => {

  const handleStatusUpdate = async (leadId, field, value) => {
    try {
      await _firebase.updateDoc.call(void 0, _firebase.doc.call(void 0, _firebase.db, 'artifacts', _firebase.APP_ID, 'public', 'data', 'leads', leadId), { [field]: value });
    } catch (e) {
      console.error(e);
      _utils.showAlert.call(void 0, "상태 업데이트 실패");
    }
  };

  const handleDeleteLead = async (leadId) => {
    if (!confirm("이 고객 데이터를 영구적으로 삭제하시겠습니까? 삭제 후에는 복구가 불가능합니다.")) return;
    try {
      await _firebase.deleteDoc.call(void 0, _firebase.doc.call(void 0, _firebase.db, 'artifacts', _firebase.APP_ID, 'public', 'data', 'leads', leadId));
      _utils.showAlert.call(void 0, "데이터가 정상적으로 삭제되었습니다.");
    } catch (e) {
      console.error(e);
      _utils.showAlert.call(void 0, "삭제 실패");
    }
  };

  return (
    _react2.default.createElement('div', { className: "admin-table-container", __self: this, __source: {fileName: _jsxFileName, lineNumber: 29}}
      , _react2.default.createElement('table', { className: "w-full text-left text-[11px] font-bold"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 30}}
        , _react2.default.createElement('thead', { className: "bg-slate-900 text-white text-[9px] font-black uppercase italic"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 31}}
          , _react2.default.createElement('tr', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 32}}
            , _react2.default.createElement('th', { className: "p-4 w-12" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 33}}, "No.")
            , _react2.default.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 34}}, "접수일")
            , _react2.default.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 35}}, "고객/연락처/생년월일")
            , _react2.default.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 36}}, "등급/지역")
            , adminType === 'master' && _react2.default.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 37}}, "선택자산")
            , _react2.default.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 38}}, "매장 ID" )
            , _react2.default.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 39}}, "영업자")
            , _react2.default.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 40}}, "상담/허위")
            , _react2.default.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 41}}, "판매금액")
            , _react2.default.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 42}}, "고객대금")
            , _react2.default.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 43}}, "리워드 정산" )
            , _react2.default.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 44}}, "본사지급상태")
            , _react2.default.createElement('th', { className: "p-4 text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 45}}, "고객지급상태")
            , _react2.default.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 46}}, "매장용(할인)")
            , adminType === 'master' && _react2.default.createElement('th', { className: "p-4 text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 47}}, "관리")
          )
        )
        , _react2.default.createElement('tbody', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 50}}
          , filteredLeads.map((l, i) => { 
            const rewards = _utils.getCalculatedReward.call(void 0, l); 
            const dateOnly = _optionalChain([l, 'access', _ => _.createdAt, 'optionalAccess', _2 => _2.toDate, 'call', _3 => _3()]) ? new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(l.createdAt.toDate()) : "-"; 
            return (
              _react2.default.createElement('tr', { key: l.id, className: `border-b border-slate-50 ${l.isFake ? 'bg-rose-50 opacity-60' : ''}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 55}}
                , _react2.default.createElement('td', { className: "p-4 text-slate-400 italic"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 56}}, filteredLeads.length - i)
                , _react2.default.createElement('td', { className: "p-4 text-slate-500 font-medium"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 57}}, dateOnly)
                , _react2.default.createElement('td', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 58}}
                  , l.name, _react2.default.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 59}})
                  , _react2.default.createElement('span', { className: "text-slate-400 font-medium" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 60}}, l.phone), _react2.default.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 60}})
                  , _react2.default.createElement('span', { className: "text-slate-400 font-medium" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 61}}, l.birth)
                )
                , _react2.default.createElement('td', { className: "p-4 uppercase" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 63}}, l.tier, _react2.default.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 63}}), _react2.default.createElement('span', { className: "text-slate-400 font-medium" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 63}}, l.region))
                , adminType === 'master' && (
                  _react2.default.createElement('td', { className: "p-4 text-slate-500 font-medium break-keep"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 65}}
                    , _react2.default.createElement('span', { className: "text-[10px] text-indigo-400 font-bold block mb-0.5"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 66}}, "[", l.category, "]")
                    , l.interest
                  )
                )
                , _react2.default.createElement('td', { className: "p-4 font-black text-indigo-600 italic"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 70}}, l.merchantId)
                , _react2.default.createElement('td', { className: "p-4 text-emerald-600 font-black italic"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 71}}, l.marketerName)
                , _react2.default.createElement('td', { className: "p-4 space-y-1" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 72}}
                  , adminType === 'master' ? (
                    _react2.default.createElement(_react2.default.Fragment, null
                      , _react2.default.createElement('label', { className: "flex items-center gap-1 cursor-pointer"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 75}}, _react2.default.createElement('input', { type: "checkbox", checked: l.isConsulted, onChange: (e) => handleStatusUpdate(l.id, 'isConsulted', e.target.checked), __self: this, __source: {fileName: _jsxFileName, lineNumber: 75}} ), " 상담완료" )
                      , _react2.default.createElement('label', { className: "flex items-center gap-1 cursor-pointer text-rose-500"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 76}}, _react2.default.createElement('input', { type: "checkbox", checked: l.isFake, onChange: (e) => handleStatusUpdate(l.id, 'isFake', e.target.checked), __self: this, __source: {fileName: _jsxFileName, lineNumber: 76}} ), " 허위정보" )
                    )
                  ) : (
                    _react2.default.createElement(_react2.default.Fragment, null
                      , _react2.default.createElement('div', { className: "flex items-center gap-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 80}}, _react2.default.createElement(_Icon2.default, { name: l.isConsulted ? "check" : "loader", size: 12, className: l.isConsulted ? "text-indigo-600" : "text-slate-300", __self: this, __source: {fileName: _jsxFileName, lineNumber: 80}} ), " " , _react2.default.createElement('span', { className: l.isConsulted ? "text-indigo-600" : "text-slate-400", __self: this, __source: {fileName: _jsxFileName, lineNumber: 80}}, "상담", l.isConsulted ? '완료' : '대기'))
                      , l.isFake && _react2.default.createElement('div', { className: "flex items-center gap-1 text-rose-500"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 81}}, _react2.default.createElement(_Icon2.default, { name: "alert-circle", size: 12, __self: this, __source: {fileName: _jsxFileName, lineNumber: 81}} ), " 허위정보" )
                    )
                  )
                )
                , _react2.default.createElement('td', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 85}}
                  , adminType === 'master' ? (
                    _react2.default.createElement('div', { className: "flex items-center gap-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 87}}
                      , _react2.default.createElement('input', { 
                        type: "number", 
                        className: "w-24 p-1.5 border rounded-lg bg-slate-50 font-black text-indigo-600 outline-none focus:ring-2 focus:ring-indigo-500"         , 
                        defaultValue: l.sellingPrice, 
                        onBlur: (e) => handleStatusUpdate(l.id, 'sellingPrice', Number(e.target.value)), __self: this, __source: {fileName: _jsxFileName, lineNumber: 88}}
                      )
                      , _react2.default.createElement('span', { className: "text-[9px] text-slate-400 font-black uppercase"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 94}}, "won")
                    )
                  ) : (
                    _react2.default.createElement('span', { className: "font-black text-slate-700" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 97}}, Number(l.sellingPrice).toLocaleString(), "원")
                  )
                )
                , _react2.default.createElement('td', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 100}}
                  , adminType === 'master' ? (
                    _react2.default.createElement('div', { className: "flex items-center gap-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 102}}
                      , _react2.default.createElement('input', { 
                        type: "number", 
                        className: "w-24 p-1.5 border rounded-lg bg-slate-50 font-black text-rose-600 outline-none focus:ring-2 focus:ring-indigo-500"         , 
                        defaultValue: l.customerReward, 
                        onBlur: (e) => handleStatusUpdate(l.id, 'customerReward', Number(e.target.value)), __self: this, __source: {fileName: _jsxFileName, lineNumber: 103}}
                      )
                      , _react2.default.createElement('span', { className: "text-[9px] text-slate-400 font-black uppercase"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 109}}, "won")
                    )
                  ) : (
                    _react2.default.createElement('span', { className: "font-black text-slate-700" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 112}}, Number(l.customerReward).toLocaleString(), "원")
                  )
                )
                , _react2.default.createElement('td', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 115}}
                  , _react2.default.createElement('div', { className: "flex flex-col gap-0.5"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 116}}
                    , _react2.default.createElement('span', { className: "text-indigo-600 font-black" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 117}}, "매장: " , rewards.owner.toLocaleString(), "원")
                    , _react2.default.createElement('span', { className: "text-slate-500 text-[10px]" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 118}}, "플랫폼: " , rewards.platform.toLocaleString(), "원")
                    , _react2.default.createElement('span', { className: "text-emerald-600 text-[10px]" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 119}}, "영업: " , rewards.marketer.toLocaleString(), "원")
                  )
                )
                , _react2.default.createElement('td', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 122}}
                  , adminType === 'master' ? (
                    _react2.default.createElement('button', { onClick: () => handleStatusUpdate(l.id, 'isRewardPaid', !l.isRewardPaid), className: `px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-colors ${l.isRewardPaid ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 124}}, l.isRewardPaid ? '지급완료' : '지급대기')
                  ) : (
                    _react2.default.createElement('span', { className: `px-3 py-1.5 rounded-lg text-[9px] font-black uppercase ${l.isRewardPaid ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-400'}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 126}}, l.isRewardPaid ? '지급완료' : '지급대기')
                  )
                )
                , _react2.default.createElement('td', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 129}}
                  , _react2.default.createElement('div', { className: "flex flex-col items-center gap-2"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 130}}
                    , adminType === 'master' ? (
                      _react2.default.createElement('button', { onClick: () => handleStatusUpdate(l.id, 'isCustomerPaid', !l.isCustomerPaid), className: `w-full px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-colors ${l.isCustomerPaid ? 'bg-emerald-500 text-white shadow-md' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 132}}, l.isCustomerPaid ? '지급완료' : '지급대기')
                    ) : (
                      _react2.default.createElement('span', { className: `px-3 py-1.5 rounded-lg text-[9px] font-black uppercase ${l.isCustomerPaid ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 134}}, l.isCustomerPaid ? '지급완료' : '지급대기')
                    )
                  )
                )
                , _react2.default.createElement('td', { className: "p-4 text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 138}}
                  , _react2.default.createElement('button', { onClick: () => handleStatusUpdate(l.id, 'isMerchantPaid', !l.isMerchantPaid), className: `px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-colors ${l.isMerchantPaid ? 'bg-orange-500 text-white shadow-md' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 139}}, l.isMerchantPaid ? '지급완료' : '지급대기')
                )
                , adminType === 'master' && (
                  _react2.default.createElement('td', { className: "p-4 text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 142}}
                    , _react2.default.createElement('button', { 
                      onClick: () => handleDeleteLead(l.id), 
                      className: "p-2 bg-rose-100 text-rose-600 rounded-lg hover:bg-rose-200 transition-all shadow-sm"      ,
                      title: "데이터 삭제" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 143}}

                      , _react2.default.createElement(_Icon2.default, { name: "trash", size: 14, __self: this, __source: {fileName: _jsxFileName, lineNumber: 148}} )
                    )
                  )
                )
              )
            );
          })
        )
      )
    )
  );
};

exports. default = LeadsTable;
