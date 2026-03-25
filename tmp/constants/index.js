"use strict";Object.defineProperty(exports, "__esModule", {value: true}); const THEMES = {
  general: {
    primary: "indigo",
    bg: "bg-indigo-600",
    text: "text-indigo-600",
    border: "border-indigo-600",
    light: "bg-indigo-50",
    isMedical: false
  },
  medical: {
    primary: "emerald",
    bg: "bg-emerald-600",
    text: "text-emerald-600",
    border: "border-emerald-600",
    light: "bg-emerald-50",
    isMedical: true
  }
}; exports.THEMES = THEMES;

 const LATEST_DEFAULTS = {
  stdOptions: "사회초년생(직장인), 신혼부부, 자녀양육, 은퇴준비, 전문직, 자산가",
  contractIntro: "•고객님이 보유하신 정보의 가치를 인정해 현금으로 정산해 드리는 데이터 상거래 프로그램입니다.",
  commonSubText: "내용 확인 인터뷰 (약 20분 내외)\n[#PRIMARY]참여인정![/#]  |  [#RED_U]데이터정산![/#]  |  [#PRIMARY]가치증명![/#]",
  commonLegalNotice: "[#RED_U]실제 참여자 대상 정산 프로그램[/#]\n\n본 캠페인은 참여형 광고 정산 시스템으로,\n세미나 참여 시 마케팅 예산을 정당하게 환원해 드립니다."
}; exports.LATEST_DEFAULTS = LATEST_DEFAULTS;

 const defaultFirebaseConfig = {
  apiKey: "AIzaSyBAngyJvkAQ5lbRNH3I5PI4TtPH1CFY7fA",
  authDomain: "link-final-a7d96.firebaseapp.com",
  projectId: "link-final-a7d96",
  storageBucket: "link-final-a7d96.firebasestorage.app",
  messagingSenderId: "764608459792",
  appId: "1:764608459792:web:2bf90ae95419c5d32c4695",
  measurementId: "G-TDS9MCRX70"
}; exports.defaultFirebaseConfig = defaultFirebaseConfig;

 const APP_ID = 'locallink-final-v2'; exports.APP_ID = APP_ID;
