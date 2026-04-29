export const INIT_ITEMS = [
  { id:1, name:"急救包", desc:"含繃帶、消毒液、OK繃", cat:"藥品", loc:"臥室抽屜", tags:["急救","消耗品"], exp:"2025-06-01", img:null },
  { id:2, name:"登山鞋", desc:"Gore-Tex防水登山鞋", cat:"露營", loc:"儲藏室A", tags:["衣物"], exp:"", img:null },
  { id:3, name:"頭燈", desc:"350流明 USB充電頭燈", cat:"露營", loc:"儲藏室A", tags:["電器類"], exp:"", img:null },
  { id:4, name:"筆記型電腦", desc:"MacBook Pro 14吋", cat:"公司", loc:"書桌", tags:["電器類"], exp:"", img:null },
  { id:5, name:"瓦斯罐", desc:"高山瓦斯 230g x4", cat:"露營", loc:"儲藏室A", tags:["消耗品","炊具"], exp:"2026-01-01", img:null },
  { id:6, name:"止痛藥", desc:"普拿疼 500mg", cat:"藥品", loc:"臥室抽屜", tags:["消耗品","急救"], exp:"2024-12-01", img:null },
];

export const INIT_TRIPS = [
  { id:1, name:"合歡山露營", date:"2026-07-10", dest:"合歡山主峰營地", items:[1,2,3,5], cover:null, prepActive:true },
];

export const INIT_CATS = ["露營","藥品","公司","學校"];
export const INIT_LOCS = ["客廳櫃","儲藏室A","臥室抽屜","書桌","廚房"];
export const INIT_TAGS: Record<string, string[]> = {
  "露營": ["電器類","消耗品","炊具","衣物"],
  "藥品": ["急救","消耗品"],
  "公司": ["電器類","文具"],
  "學校": ["文具"]
};

export const STATUS = (exp: string) => {
  if (!exp) return "normal";
  const d = (new Date(exp).getTime() - new Date().getTime()) / 86400000;
  return d < 0 ? "expired" : d < 30 ? "soon" : "normal";
};
export const STATUS_LABEL = { normal: "正常", soon: "即將到期", expired: "已過期" };
