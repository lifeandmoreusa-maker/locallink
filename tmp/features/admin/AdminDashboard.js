"use strict";const _jsxFileName = "src\\features\\admin\\AdminDashboard.jsx";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }var _react = require('react'); var _react2 = _interopRequireDefault(_react);
var _Icon = require('../../components/Icon'); var _Icon2 = _interopRequireDefault(_Icon);
var _LeadsTable = require('./LeadsTable'); var _LeadsTable2 = _interopRequireDefault(_LeadsTable);
var _utils = require('../../utils');

const AdminDashboard = ({ leads, adminType, config }) => {
  const [filters, setFilters] = _react.useState.call(void 0, {
    merchantId: "", tier: "", isConsulted: "all", isFake: "all", isRewardPaid: "all", isCustomerPaid: "all", isMerchantPaid: "all", marketerName: "", customerName: "", yearMonth: ""
  });

  const filteredLeads = _react.useMemo.call(void 0, () => {
    return leads.filter(l => {
      const midMatch = (l.merchantId || "").toLowerCase().includes(filters.merchantId.toLowerCase());
      const tierMatch = filters.tier === "" || l.tier === filters.tier;
      const consultedMatch = filters.isConsulted === "all" || String(l.isConsulted) === filters.isConsulted;
      const fakeMatch = filters.isFake === "all" || String(l.isFake) === filters.isFake;
      const hqPaidMatch = filters.isRewardPaid === "all" || String(l.isRewardPaid) === filters.isRewardPaid;
      const customerPaidMatch = filters.isCustomerPaid === "all" || String(l.isCustomerPaid || false) === filters.isCustomerPaid;
      const merchantPaidMatch = filters.isMerchantPaid === "all" || String(l.isMerchantPaid || false) === filters.isMerchantPaid;
      const marketerMatch = (l.marketerName || "").toLowerCase().includes(filters.marketerName.toLowerCase());
      const customerMatch = (l.name || "").toLowerCase().includes(filters.customerName.toLowerCase());
      
      let ymMatch = true;
      if (filters.yearMonth && _optionalChain([l, 'access', _ => _.createdAt, 'optionalAccess', _2 => _2.toDate])) {
        const dateKST = l.createdAt.toDate();
        const year = new Intl.DateTimeFormat('en-US', { year: 'numeric', timeZone: 'Asia/Seoul' }).format(dateKST);
        const month = new Intl.DateTimeFormat('en-US', { month: '2-digit', timeZone: 'Asia/Seoul' }).format(dateKST);
        ymMatch = `${year}-${month}` === filters.yearMonth;
      }
      return midMatch && tierMatch && consultedMatch && fakeMatch && hqPaidMatch && customerPaidMatch && merchantPaidMatch && marketerMatch && customerMatch && ymMatch;
    });
  }, [leads, filters]);

  const totals = _react.useMemo.call(void 0, () => {
    return filteredLeads.reduce((acc, l) => {
      const rewards = _utils.getCalculatedReward.call(void 0, l);
      acc.owner += rewards.owner; 
      acc.platform += rewards.platform; 
      acc.marketer += rewards.marketer;
      acc.customerReward += (Number(l.customerReward) || 0);
      acc.totalSales += (Number(l.sellingPrice) || 0);
      return acc;
    }, { owner: 0, platform: 0, marketer: 0, customerReward: 0, totalSales: 0 });
  }, [filteredLeads]);

  const handleExportExcel = () => {
    if (leads.length === 0) return alert("내보낼 데이터가 없습니다.");
    // Simplified CSV export logic
    const headers = ["No.", "접수일", "고객명", "생년월일", "연락처", "지역", "등급", "카테고리", "지키고 싶은 자산", "느끼는 위협", "매장명", "영업자", "판매가", "고객리워드", "상담완료", "허위여부", "본사지급상태", "고객지급상태", "매장용(할인)"];
    const rows = filteredLeads.map((l, i) => {
      const date = _optionalChain([l, 'access', _3 => _3.createdAt, 'optionalAccess', _4 => _4.toDate, 'call', _5 => _5()]) ? new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(l.createdAt.toDate()) : "-";
      return [
        filteredLeads.length - i, date, l.name, l.birth, l.phone, l.region, l.tier, l.category, l.interest, l.threat || "-",
        l.merchantName, l.marketerName, l.sellingPrice, l.customerReward, l.isConsulted ? "완료" : "대기", l.isFake ? "허위" : "정상", l.isRewardPaid ? "지급완료" : "지급대기", l.isCustomerPaid ? "지급완료" : "지급대기", l.isMerchantPaid ? "지급완료" : "지급대기"
      ].map(val => `"${String(val).replace(/"/g, '""')}"`).join(",");
    });
    const csvContent = "\uFEFF" + [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `로컬링크_정산데이터_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    _react2.default.createElement('div', { className: "space-y-4 animate-fade-in w-full"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 69}}
      , _react2.default.createElement('div', { className: "bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-wrap gap-6 items-end justify-between"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 70}}
        , _react2.default.createElement('div', { className: "flex flex-wrap gap-4 items-end"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 71}}
          , adminType === 'master' && (
            _react2.default.createElement(_react2.default.Fragment, null
              , _react2.default.createElement('div', { className: "w-32", __self: this, __source: {fileName: _jsxFileName, lineNumber: 74}}
                , _react2.default.createElement('label', { className: "text-[9px] font-black text-slate-400 block mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 75}}, "매장 ID" )
                , _react2.default.createElement('input', { className: "w-full p-2 bg-slate-50 rounded-lg text-[11px] font-bold border border-slate-100"       , value: filters.merchantId, onChange: e => setFilters({...filters, merchantId: e.target.value}), placeholder: "ID 입력" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 76}} )
              )
              , _react2.default.createElement('div', { className: "w-32", __self: this, __source: {fileName: _jsxFileName, lineNumber: 78}}
                , _react2.default.createElement('label', { className: "text-[9px] font-black text-emerald-600 block mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 79}}, "영업자 필터" )
                , _react2.default.createElement('input', { className: "w-full p-2 bg-emerald-50 rounded-lg text-[11px] font-bold border border-emerald-100"       , value: filters.marketerName, onChange: e => setFilters({...filters, marketerName: e.target.value}), placeholder: "영업자명", __self: this, __source: {fileName: _jsxFileName, lineNumber: 80}} )
              )
              , _react2.default.createElement('div', { className: "w-32", __self: this, __source: {fileName: _jsxFileName, lineNumber: 82}}
                , _react2.default.createElement('label', { className: "text-[9px] font-black text-blue-600 block mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 83}}, "고객 필터" )
                , _react2.default.createElement('input', { className: "w-full p-2 bg-blue-50 rounded-lg text-[11px] font-bold border border-blue-100"       , value: filters.customerName, onChange: e => setFilters({...filters, customerName: e.target.value}), placeholder: "고객명 입력" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 84}} )
              )
            )
          )
          , _react2.default.createElement('div', { className: "w-40", __self: this, __source: {fileName: _jsxFileName, lineNumber: 88}}
            , _react2.default.createElement('label', { className: "text-[9px] font-black text-indigo-600 block mb-1 uppercase flex items-center gap-1"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 89}}, _react2.default.createElement(_Icon2.default, { name: "calendar", size: 10, __self: this, __source: {fileName: _jsxFileName, lineNumber: 89}} ), " 접수년월 필터"  )
            , _react2.default.createElement('input', { type: "month", className: "w-full p-2 bg-indigo-50/50 rounded-lg text-[11px] font-black border border-indigo-100"       , value: filters.yearMonth, onChange: e => setFilters({...filters, yearMonth: e.target.value}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 90}} )
          )
          , _react2.default.createElement('div', { className: "w-24", __self: this, __source: {fileName: _jsxFileName, lineNumber: 92}}, _react2.default.createElement('label', { className: "text-[9px] font-black text-slate-400 block mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 92}}, "등급"), _react2.default.createElement('select', { className: "w-full p-2 bg-slate-50 rounded-lg text-[11px] font-bold border border-slate-100"       , value: filters.tier, onChange: e => setFilters({...filters, tier: e.target.value}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 92}}, _react2.default.createElement('option', { value: "", __self: this, __source: {fileName: _jsxFileName, lineNumber: 92}}, "전체"), _react2.default.createElement('option', { value: "standard", __self: this, __source: {fileName: _jsxFileName, lineNumber: 92}}, "Standard"), _react2.default.createElement('option', { value: "premium", __self: this, __source: {fileName: _jsxFileName, lineNumber: 92}}, "Premium")))
          , _react2.default.createElement('div', { className: "w-24", __self: this, __source: {fileName: _jsxFileName, lineNumber: 93}}, _react2.default.createElement('label', { className: "text-[9px] font-black text-slate-400 block mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 93}}, "상담여부"), _react2.default.createElement('select', { className: "w-full p-2 bg-slate-50 rounded-lg text-[11px] font-bold border border-slate-100"       , value: filters.isConsulted, onChange: e => setFilters({...filters, isConsulted: e.target.value}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 93}}, _react2.default.createElement('option', { value: "all", __self: this, __source: {fileName: _jsxFileName, lineNumber: 93}}, "전체"), _react2.default.createElement('option', { value: "true", __self: this, __source: {fileName: _jsxFileName, lineNumber: 93}}, "완료"), _react2.default.createElement('option', { value: "false", __self: this, __source: {fileName: _jsxFileName, lineNumber: 93}}, "대기")))
          , _react2.default.createElement('div', { className: "w-24", __self: this, __source: {fileName: _jsxFileName, lineNumber: 94}}, _react2.default.createElement('label', { className: "text-[9px] font-black text-slate-400 block mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 94}}, "허위여부"), _react2.default.createElement('select', { className: "w-full p-2 bg-slate-50 rounded-lg text-[11px] font-bold border border-slate-100"       , value: filters.isFake, onChange: e => setFilters({...filters, isFake: e.target.value}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 94}}, _react2.default.createElement('option', { value: "all", __self: this, __source: {fileName: _jsxFileName, lineNumber: 94}}, "전체"), _react2.default.createElement('option', { value: "true", __self: this, __source: {fileName: _jsxFileName, lineNumber: 94}}, "허위"), _react2.default.createElement('option', { value: "false", __self: this, __source: {fileName: _jsxFileName, lineNumber: 94}}, "정상")))
          , _react2.default.createElement('div', { className: "w-24", __self: this, __source: {fileName: _jsxFileName, lineNumber: 95}}, _react2.default.createElement('label', { className: "text-[9px] font-black text-slate-400 block mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 95}}, "본사지급상태"), _react2.default.createElement('select', { className: "w-full p-2 bg-slate-50 rounded-lg text-[11px] font-bold border border-slate-100"       , value: filters.isRewardPaid, onChange: e => setFilters({...filters, isRewardPaid: e.target.value}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 95}}, _react2.default.createElement('option', { value: "all", __self: this, __source: {fileName: _jsxFileName, lineNumber: 95}}, "전체"), _react2.default.createElement('option', { value: "true", __self: this, __source: {fileName: _jsxFileName, lineNumber: 95}}, "지급완료"), _react2.default.createElement('option', { value: "false", __self: this, __source: {fileName: _jsxFileName, lineNumber: 95}}, "지급대기")))
          , _react2.default.createElement('div', { className: "w-24", __self: this, __source: {fileName: _jsxFileName, lineNumber: 96}}, _react2.default.createElement('label', { className: "text-[9px] font-black text-slate-400 block mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 96}}, "고객지급상태"), _react2.default.createElement('select', { className: "w-full p-2 bg-slate-50 rounded-lg text-[11px] font-bold border border-slate-100"       , value: filters.isCustomerPaid, onChange: e => setFilters({...filters, isCustomerPaid: e.target.value}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 96}}, _react2.default.createElement('option', { value: "all", __self: this, __source: {fileName: _jsxFileName, lineNumber: 96}}, "전체"), _react2.default.createElement('option', { value: "true", __self: this, __source: {fileName: _jsxFileName, lineNumber: 96}}, "지급완료"), _react2.default.createElement('option', { value: "false", __self: this, __source: {fileName: _jsxFileName, lineNumber: 96}}, "지급대기")))
          , _react2.default.createElement('div', { className: "w-24", __self: this, __source: {fileName: _jsxFileName, lineNumber: 97}}, _react2.default.createElement('label', { className: "text-[9px] font-black text-slate-400 block mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 97}}, "매장용(할인)"), _react2.default.createElement('select', { className: "w-full p-2 bg-slate-50 rounded-lg text-[11px] font-bold border border-slate-100"       , value: filters.isMerchantPaid, onChange: e => setFilters({...filters, isMerchantPaid: e.target.value}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 97}}, _react2.default.createElement('option', { value: "all", __self: this, __source: {fileName: _jsxFileName, lineNumber: 97}}, "전체"), _react2.default.createElement('option', { value: "true", __self: this, __source: {fileName: _jsxFileName, lineNumber: 97}}, "지급완료"), _react2.default.createElement('option', { value: "false", __self: this, __source: {fileName: _jsxFileName, lineNumber: 97}}, "지급대기")))
        )
        , _react2.default.createElement('button', { onClick: handleExportExcel, className: "bg-slate-900 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase flex items-center gap-2 shadow-lg h-[35px] hover:bg-black transition-all"              , __self: this, __source: {fileName: _jsxFileName, lineNumber: 99}}, _react2.default.createElement(_Icon2.default, { name: "share", size: 14, __self: this, __source: {fileName: _jsxFileName, lineNumber: 99}}), " Excel Export"  )
      )

      , _react2.default.createElement('div', { className: "bg-white rounded-3xl p-6 shadow-sm border border-slate-100 w-full overflow-hidden"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 102}}
        , _react2.default.createElement(_LeadsTable2.default, { 
          filteredLeads: filteredLeads, 
          adminType: adminType, 
          config: config, __self: this, __source: {fileName: _jsxFileName, lineNumber: 103}} 
        )

        , _react2.default.createElement('div', { className: "mt-6 p-6 bg-slate-900 rounded-2xl flex flex-wrap justify-between items-center text-white gap-6"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 109}}
          , _react2.default.createElement('div', { className: "flex wrap gap-8"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 110}}
            , _react2.default.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 111}}, _react2.default.createElement('p', { className: "text-[10px] font-black text-slate-400 uppercase mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 111}}, "Total Count" ), _react2.default.createElement('p', { className: "text-xl font-black italic"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 111}}, filteredLeads.length, " 건" ))
            , _react2.default.createElement('div', { className: "border-l border-white/10 pl-8"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 112}}, _react2.default.createElement('p', { className: "text-[10px] font-black text-rose-400 uppercase mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 112}}, "Total Customer Reward"  ), _react2.default.createElement('p', { className: "text-xl font-black text-rose-400"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 112}}, totals.customerReward.toLocaleString(), " 원" ))
            , _react2.default.createElement('div', { className: "border-l border-white/10 pl-8"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 113}}, _react2.default.createElement('p', { className: "text-[10px] font-black text-indigo-400 uppercase mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 113}}, "Total Merchant" ), _react2.default.createElement('p', { className: "text-xl font-black text-indigo-400"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 113}}, totals.owner.toLocaleString(), " 원" ))
            , _react2.default.createElement('div', { className: "border-l border-white/10 pl-8"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 114}}, _react2.default.createElement('p', { className: "text-[10px] font-black text-slate-300 uppercase mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 114}}, "Total Platform" ), _react2.default.createElement('p', { className: "text-xl font-black text-white"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 114}}, totals.platform.toLocaleString(), " 원" ))
            , _react2.default.createElement('div', { className: "border-l border-white/10 pl-8"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 115}}, _react2.default.createElement('p', { className: "text-[10px] font-black text-emerald-400 uppercase mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 115}}, "Total Marketer" ), _react2.default.createElement('p', { className: "text-xl font-black text-emerald-400"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 115}}, totals.marketer.toLocaleString(), " 원" ))
            , _react2.default.createElement('div', { className: "border-l border-white/10 pl-8"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 116}}, _react2.default.createElement('p', { className: "text-[10px] font-black text-yellow-400 uppercase mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 116}}, "Total Sales Revenue"  ), _react2.default.createElement('p', { className: "text-2xl font-black text-yellow-400"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 116}}, totals.totalSales.toLocaleString(), " 원" ))
          )
        )
      )
    )
  );
};

exports. default = AdminDashboard;
