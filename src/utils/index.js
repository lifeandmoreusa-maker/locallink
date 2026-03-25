export const getCalculatedReward = (lead) => {
  if (lead.isFake) return { owner: 0, platform: 0, marketer: 0 };
  const base = (Number(lead.sellingPrice) || 0) - (Number(lead.customerReward) || 0);
  return { 
    owner: Math.floor(base * 0.35), 
    platform: Math.floor(base * 0.50), 
    marketer: Math.floor(base * 0.15) 
  };
};

export const showAlert = (msg) => {
  window.alert(msg);
};
