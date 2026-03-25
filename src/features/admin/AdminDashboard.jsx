import React, { useState, useMemo } from 'react';
import Icon from '../../components/Icon';
import LeadsTable from './LeadsTable';
import { getCalculatedReward } from '../../utils';

const AdminDashboard = ({ leads, adminType, config }) => {
  const [filters, setFilters] = useState({
    merchantId: "", tier: "", isConsulted: "all", isFake: "all", isRewardPaid: "all", isCustomerPaid: "all", isMerchantPaid: "all", marketerName: "", customerName: "", yearMonth: ""
  });

  const filteredLeads = useMemo(() => {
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
      if (filters.yearMonth && l.createdAt?.toDate) {
        const dateKST = l.createdAt.toDate();
        const year = new Intl.DateTimeFormat('en-US', { year: 'numeric', timeZone: 'Asia/Seoul' }).format(dateKST);
        const month = new Intl.DateTimeFormat('en-US', { month: '2-digit', timeZone: 'Asia/Seoul' }).format(dateKST);
        ymMatch = `${year}-${month}` === filters.yearMonth;
      }
      return midMatch && tierMatch && consultedMatch && fakeMatch && hqPaidMatch && customerPaidMatch && merchantPaidMatch && marketerMatch && customerMatch && ymMatch;
    });
  }, [leads, filters]);

  const totals = useMemo(() => {
    return filteredLeads.reduce((acc, l) => {
      const rewards = getCalculatedReward(l);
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
      const date = l.createdAt?.toDate() ? new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(l.createdAt.toDate()) : "-";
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
    <div className="space-y-4 animate-fade-in w-full">
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-wrap gap-6 items-end justify-between">
        <div className="flex flex-wrap gap-4 items-end">
          {adminType === 'master' && (
            <>
              <div className="w-32">
                <label className="text-[9px] font-black text-slate-400 block mb-1">매장 ID</label>
                <input className="w-full p-2 bg-slate-50 rounded-lg text-[11px] font-bold border border-slate-100" value={filters.merchantId} onChange={e => setFilters({...filters, merchantId: e.target.value})} placeholder="ID 입력" />
              </div>
              <div className="w-32">
                <label className="text-[9px] font-black text-emerald-600 block mb-1">영업자 필터</label>
                <input className="w-full p-2 bg-emerald-50 rounded-lg text-[11px] font-bold border border-emerald-100" value={filters.marketerName} onChange={e => setFilters({...filters, marketerName: e.target.value})} placeholder="영업자명" />
              </div>
              <div className="w-32">
                <label className="text-[9px] font-black text-blue-600 block mb-1">고객 필터</label>
                <input className="w-full p-2 bg-blue-50 rounded-lg text-[11px] font-bold border border-blue-100" value={filters.customerName} onChange={e => setFilters({...filters, customerName: e.target.value})} placeholder="고객명 입력" />
              </div>
            </>
          )}
          <div className="w-40">
            <label className="text-[9px] font-black text-indigo-600 block mb-1 uppercase flex items-center gap-1"><Icon name="calendar" size={10} /> 접수년월 필터</label>
            <input type="month" className="w-full p-2 bg-indigo-50/50 rounded-lg text-[11px] font-black border border-indigo-100" value={filters.yearMonth} onChange={e => setFilters({...filters, yearMonth: e.target.value})} />
          </div>
          <div className="w-24"><label className="text-[9px] font-black text-slate-400 block mb-1">등급</label><select className="w-full p-2 bg-slate-50 rounded-lg text-[11px] font-bold border border-slate-100" value={filters.tier} onChange={e => setFilters({...filters, tier: e.target.value})}><option value="">전체</option><option value="standard">Standard</option><option value="premium">Premium</option></select></div>
          <div className="w-24"><label className="text-[9px] font-black text-slate-400 block mb-1">상담여부</label><select className="w-full p-2 bg-slate-50 rounded-lg text-[11px] font-bold border border-slate-100" value={filters.isConsulted} onChange={e => setFilters({...filters, isConsulted: e.target.value})}><option value="all">전체</option><option value="true">완료</option><option value="false">대기</option></select></div>
          <div className="w-24"><label className="text-[9px] font-black text-slate-400 block mb-1">허위여부</label><select className="w-full p-2 bg-slate-50 rounded-lg text-[11px] font-bold border border-slate-100" value={filters.isFake} onChange={e => setFilters({...filters, isFake: e.target.value})}><option value="all">전체</option><option value="true">허위</option><option value="false">정상</option></select></div>
          <div className="w-24"><label className="text-[9px] font-black text-slate-400 block mb-1">본사지급상태</label><select className="w-full p-2 bg-slate-50 rounded-lg text-[11px] font-bold border border-slate-100" value={filters.isRewardPaid} onChange={e => setFilters({...filters, isRewardPaid: e.target.value})}><option value="all">전체</option><option value="true">지급완료</option><option value="false">지급대기</option></select></div>
          <div className="w-24"><label className="text-[9px] font-black text-slate-400 block mb-1">고객지급상태</label><select className="w-full p-2 bg-slate-50 rounded-lg text-[11px] font-bold border border-slate-100" value={filters.isCustomerPaid} onChange={e => setFilters({...filters, isCustomerPaid: e.target.value})}><option value="all">전체</option><option value="true">지급완료</option><option value="false">지급대기</option></select></div>
          <div className="w-24"><label className="text-[9px] font-black text-slate-400 block mb-1">매장용(할인)</label><select className="w-full p-2 bg-slate-50 rounded-lg text-[11px] font-bold border border-slate-100" value={filters.isMerchantPaid} onChange={e => setFilters({...filters, isMerchantPaid: e.target.value})}><option value="all">전체</option><option value="true">지급완료</option><option value="false">지급대기</option></select></div>
        </div>
        <button onClick={handleExportExcel} className="bg-slate-900 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase flex items-center gap-2 shadow-lg h-[35px] hover:bg-black transition-all"><Icon name="share" size={14}/> Excel Export</button>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 w-full overflow-hidden">
        <LeadsTable 
          filteredLeads={filteredLeads} 
          adminType={adminType} 
          config={config} 
        />

        <div className="mt-6 p-6 bg-slate-900 rounded-2xl flex flex-wrap justify-between items-center text-white gap-6">
          <div className="flex wrap gap-8">
            <div><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Total Count</p><p className="text-xl font-black italic">{filteredLeads.length} 건</p></div>
            <div className="border-l border-white/10 pl-8"><p className="text-[10px] font-black text-rose-400 uppercase mb-1">Total Customer Reward</p><p className="text-xl font-black text-rose-400">{totals.customerReward.toLocaleString()} 원</p></div>
            <div className="border-l border-white/10 pl-8"><p className="text-[10px] font-black text-indigo-400 uppercase mb-1">Total Merchant</p><p className="text-xl font-black text-indigo-400">{totals.owner.toLocaleString()} 원</p></div>
            <div className="border-l border-white/10 pl-8"><p className="text-[10px] font-black text-slate-300 uppercase mb-1">Total Platform</p><p className="text-xl font-black text-white">{totals.platform.toLocaleString()} 원</p></div>
            <div className="border-l border-white/10 pl-8"><p className="text-[10px] font-black text-emerald-400 uppercase mb-1">Total Marketer</p><p className="text-xl font-black text-emerald-400">{totals.marketer.toLocaleString()} 원</p></div>
            <div className="border-l border-white/10 pl-8"><p className="text-[10px] font-black text-yellow-400 uppercase mb-1">Total Sales Revenue</p><p className="text-2xl font-black text-yellow-400">{totals.totalSales.toLocaleString()} 원</p></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
