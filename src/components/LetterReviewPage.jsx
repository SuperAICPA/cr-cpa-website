/* ============================================================
   /services/letter-review  (paid, one letter at a time)

   The client uploads a letter, agrees to the scope, pays by card
   (Stripe Payment Link), and gets a written reply by email.

   Settings to fill in before going live are right below.
   - LAUNCH_PRICE / LAUNCH_UNTIL: the launch price and the last day it
     applies (Los Angeles date). After that day the page shows LR_PRICE
     on its own. Rebuild and deploy once after that day so the
     prebuilt page text matches too.
   - STRIPE_PAYMENT_LINK (and STRIPE_PAYMENT_LINK_LAUNCH for the launch
     price): the links from Stripe (Payment Links).
     In Stripe, set "After payment" to redirect to
     https://dkcpala.com/services/letter-review?paid=1
     Left empty (the default for now), there is no card payment on the
     site: the request comes in, you take a first look, and you email
     Zelle payment instructions, or tell the client it's junk mail or a matter for an
     attorney, at no charge. The review starts once payment is in.
   - FIREBASE_CONFIG: the web app config of a Firebase project with
     Cloud Storage turned on (rules in letter-review-storage.rules).
     Left as null, the page still works: there is no upload box,
     and after paying the client emails the letter instead.
   Every request also comes to info.dkcpa@gmail.com through the
   same Formspree form the contact page uses.
   ============================================================ */

import { useState, useEffect } from "react";
import ReviewsSection from "./ReviewsSection";

// ── Settings ──────────────────────────────────────────────────
export const LR_PRICE = 195;          // USD, regular price for one letter (all pages)
const LAUNCH_PRICE = 99;              // USD, launch price
const LAUNCH_UNTIL = "2027-03-31";    // last day of the launch price (Los Angeles date)
const REPLY_DAYS = 2;                 // business days after payment
const FIRST_LOOK_DAYS = 1;            // without card payment: days to send the payment instructions
const STRIPE_PAYMENT_LINK = "";       // $195 link, e.g. "https://buy.stripe.com/xxxxxxxx"
const STRIPE_PAYMENT_LINK_LAUNCH = ""; // $99 link, used through LAUNCH_UNTIL
const FIREBASE_CONFIG = null;         // { apiKey: "", projectId: "", storageBucket: "", appId: "" }
const FORM_ENDPOINT = "https://formspree.io/f/meerdzov";
const TERMS_URL = "/letter-review-terms.html";
const TERMS_VERSION = "2026-12-04";
const MAX_FILES = 10;
const MAX_MB = 15;
// ──────────────────────────────────────────────────────────────

const PHONE = "213-325-9800";
const TEL = "tel:+12133259800";
const MAIL = "info.dkcpa@gmail.com";
const UPLOADS = !!FIREBASE_CONFIG;

// Today's date in Los Angeles, as YYYY-MM-DD
function laToday() {
  try {
    const p = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
    const g = (t) => (p.find((x) => x.type === t) || {}).value;
    return `${g("year")}-${g("month")}-${g("day")}`;
  } catch (e) {
    return new Date().toISOString().slice(0, 10);
  }
}
export const LR_LAUNCH = laToday() <= LAUNCH_UNTIL;
export const LR_PRICE_NOW = LR_LAUNCH ? LAUNCH_PRICE : LR_PRICE;
const PRICE = LR_PRICE_NOW;
const STRIPE_LINK = LR_LAUNCH ? STRIPE_PAYMENT_LINK_LAUNCH : STRIPE_PAYMENT_LINK;
const CARD = !!STRIPE_LINK;
const [LY, LM, LD] = LAUNCH_UNTIL.split("-").map(Number);
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const UNTIL = { en: `${MONTHS[LM - 1]} ${LD}, ${LY}`, ko: `${LY}년 ${LM}월 ${LD}일` };
// Short price wording for other pages (top bar, search description)
export const LR_PRICE_TEXT = LR_LAUNCH
  ? { en: `launch price $${LAUNCH_PRICE} per letter`, ko: `오픈 기념 편지 1건 $${LAUNCH_PRICE}` }
  : { en: `$${LR_PRICE} per letter`, ko: `편지 1건 $${LR_PRICE}` };

const C = {
  eyebrow: { en: "Letter review for individuals and business owners", ko: "개인·사업체 우편물 검토" },
  h1: { en: "Not sure what a letter is asking? Send it to me.", ko: "무슨 편지인지 모르겠다면 저에게 보내 주세요" },
  lede: {
    en: "Addressed to you or to your business, mail from the IRS, the state, the city, a bank or an insurer is hard to read and easy to put off, and some of it only looks official. Send me the letter and I'll write back in Korean or English: what it is, when it's due, and what to do next. If it needs more than that, I quote the rest before anything starts.",
    ko: "개인 앞으로 온 편지든 사업체 앞으로 온 편지든, IRS, 주 정부, 시청, 은행, 보험사에서 온 편지는 읽기 어렵고 미루기 쉽습니다. 관공서처럼 보이기만 하는 편지도 섞여 옵니다. 편지를 보내 주시면 무슨 편지인지, 기한이 언제인지, 무엇을 하시면 되는지 한국어나 영어로 정리해 드립니다. 그 이상의 일이 필요하면 시작하기 전에 따로 견적을 드립니다.",
  },
  priceLine: {
    en: LR_LAUNCH
      ? `Launch price $${PRICE} per letter for requests through ${UNTIL.en} ($${LR_PRICE} after that) · written reply within ${REPLY_DAYS} business days of payment`
      : `$${PRICE} per letter · written reply within ${REPLY_DAYS} business days of payment`,
    ko: LR_LAUNCH
      ? `오픈 기념 편지 1건 $${PRICE} (${UNTIL.ko} 요청분까지, 이후 $${LR_PRICE}) · 결제 후 ${REPLY_DAYS}영업일 안에 서면 회신`
      : `편지 1건 $${PRICE} · 결제 후 ${REPLY_DAYS}영업일 안에 서면 회신`,
  },
  freeNote: {
    en: `Only need to know which letter it is? Email the notice number and date to ${MAIL}. That part is still free.`,
    ko: `어떤 편지인지만 알고 싶으시면 편지 번호와 날짜를 ${MAIL}으로 보내 주세요. 그건 지금처럼 무료입니다.`,
  },
  deadlines: {
    title: { en: "Deadlines that are easy to miss", ko: "놓치기 쉬운 기한" },
    items: [
      { en: "IRS LT11 or Letter 1058 (final notice before levy): 30 days to request a Collection Due Process hearing.",
        ko: "IRS LT11 또는 Letter 1058(압류 전 최종 통지): 30일 안에 징수 절차 심리(CDP hearing)를 요청할 수 있습니다." },
      { en: "FTB Notice of Proposed Assessment: generally 60 days to file a protest.",
        ko: "FTB Notice of Proposed Assessment: 보통 60일 안에 이의(protest)를 제기해야 합니다." },
      { en: "CDTFA Notice of Determination: 30 days to file a petition for redetermination.",
        ko: "CDTFA Notice of Determination: 30일 안에 재결정 청구(petition for redetermination)를 해야 합니다." },
      { en: "EDD notice that a former employee filed for unemployment: the employer generally has 10 days to respond.",
        ko: "퇴사한 직원의 실업수당 청구를 알리는 EDD 통지: 고용주는 보통 10일 안에 회신해야 합니다." },
      { en: "Earnings withholding order on an employee's wages: the employer's return is due within 15 days.",
        ko: "직원 급여 압류 명령(Earnings Withholding Order): 고용주 회신서(Employer's Return)를 15일 안에 보내야 합니다." },
    ],
    foot: { en: "Once dates like these pass, some options are gone for good.", ko: "이런 기한이 지나면 다시 쓸 수 없는 선택지가 생깁니다." },
  },
  getTitle: { en: "What you get back", ko: "받으시는 회신" },
  get: [
    { t: { en: "What it is", ko: "무슨 편지인지" },
      d: { en: "Who sent it, the notice number, and whether it is a real agency letter or a paid service made to look like one.",
           ko: "보낸 곳, 편지 번호, 그리고 진짜 기관 서신인지 관공서처럼 꾸민 유료 대행 권유인지." } },
    { t: { en: "The deadline", ko: "기한" },
      d: { en: "The date that matters and how many days you have left.", ko: "실제로 지켜야 할 날짜와 남은 날수." } },
    { t: { en: "Your options", ko: "선택지" },
      d: { en: "Pay, respond, ask for penalty relief, set up a payment plan, or nothing to do. What each one means for you.",
           ko: "납부, 소명, 벌금 감면 요청, 분할 납부, 또는 할 일 없음. 각각이 어떤 의미인지." } },
    { t: { en: "What you can do yourself", ko: "직접 하실 수 있는 일" },
      d: { en: "Step by step: where to pay, what to send back, and what to keep.", ko: "어디에 내는지, 무엇을 회신하는지, 무엇을 보관해야 하는지 순서대로." } },
    { t: { en: "What I would do for you", ko: "제가 대신 할 수 있는 일" },
      d: { en: "If it needs a response letter or a call to the agency, the scope and a fixed fee, before anything starts.",
           ko: "회신서나 기관 통화가 필요하면, 시작하기 전에 범위와 고정 비용을 알려 드립니다." } },
    { t: { en: "Korean or English", ko: "한국어 또는 영어" },
      d: { en: "Written in the language you pick, in plain words.", ko: "고르신 언어로, 쉬운 말로 씁니다." } },
  ],
  typesTitle: { en: "Letters I review", ko: "검토하는 편지" },
  types: [
    { t: { en: "Individuals", ko: "개인" },
      d: { en: "IRS and FTB balance due and CP2000 notices, identity verification letters (5071C), refund holds, property tax bills, and letters that come for an elderly parent",
           ko: "IRS·FTB 체납 통지와 CP2000, 신원 확인 편지(5071C), 환급 보류, 재산세 고지서, 연로한 부모님 앞으로 온 편지" } },
    { t: { en: "Federal", ko: "연방" },
      d: { en: "IRS notices (CP2000, CP14, CP504, LT11 and others), SBA loan letters, Treasury offset notices, Census Bureau surveys",
           ko: "IRS 통지서(CP2000, CP14, CP504, LT11 등), SBA 대출 관련 편지, 재무부 상계(Treasury Offset) 통지, 인구조사국(Census) 설문" } },
    { t: { en: "California", ko: "캘리포니아" },
      d: { en: "FTB, EDD, CDTFA, Secretary of State, CalSavers", ko: "FTB, EDD, CDTFA, 주 국무부(Secretary of State), CalSavers" } },
    { t: { en: "City and county", ko: "시·카운티" },
      d: { en: "City business tax, County Assessor property statements (571-L), property tax bills", ko: "시 사업세, 카운티 Assessor 사업자산 신고 요청(571-L), 재산세 고지서" } },
    { t: { en: "Other states", ko: "다른 주" },
      d: { en: "Sales tax questionnaires, out-of-state income or franchise tax notices, annual reports", ko: "판매세 질의서, 타주 소득세·franchise tax 통지, 연례보고" } },
    { t: { en: "Employers", ko: "직원을 둔 사업체" },
      d: { en: "Wage garnishment and child support orders, unemployment claims, workers' comp premium audits", ko: "급여 압류·양육비 원천징수 명령, 실업수당 청구 통지, 산재보험 premium audit" } },
    { t: { en: "Banks, insurers, landlords", ko: "은행·보험사·건물주" },
      d: { en: "Bank information requests, loan reporting requests, insurance premium audits, CAM charges", ko: "은행 정보 요청, 대출 보고 자료 요청, 보험료 감사, CAM 정산" } },
    { t: { en: "Look-alike mail", ko: "관공서처럼 보이는 우편" },
      d: { en: "Statement of Information offers, labor law poster offers, BOI filing demands, fake IRS letters", ko: "Statement of Information 대행 권유, 노동법 포스터 판매, BOI 신고 요구 우편, 가짜 IRS 편지" } },
  ],
  scopeTitle: { en: "What's included, and what isn't", ko: "포함되는 일과 아닌 일" },
  scope: [
    { k: "in", t: { en: `Included in the $${PRICE}`, ko: `$${PRICE}에 포함` },
      items: [
        { en: "Reading the letter and telling you what it is", ko: "편지를 읽고 무슨 편지인지 알려 드림" },
        { en: "The deadline and the days left", ko: "기한과 남은 날수" },
        { en: "Your options and what I'd recommend", ko: "선택지와 제 의견" },
        { en: "Steps you can take yourself", ko: "직접 하실 수 있는 처리 방법" },
        { en: "A written reply by email", ko: "이메일 서면 회신" },
      ] },
    { k: "quote", t: { en: "Quoted separately", ko: "별도 견적" },
      items: [
        { en: "A response letter to the agency", ko: "기관에 보낼 회신서 작성" },
        { en: "Calls and representation with a power of attorney (IRS 2848, FTB 3520, CDTFA-392, EDD DE 48)", ko: "위임장(IRS 2848, FTB 3520, CDTFA-392, EDD DE 48)을 받은 뒤의 통화와 대리" },
        { en: "Penalty relief and payment plans", ko: "벌금 감면 요청과 분할 납부" },
        { en: "Amended or late returns", ko: "수정 신고나 밀린 신고" },
        { en: "Audits", ko: "세무조사 대응" },
      ] },
    { k: "out", t: { en: "Not handled here", ko: "여기서 다루지 않는 일" },
      items: [
        { en: "Lawsuits, subpoenas, attorney demand letters, criminal matters, immigration, employment disputes and evictions. For these I tell you what the letter is and the deadline, and recommend an attorney.",
          ko: "소송, 소환장, 변호사 청구서, 형사 사건, 이민, 노동 분쟁, 퇴거. 이런 편지는 무슨 편지인지와 기한을 알려 드리고 변호사 상담을 권해 드립니다." },
        { en: "Letters from other states get the general direction. If you need someone who works in that state, I'll say so.",
          ko: "다른 주에서 온 편지는 대응 방향까지 알려 드립니다. 그 주의 전문가가 필요한 건이면 그렇게 말씀드립니다." },
      ] },
  ],
  priceTitle: { en: "Pricing", ko: "비용" },
  one: {
    k: { en: "One letter", ko: "편지 1건" },
    lines: [
      { en: "One letter with all its pages. Letters from the same agency on the same matter and year, sent together, count as one.", ko: "편지 1통(모든 페이지). 같은 기관에서 같은 사안·같은 연도로 함께 온 편지는 1건입니다." },
      { en: `Written reply within ${REPLY_DAYS} business days of payment`, ko: `결제 후 ${REPLY_DAYS}영업일 안에 서면 회신` },
      CARD
        ? { en: "Paid by card through Stripe", ko: "카드 결제(Stripe)" }
        : { en: "I look at the letter first and email you how to pay by Zelle. Junk mail or a matter for an attorney, I tell you at no charge.", ko: "편지를 먼저 확인한 뒤 Zelle 결제 안내를 이메일로 보내 드립니다. 광고 우편이거나 변호사가 맡을 일이면 결제 없이 알려 드립니다." },
      { en: "Credited toward the fee if you hire me for the follow-up work within 30 days", ko: "30일 안에 후속 업무를 맡기시면 이 금액을 비용에서 빼 드립니다" },
    ],
  },
  monthly: {
    k: { en: "Every month, for businesses", ko: "사업체 월 관리" },
    price: { en: "Fixed monthly fee", ko: "월 고정 비용" },
    d: { en: "Send every letter as it arrives. I sort what matters from what doesn't, keep track of the deadlines, and review the important ones. The fee depends on the size of the business, so email me first.",
         ko: "오는 편지를 받는 대로 보내 주시면 중요한 것과 아닌 것을 가려 드리고, 기한을 챙기고, 중요한 편지는 검토해 드립니다. 비용은 사업체 규모에 따라 다르니 먼저 이메일로 문의해 주세요." },
    note: { en: "Monthly clients can add this to the work I already do for them.", ko: "이미 월 관리를 맡기신 고객은 기존 업무에 추가하실 수 있습니다." },
  },
  stepsTitle: { en: "How it works", ko: "진행 방식" },
  steps: [
    { t: UPLOADS ? { en: "Upload the letter", ko: "편지 올리기" } : { en: "Fill in the form", ko: "양식 작성" },
      d: UPLOADS
        ? { en: "Every page, front and back. Cover your SSN except the last four digits.", ko: "모든 페이지를 앞뒤로 올려 주세요. SSN은 끝 4자리만 남기고 가려 주세요." }
        : { en: "Fill in your name and email, then email me the letter.", ko: "성함과 이메일을 적고, 편지는 이메일로 보내 주세요." } },
    ...(CARD
      ? [{ t: { en: "Agree and pay", ko: "동의 후 결제" },
           d: { en: `Check the boxes and pay $${PRICE} by card.`, ko: `확인란에 체크하시고 카드로 $${PRICE}를 결제합니다.` } }]
      : [{ t: { en: "Agree and send", ko: "동의 후 보내기" },
           d: { en: "Check the boxes and send the request. Nothing is charged yet.", ko: "확인란에 체크하고 요청을 보내 주세요. 이 단계에서는 비용이 나가지 않습니다." } },
         { t: { en: "Pay by Zelle", ko: "Zelle 결제" },
           d: { en: `Within ${FIRST_LOOK_DAYS} business day I look at the letter and email you how to pay the $${PRICE} by Zelle. If it's junk mail or a matter for an attorney, I say so at no charge.`,
                ko: `${FIRST_LOOK_DAYS}영업일 안에 편지를 먼저 확인하고 $${PRICE} Zelle 결제 안내를 보내 드립니다. 광고 우편이거나 변호사가 맡을 일이면 결제 없이 그렇게 알려 드립니다.` } }]),
    { t: { en: "Get my reply", ko: "회신 받기" },
      d: { en: `By email within ${REPLY_DAYS} business days of payment.`, ko: `결제 후 ${REPLY_DAYS}영업일 안에 이메일로 보내 드립니다.` } },
    { t: { en: "Decide what's next", ko: "다음 단계 결정" },
      d: { en: "If you want me to handle it, I send a fixed quote. Nothing starts until you approve it and sign a power of attorney.",
           ko: "제가 맡아 처리하길 원하시면 고정 견적을 드립니다. 승인하시고 위임장에 서명하시기 전에는 아무것도 시작하지 않습니다." },
      x: { label: { en: "What I can't take on", ko: "제가 맡을 수 없는 일" },
           en: "Lawsuits, subpoenas and other legal matters, and work that needs a professional in another state. I tell you so plainly and point you to an attorney or someone local.",
           ko: "소송, 소환장 같은 법률 문제와 다른 주 현지 전문가가 필요한 일입니다. 이런 경우 그렇다고 분명히 말씀드리고, 변호사나 현지 전문가를 찾으시도록 안내해 드립니다." } },
  ],
  limitsTitle: { en: "Please read before you send", ko: "보내시기 전에 꼭 읽어 주세요" },
  limits: [
    { en: "This is an advisory review of the letter and documents you send. It is not a promise of any decision or outcome from the agency.",
      ko: "보내 주신 편지와 자료를 바탕으로 한 검토 의견(advisory review)입니다. 기관의 결정이나 특정 결과를 약속하는 것이 아닙니다." },
    { en: "I don't contact the agency or file anything for you unless you approve a separate quote and sign a power of attorney.",
      ko: "별도 견적에 동의하시고 위임장에 서명하시기 전에는 기관에 연락하거나 서류를 내지 않습니다." },
    { en: "Meeting the deadline on the letter is your responsibility. Send the letter as soon as it arrives. If the deadline is three business days away or less, call me before you pay.",
      ko: "편지의 기한을 지키는 책임은 편지를 받으신 분께 있습니다. 편지를 받는 즉시 보내 주세요. 기한이 3영업일 이내라면 결제 전에 먼저 전화 주세요." },
    { en: "My review relies on what you send. If pages or earlier letters are missing, the review can come out differently.",
      ko: "검토는 보내 주신 자료에 근거합니다. 빠진 페이지나 이전 편지가 있으면 검토 결과가 달라질 수 있습니다." },
    { en: "Legal matters such as lawsuits and subpoenas need an attorney. For those, I tell you what the letter is and the deadline.",
      ko: "소송, 소환장 같은 법률 문제는 변호사가 필요합니다. 이런 편지는 무슨 편지인지와 기한까지만 알려 드립니다." },
  ],
  faq: [
    { q: { en: "Is it safe to send my letter this way?", ko: "이렇게 편지를 보내도 안전한가요?" },
      a: UPLOADS
        ? { en: "The files go over an encrypted connection to private storage that only I can open. They are not sent by email. Please cover your SSN except the last four digits anyway.",
            ko: "파일은 암호화된 연결로 저만 열 수 있는 비공개 저장소에 올라갑니다. 이메일로 오가지 않습니다. 그래도 SSN은 끝 4자리만 남기고 가려 주세요." }
        : { en: "You email photos of the letter after sending the request. Cover your SSN except the last four digits, and any account numbers, before you send them.",
            ko: "요청을 보내신 뒤 편지 사진을 이메일로 보내 주시게 됩니다. 보내시기 전에 SSN은 끝 4자리만 남기고, 계좌번호는 가려 주세요." } },
    { q: { en: "What if the deadline is only a few days away?", ko: "기한이 며칠밖에 안 남았으면요?" },
      a: { en: `Call me at ${PHONE} before you pay. If I can't reply in time, I'll tell you so, and I'll tell you what you can do today to keep your options open.`,
           ko: `결제하시기 전에 ${PHONE}으로 먼저 전화 주세요. 기한 안에 회신이 어려우면 그렇다고 말씀드리고, 선택지를 지키기 위해 오늘 하실 수 있는 일을 알려 드리겠습니다.` } },
    { q: { en: "What if it turns out to be a lawsuit or junk mail?", ko: "알고 보니 소송 서류나 광고 우편이면요?" },
      a: CARD
        ? { en: "You still get a written reply: what it is, the deadline if there is one, and who should handle it. The fee covers that review.",
            ko: "그래도 무슨 편지인지, 기한이 있다면 언제인지, 누가 처리해야 하는지 서면으로 정리해 드립니다. 비용은 그 검토에 대한 것입니다." }
        : { en: "I look at every letter before sending payment instructions. If it's junk mail, or a lawsuit or subpoena that belongs with an attorney, I tell you that and the deadline, and there is no charge.",
            ko: "결제 안내를 보내기 전에 모든 편지를 먼저 확인합니다. 광고 우편이거나 변호사가 맡아야 할 소송·소환장이면 그 사실과 기한을 알려 드리고, 비용은 받지 않습니다." } },
    { q: { en: "What counts as one letter?", ko: "편지 1건은 어디까지인가요?" },
      a: CARD
        ? { en: "Letters from the same agency about the same matter and the same year, sent together, count as one. A different agency or a different year counts separately. If you send a large package, such as an audit report with its schedules or notices for several years, I tell you about any added fee before I start, and refund you in full if you'd rather not go ahead.",
            ko: "같은 기관에서 같은 사안·같은 연도로 온 편지를 함께 보내시면 1건입니다. 기관이 다르거나 연도가 다르면 각각 1건입니다. 세무조사 결과 보고서와 부속 명세서, 여러 해치 통지처럼 큰 묶음이면 시작하기 전에 추가 비용을 먼저 말씀드리고, 진행하지 않으시면 전액 환불해 드립니다." }
        : { en: "Letters from the same agency about the same matter and the same year, sent together, count as one. A different agency or a different year counts separately. If you send a large package, such as an audit report with its schedules or notices for several years, I tell you the fee before you pay.",
            ko: "같은 기관에서 같은 사안·같은 연도로 온 편지를 함께 보내시면 1건입니다. 기관이 다르거나 연도가 다르면 각각 1건입니다. 세무조사 결과 보고서와 부속 명세서, 여러 해치 통지처럼 큰 묶음이면 결제 전에 비용을 먼저 말씀드립니다." } },
    { q: { en: "Will you call the IRS for me?", ko: "IRS에 대신 전화해 주시나요?" },
      a: { en: `Not as part of the $${PRICE} review. If you want me to, I quote it first, and you sign a power of attorney (IRS Form 2848) so I can speak for you.`,
           ko: `$${PRICE} 검토에는 포함되지 않습니다. 원하시면 먼저 견적을 드리고, 위임장(IRS Form 2848)에 서명하시면 제가 대신 상대합니다.` } },
    { q: { en: "Do you review letters from other states?", ko: "다른 주에서 온 편지도 되나요?" },
      a: { en: "Yes. I'll tell you what the letter is, the deadline and the general direction. If the matter needs someone who works in that state, I'll tell you.",
           ko: "네. 무슨 편지인지, 기한, 대응 방향을 알려 드립니다. 그 주에서 일하는 전문가가 필요한 건이면 그렇게 말씀드리겠습니다." } },
    { q: CARD ? { en: "Can I get a refund?", ko: "환불이 되나요?" } : { en: "When do I pay?", ko: "결제는 언제 하나요?" },
      a: CARD
        ? { en: "If I can't review your letter, for example because of a conflict of interest, or because it can't be read and you can't send a clearer copy, I refund the fee in full. Once my reply has gone out, the fee isn't refundable.",
            ko: "제가 검토할 수 없는 경우, 예를 들어 이해 충돌이 있거나 글자를 읽을 수 없는데 더 선명한 사본을 받을 수 없는 경우에는 전액 환불해 드립니다. 회신을 보내 드린 뒤에는 환불되지 않습니다." }
        : { en: "You only pay after I've looked at the letter and told you I can review it. If something comes up after that, such as a conflict of interest, I refund the fee in full. Once my reply has gone out, the fee isn't refundable.",
            ko: "편지를 먼저 보고 검토할 수 있다고 말씀드린 뒤에만 결제하시게 됩니다. 그 뒤에 이해 충돌 같은 사정이 생기면 전액 환불해 드립니다. 회신을 보내 드린 뒤에는 환불되지 않습니다." } },
  ],
};

// Form draft kept outside the component, so typing (and picked files) survive a re-mount.
const EMPTY = { name: "", business: "", email: "", phone: "", replyLang: "", notes: "", c1: false, c2: false, c3: false };
let draft = { ...EMPTY };
let draftFiles = [];

function newRef() {
  const d = new Date();
  const ymd = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const buf = new Uint32Array(6);
  window.crypto.getRandomValues(buf);
  return `LR-${ymd}-${Array.from(buf, (n) => chars[n % chars.length]).join("")}`;
}

const EXT_TYPES = { pdf: "application/pdf", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", heic: "image/heic", heif: "image/heif", webp: "image/webp", gif: "image/gif", tif: "image/tiff", tiff: "image/tiff" };
function fileType(f) {
  if (f.type) return f.type;
  const ext = (f.name.split(".").pop() || "").toLowerCase();
  return EXT_TYPES[ext] || "";
}
const okType = (t) => t === "application/pdf" || t.startsWith("image/");
const safeName = (n) => n.replace(/[^\w.-]+/g, "_").slice(-80);

async function uploadAll(ref, files, info, onProgress) {
  const [{ initializeApp, getApps }, { getStorage, ref: storageRef, uploadBytes }] = await Promise.all([
    import("firebase/app"),
    import("firebase/storage"),
  ]);
  const app = getApps().find((a) => a.name === "letter-review") || initializeApp(FIREBASE_CONFIG, "letter-review");
  const storage = getStorage(app);
  let done = 0;
  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    const name = `${String(i + 1).padStart(2, "0")}-${safeName(f.name)}`;
    await uploadBytes(storageRef(storage, `letter-review/${ref}/${name}`), f, { contentType: fileType(f) });
    onProgress(++done);
  }
  const blob = new Blob([JSON.stringify(info, null, 2)], { type: "application/json" });
  await uploadBytes(storageRef(storage, `letter-review/${ref}/request.json`), blob, { contentType: "application/json" });
}

function doneMessage(d, ko) {
  const to = d.email || (ko ? "적어 주신 이메일" : "the address you gave");
  const emailLetter = ko
    ? `편지의 모든 페이지 사진을 제목에 ${d.ref || "접수번호"}를 넣어 ${MAIL}으로 보내 주세요. SSN은 끝 4자리만 남기고, 계좌번호는 가려 주세요. `
    : `Please email photos of every page of the letter to ${MAIL} with ${d.ref || "your reference number"} in the subject line. Cover your SSN except the last four digits, and any account numbers. `;
  if (d.pay === "invoice") {
    return ko
      ? `${d.mode === "email" ? emailLetter : ""}${FIRST_LOOK_DAYS}영업일 안에 편지를 먼저 확인하고 Zelle 결제 안내를 ${to}으로 보내 드립니다. 결제가 확인된 날부터 ${REPLY_DAYS}영업일 안에 회신드리겠습니다. 기한이 가까운 편지라면 ${PHONE}으로 전화 주세요.`
      : `${d.mode === "email" ? emailLetter : ""}Within ${FIRST_LOOK_DAYS} business day I'll look at the letter and email Zelle payment instructions to ${to}. My reply comes within ${REPLY_DAYS} business days after payment. If the deadline is close, call me at ${PHONE}.`;
  }
  if (!d.ref) {
    return ko
      ? `결제 영수증의 이메일 주소로 ${REPLY_DAYS}영업일 안에 회신드리겠습니다. 궁금한 점은 ${MAIL}으로 보내 주세요.`
      : `I'll reply to the email on your payment receipt within ${REPLY_DAYS} business days. Questions can go to ${MAIL}.`;
  }
  if (d.mode === "email") {
    return ko
      ? `${emailLetter}편지를 받은 날부터 ${REPLY_DAYS}영업일 안에 회신드리겠습니다.`
      : `${emailLetter}I'll reply within ${REPLY_DAYS} business days of receiving it.`;
  }
  return ko
    ? `${REPLY_DAYS}영업일 안에 ${to}으로 회신드리겠습니다. 기한이 가까운 편지라면 ${PHONE}으로 전화 주세요.`
    : `I'll email my reply to ${to} within ${REPLY_DAYS} business days. If the deadline is close, call me at ${PHONE}.`;
}

function formIntro(ko) {
  const first = UPLOADS
    ? (ko ? "모든 페이지를 올리고 확인란에 체크하신 뒤, " : "Upload every page, check the boxes, then ")
    : (ko ? "양식을 작성하고 확인란에 체크하신 뒤, " : "Fill this in, check the boxes, then ");
  const pay = CARD
    ? (ko ? `다음 화면에서 카드로 $${PRICE}를 결제합니다.` : `pay $${PRICE} by card on the next screen.`)
    : (ko ? `보내 주세요. 편지를 먼저 확인하고 $${PRICE} Zelle 결제 안내를 이메일로 보내 드립니다.` : `send it. I look at the letter first and email you how to pay the $${PRICE} by Zelle.`);
  const letter = UPLOADS ? "" : (ko ? " 편지는 접수 후 이메일로 보내 주시면 됩니다." : " You'll email me the letter afterward.");
  return first + pay + letter;
}

export default function LetterReviewPage({ lang, colors, fonts }) {
  const ko = lang === "ko";
  const tx = (o) => (o ? (ko ? o.ko : o.en) : "");
  const [fd, setFd] = useState(() => ({ ...draft }));
  const [files, setFiles] = useState(() => draftFiles.slice());
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(null); // { done, total }
  const [done, setDone] = useState(null);         // { ref, email, mode, pay } once the request is in
  const [isLocal, setIsLocal] = useState(false);

  useEffect(() => {
    setIsLocal(/^(localhost|127\.|192\.168\.)/.test(window.location.hostname));
    const q = new URLSearchParams(window.location.search);
    if (q.get("paid") !== "1") return;
    let saved = null;
    try { saved = JSON.parse(window.sessionStorage.getItem("dk_lr") || "null"); } catch (e) { saved = null; }
    // Stripe returns to one fixed address: reopen at the Korean address if the request was made in Korean.
    if (saved && saved.lang === "ko" && lang !== "ko") {
      q.delete("lang");
      window.location.replace(`/ko${window.location.pathname}?${q.toString()}`);
      return;
    }
    setDone({ ...(saved || { ref: null }), pay: "card" });
    draft = { ...EMPTY };
    draftFiles = [];
    window.scrollTo(0, 0);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const set = (k, v) => {
    setErr("");
    setFd((prev) => { const next = { ...prev, [k]: v }; draft = next; return next; });
  };
  const setFileList = (list) => { draftFiles = list; setFiles(list); };

  const addFiles = (picked) => {
    setErr("");
    const next = files.slice();
    for (const f of Array.from(picked || [])) {
      if (!okType(fileType(f))) { setErr(ko ? `${f.name}: 사진이나 PDF만 올릴 수 있습니다.` : `${f.name}: photos or PDF only.`); continue; }
      if (f.size > MAX_MB * 1024 * 1024) { setErr(ko ? `${f.name}: ${MAX_MB}MB를 넘습니다.` : `${f.name} is over ${MAX_MB} MB.`); continue; }
      if (next.some((x) => x.name === f.name && x.size === f.size)) continue;
      if (next.length >= MAX_FILES) { setErr(ko ? `파일은 ${MAX_FILES}개까지 올릴 수 있습니다.` : `Up to ${MAX_FILES} files.`); break; }
      next.push(f);
    }
    setFileList(next);
  };

  const replyLang = fd.replyLang || (ko ? "ko" : "en");

  const goForm = () => {
    const el = document.getElementById("lr-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const submit = async () => {
    const missing = [];
    if (!fd.name.trim()) missing.push(ko ? "성함" : "name");
    if (!/^\S+@\S+\.\S+$/.test(fd.email.trim())) missing.push(ko ? "이메일" : "email");
    if (UPLOADS && files.length === 0) missing.push(ko ? "편지 파일" : "the letter");
    if (!fd.c1 || !fd.c2 || !fd.c3) missing.push(ko ? "확인란 체크" : "every checkbox");
    if (missing.length) {
      setErr(ko ? `다음을 확인해 주세요: ${missing.join(", ")}` : `Please add ${missing.join(", ")}.`);
      return;
    }
    setBusy(true);
    setErr("");
    const ref = newRef();
    const consents = {
      advisoryReview: true,
      deadlineResponsibility: true,
      terms: TERMS_VERSION,
      agreedAt: new Date().toISOString(),
      pageLanguage: lang,
    };
    const info = {
      ref,
      name: fd.name.trim(),
      business: fd.business.trim(),
      email: fd.email.trim(),
      phone: fd.phone.trim(),
      replyLanguage: replyLang === "ko" ? "Korean" : "English",
      notes: fd.notes.trim(),
      files: files.map((f) => f.name),
      fee: `$${PRICE}${LR_LAUNCH ? " (launch price)" : ""}`,
      delivery: UPLOADS ? "uploaded" : "client will email the letter",
      consents,
    };
    try {
      if (UPLOADS) {
        setProgress({ done: 0, total: files.length });
        await uploadAll(ref, files, info, (done) => setProgress({ done, total: files.length }));
      }
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Letter review ${ref} · $${PRICE}`,
          ...info,
          files: `${files.length} file(s)`,
          consents: `Advisory review and deadline terms agreed (terms ${TERMS_VERSION}) at ${consents.agreedAt}`,
          page: "/services/letter-review",
        }),
      });
      // With uploads, request.json is already stored, so a failed notice email is not fatal.
      if (!res.ok && !UPLOADS) throw new Error("notify failed");
      const mode = UPLOADS ? "upload" : "email";
      if (!CARD) {
        // No card payment on the site: the request is in, and payment instructions go out by email.
        draft = { ...EMPTY };
        draftFiles = [];
        setFd({ ...EMPTY });
        setFiles([]);
        setBusy(false);
        setProgress(null);
        setDone({ ref, email: info.email, mode, pay: "invoice" });
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      try { window.sessionStorage.setItem("dk_lr", JSON.stringify({ ref, lang, email: info.email, mode })); } catch (e) { /* private mode */ }
      const url = new URL(STRIPE_LINK);
      url.searchParams.set("client_reference_id", ref);
      url.searchParams.set("prefilled_email", info.email);
      window.location.assign(url.toString());
    } catch (e) {
      setBusy(false);
      setProgress(null);
      setErr(ko
        ? `전송되지 않았습니다. 다시 시도해 주시거나 ${MAIL}으로 이메일, ${PHONE}으로 전화 주세요.`
        : `That didn't go through. Please try again, or email ${MAIL} or call ${PHONE}.`);
    }
  };

  const check = (k, label) => (
    <label className="lr-check">
      <input type="checkbox" checked={!!fd[k]} onChange={(e) => set(k, e.target.checked)} />
      <span>{label}</span>
    </label>
  );

  const inStyle = {
    width: "100%", padding: "13px 14px", border: `1px solid ${colors.lightGray}`, borderRadius: 4,
    fontSize: 15, fontFamily: fonts.sans, color: colors.navy, background: "#fff", boxSizing: "border-box",
  };

  return (
    <div className="lr" data-ko={ko ? "1" : "0"}>
      <style>{`
        .lr { --navy:${colors.navy}; --gold:${colors.gold}; }
        .lr[data-ko="1"] { word-break: keep-all; overflow-wrap: anywhere; }
        .lr-hero { background: linear-gradient(165deg, ${colors.navy} 0%, #24324a 100%); color:#fff;
          padding: clamp(120px, 15vw, 160px) clamp(16px, 5vw, 40px) clamp(56px, 7vw, 80px); }
        .lr-in { max-width: 1040px; margin: 0 auto; }
        .lr-eyebrow { font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: ${colors.lightGold}; font-weight: 600; margin-bottom: 18px; }
        .lr-h1 { font-family: ${fonts.display}; font-weight: 400; font-size: clamp(32px, 5.4vw, 54px); line-height: 1.12; margin: 0 0 20px; max-width: 18ch; }
        .lr[data-ko="1"] .lr-h1 { font-family: ${fonts.sans}; font-weight: 700; letter-spacing: -0.5px; max-width: 20ch; }
        .lr-lede { font-size: clamp(16px, 1.9vw, 19px); line-height: 1.7; color: #ffffffcc; max-width: 62ch; margin: 0 0 22px; }
        .lr-price { font-size: 15.5px; color: ${colors.lightGold}; font-weight: 600; margin: 0 0 26px; }
        .lr-cta { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
        .lr-btn { display: inline-block; text-decoration: none; cursor: pointer; border: 0; font-family: ${fonts.sans};
          font-size: 15px; font-weight: 700; padding: 15px 26px; border-radius: 3px; }
        .lr-btn:disabled { opacity: .6; cursor: default; }
        .lr-btn-gold { background: linear-gradient(135deg, ${colors.gold}, ${colors.lightGold}); color: ${colors.darkNavy}; }
        .lr-btn-line { background: transparent; color: #fff; border: 1px solid #ffffff66; }
        .lr-btn-navy { background: ${colors.navy}; color: #fff; }
        .lr-mailnote { margin: 16px 0 0; font-size: 14px; line-height: 1.6; color: #ffffffa6; max-width: 62ch; }
        .lr-paid { background: #fff; color: ${colors.navy}; border-left: 4px solid ${colors.gold}; padding: 20px 22px; margin: 0 0 30px; max-width: 720px; border-radius: 3px; }
        .lr-paid b { display: block; font-size: 17px; margin-bottom: 6px; }
        .lr-paid p { margin: 0; font-size: 15px; line-height: 1.7; color: #374151; }
        .lr-paid code { font-family: ui-monospace, Menlo, Consolas, monospace; font-weight: 700; color: ${colors.navy}; }
        .lr-sec { padding: clamp(48px, 7vw, 80px) clamp(16px, 5vw, 40px); }
        .lr-sec.alt { background: #F6F4F0; }
        .lr-h2 { font-family: ${fonts.display}; font-weight: 400; font-size: clamp(26px, 3.4vw, 36px); color: ${colors.navy}; margin: 0 0 28px; }
        .lr[data-ko="1"] .lr-h2 { font-family: ${fonts.sans}; font-weight: 700; }
        .lr-note { background: #fff; border: 1px solid ${colors.lightGray}; border-left: 4px solid ${colors.gold}; padding: 22px 24px; }
        .lr-note h3 { font-size: 16px; color: ${colors.navy}; margin: 0 0 12px; }
        .lr-note ul { margin: 0; padding-left: 20px; }
        .lr-note li { font-size: 15.5px; line-height: 1.7; color: #374151; margin-bottom: 8px; }
        .lr-note .lr-foot { margin: 6px 0 0; font-size: 14.5px; color: ${colors.gray}; }
        .lr-grid { display: grid; grid-template-columns: 1fr; gap: 16px; }
        @media (min-width: 600px) { .lr-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1000px) { .lr-grid { grid-template-columns: repeat(3, 1fr); } }
        .lr-card { background: #fff; border: 1px solid ${colors.lightGray}; border-top: 3px solid ${colors.navy}; padding: 22px 22px 20px; }
        .lr-card h3 { font-size: 16px; color: ${colors.navy}; margin: 0 0 8px; }
        .lr-card p { font-size: 14.5px; line-height: 1.7; color: ${colors.gray}; margin: 0; }
        .lr-types { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr; column-gap: 40px; }
        @media (min-width: 760px) { .lr-types { grid-template-columns: 1fr 1fr; } }
        .lr-guides { margin: 18px 0 0; font-size: 15px; line-height: 1.6; color: #374151; }
        .lr-guides a { color: ${colors.navy}; font-weight: 600; }
        .lr-types li { padding: 14px 0; border-top: 1px solid ${colors.lightGray}; font-size: 15px; line-height: 1.6; color: #374151; }
        .lr-types b { display: block; color: ${colors.navy}; font-size: 15px; margin-bottom: 2px; }
        .lr-scope { display: grid; grid-template-columns: 1fr; gap: 16px; }
        @media (min-width: 900px) { .lr-scope { grid-template-columns: repeat(3, 1fr); } }
        .lr-scope > div { background: #fff; border: 1px solid ${colors.lightGray}; padding: 22px 22px 14px; border-radius: 3px; }
        .lr-scope h3 { font-size: 15px; color: ${colors.navy}; margin: 0 0 12px; padding-bottom: 10px; border-bottom: 2px solid ${colors.lightGray}; }
        .lr-scope [data-k="in"] h3 { border-bottom-color: ${colors.gold}; }
        .lr-scope [data-k="out"] { background: transparent; border-style: dashed; }
        .lr-scope ul { margin: 0; padding-left: 18px; }
        .lr-scope li { font-size: 14.5px; line-height: 1.65; color: #374151; margin-bottom: 8px; }
        .lr-prices { display: grid; grid-template-columns: 1fr; gap: 16px; }
        @media (min-width: 760px) { .lr-prices { grid-template-columns: 1fr 1fr; } }
        .lr-pcard { background: #fff; border: 1px solid ${colors.lightGray}; border-top: 3px solid ${colors.gold}; padding: 26px 24px 24px; display: flex; flex-direction: column; }
        .lr-pcard .k { font-size: 12px; letter-spacing: 2.5px; text-transform: uppercase; color: ${colors.gold}; font-weight: 700; }
        .lr-pcard .p { font-family: ${fonts.display}; font-size: 40px; color: ${colors.navy}; margin: 6px 0 14px; line-height: 1.1; }
        .lr[data-ko="1"] .lr-pcard .p { font-family: ${fonts.sans}; font-weight: 700; font-size: 32px; }
        .lr-pcard .lr-launch { display: inline-block; align-self: flex-start; margin: -6px 0 14px; font-size: 13px; font-weight: 700; color: ${colors.navy}; background: ${colors.lightGold}40; padding: 5px 10px; border-radius: 3px; }
        .lr-pcard ul { margin: 0 0 20px; padding-left: 18px; }
        .lr-pcard li, .lr-pcard p { font-size: 14.5px; line-height: 1.65; color: #374151; margin: 0 0 8px; }
        .lr-pcard .lr-btn { margin-top: auto; align-self: flex-start; padding: 12px 22px; font-size: 14.5px; }
        .lr-steps { counter-reset: s; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr; gap: 4px; }
        @media (min-width: 821px) { .lr-steps { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 36px 40px; } .lr-steps li { padding-bottom: 0 !important; } }
        .lr-steps li { position: relative; padding: 0 0 20px 52px; }
        .lr-steps li::before { counter-increment: s; content: counter(s); position: absolute; left: 0; top: 0;
          width: 36px; height: 36px; border-radius: 50%; background: ${colors.navy}; color: #fff;
          display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 15px; }
        .lr-steps b { display: block; color: ${colors.navy}; font-size: 16px; margin-bottom: 4px; }
        .lr-steps span { font-size: 14.5px; line-height: 1.7; color: ${colors.gray}; }
        .lr-steps .lr-x { display: block; margin-top: 10px; padding: 10px 12px; background: #fff; border: 1px dashed #c9c3b8; border-radius: 3px; font-size: 14px; line-height: 1.65; color: #374151; }
        .lr-steps .lr-x strong { display: block; color: #8A3B12; font-size: 13.5px; margin-bottom: 3px; }
        .lr-limits { background: #fff; border: 1px solid ${colors.lightGray}; border-left: 4px solid ${colors.navy}; padding: 24px 26px 18px; }
        .lr-limits ol { margin: 0 0 12px; padding-left: 20px; }
        .lr-limits li { font-size: 15px; line-height: 1.7; color: #374151; margin-bottom: 8px; }
        .lr-limits a { font-size: 14.5px; font-weight: 700; color: ${colors.navy}; }
        .lr-faq details { border-bottom: 1px solid ${colors.lightGray}; padding: 16px 0; }
        .lr-faq summary { cursor: pointer; font-weight: 600; color: ${colors.navy}; font-size: 16px; line-height: 1.5; }
        .lr-faq p { margin: 10px 0 0; font-size: 15px; line-height: 1.75; color: #374151; }
        #lr-form { scroll-margin-top: 80px; }
        .lr-formwrap { display: grid; grid-template-columns: 1fr; gap: 32px; align-items: start; }
        @media (min-width: 900px) { .lr-formwrap { grid-template-columns: 0.8fr 1.2fr; gap: 48px; } }
        .lr-form { background: #fff; border: 1px solid ${colors.lightGray}; border-radius: 4px; padding: clamp(22px, 4vw, 40px); box-shadow: 0 4px 24px rgba(0,0,0,0.04); }
        .lr-row { display: grid; grid-template-columns: 1fr; gap: 16px; margin-bottom: 16px; }
        @media (min-width: 600px) { .lr-row.two { grid-template-columns: 1fr 1fr; } }
        .lr-lbl { display: block; font-size: 12px; letter-spacing: 1.2px; text-transform: uppercase; color: ${colors.gray}; margin-bottom: 7px; font-weight: 600; }
        .lr[data-ko="1"] .lr-lbl { letter-spacing: 0; text-transform: none; font-size: 13.5px; }
        .lr-req { color: #B4532A; }
        .lr-hint { font-size: 13px; color: ${colors.gray}; line-height: 1.55; margin: 6px 0 0; }
        .lr-radio { display: flex; gap: 18px; flex-wrap: wrap; font-size: 15px; color: ${colors.navy}; padding-top: 4px; }
        .lr-radio label { display: inline-flex; gap: 7px; align-items: center; cursor: pointer; }
        .lr-drop { border: 1.5px dashed ${colors.gold}; background: #FBF9F6; border-radius: 4px; padding: 18px; text-align: center; }
        .lr-drop label { display: inline-block; cursor: pointer; font-weight: 700; color: ${colors.navy}; border-bottom: 1px solid ${colors.navy}55; font-size: 15px; }
        .lr-drop input { position: absolute; width: 1px; height: 1px; opacity: 0; }
        .lr-files { list-style: none; margin: 10px 0 0; padding: 0; }
        .lr-files li { display: flex; justify-content: space-between; gap: 10px; align-items: center; font-size: 14px; color: #374151; padding: 8px 0; border-bottom: 1px solid ${colors.lightGray}; }
        .lr-files button { border: 0; background: none; color: #B4532A; cursor: pointer; font-size: 13px; font-weight: 600; }
        .lr-check { display: flex; gap: 10px; align-items: flex-start; font-size: 14.5px; line-height: 1.6; color: #374151; margin: 0 0 12px; cursor: pointer; }
        .lr-check input { margin-top: 4px; width: 17px; height: 17px; flex: 0 0 auto; accent-color: ${colors.navy}; }
        .lr-check a { color: ${colors.navy}; font-weight: 700; }
        .lr-err { color: #B42318; font-size: 14px; margin: 4px 0 12px; line-height: 1.55; }
        .lr-small { font-size: 12.5px; color: ${colors.gray}; line-height: 1.6; margin-top: 12px; }
        .lr-admin { background: #EEF2FF; border: 1px solid #A5B4FC; color: #3730A3; font-size: 13px; padding: 10px 12px; border-radius: 4px; margin-bottom: 16px; line-height: 1.5; }
        @media (max-width: 820px) { .lr-cta .lr-btn { flex: 1 1 auto; text-align: center; } }
      `}</style>

      <header className="lr-hero">
        <div className="lr-in">
          {done && (
            <div className="lr-paid" role="status">
              <b>{ko ? "접수되었습니다. 감사합니다." : "Thank you. Your request is in."}</b>
              <p>
                {done.ref && <>{ko ? "접수번호는 " : "Your reference number is "}<code>{done.ref}</code>{ko ? "입니다. " : ". "}</>}
                {doneMessage(done, ko)}
              </p>
            </div>
          )}
          <div className="lr-eyebrow">{tx(C.eyebrow)}</div>
          <h1 className="lr-h1">{tx(C.h1)}</h1>
          <p className="lr-lede">{tx(C.lede)}</p>
          <p className="lr-price">{tx(C.priceLine)}</p>
          <div className="lr-cta">
            <button type="button" className="lr-btn lr-btn-gold" onClick={goForm}>{ko ? "편지 보내기" : "Send a letter"}</button>
            <a className="lr-btn lr-btn-line" href={TEL}>{ko ? `전화 ${PHONE}` : `Call ${PHONE}`}</a>
          </div>
          <p className="lr-mailnote">{tx(C.freeNote)}</p>
        </div>
      </header>

      <section className="lr-sec alt">
        <div className="lr-in lr-note">
          <h3>{tx(C.deadlines.title)}</h3>
          <ul>{C.deadlines.items.map((it, i) => <li key={i}>{tx(it)}</li>)}</ul>
          <p className="lr-foot">{tx(C.deadlines.foot)}</p>
        </div>
      </section>

      <section className="lr-sec">
        <div className="lr-in">
          <h2 className="lr-h2">{tx(C.getTitle)}</h2>
          <div className="lr-grid">
            {C.get.map((c, i) => (
              <div className="lr-card" key={i}><h3>{tx(c.t)}</h3><p>{tx(c.d)}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="lr-sec alt">
        <div className="lr-in">
          <h2 className="lr-h2">{tx(C.typesTitle)}</h2>
          <ul className="lr-types">
            {C.types.map((g, i) => <li key={i}><b>{tx(g.t)}</b>{tx(g.d)}</li>)}
          </ul>
          <p className="lr-guides">{ko
            ? <>IRS, FTB, CDTFA에서 자주 오는 편지는 <a href="/ko/notices">통지서별 안내</a>에서 먼저 확인해 보실 수 있습니다.</>
            : <>For common IRS, FTB and CDTFA letters, the <a href="/notices">notice guides</a> explain each one.</>}</p>
        </div>
      </section>

      <section className="lr-sec">
        <div className="lr-in">
          <h2 className="lr-h2">{tx(C.scopeTitle)}</h2>
          <div className="lr-scope">
            {C.scope.map((s) => (
              <div key={s.k} data-k={s.k}>
                <h3>{tx(s.t)}</h3>
                <ul>{s.items.map((it, i) => <li key={i}>{tx(it)}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lr-sec alt">
        <div className="lr-in">
          <h2 className="lr-h2">{tx(C.priceTitle)}</h2>
          <div className="lr-prices">
            <div className="lr-pcard">
              <span className="k">{tx(C.one.k)}</span>
              <span className="p">${PRICE}</span>
              {LR_LAUNCH && <span className="lr-launch">{ko ? `오픈 기념 가격, ${UNTIL.ko} 요청분까지 (이후 $${LR_PRICE})` : `Launch price for requests through ${UNTIL.en} ($${LR_PRICE} after that)`}</span>}
              <ul>{C.one.lines.map((l, i) => <li key={i}>{tx(l)}</li>)}</ul>
              <button type="button" className="lr-btn lr-btn-navy" onClick={goForm}>{ko ? "편지 보내기" : "Send a letter"}</button>
            </div>
            <div className="lr-pcard">
              <span className="k">{tx(C.monthly.k)}</span>
              <span className="p">{tx(C.monthly.price)}</span>
              <p>{tx(C.monthly.d)}</p>
              <p style={{ color: colors.gray }}>{tx(C.monthly.note)}</p>
              <a className="lr-btn lr-btn-navy" href={`mailto:${MAIL}?subject=${encodeURIComponent(ko ? "월 우편물 관리 문의" : "Monthly letter review")}`}>
                {ko ? "이메일로 문의하기" : "Email me about it"}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="lr-sec">
        <div className="lr-in">
          <h2 className="lr-h2">{tx(C.stepsTitle)}</h2>
          <ol className="lr-steps">
            {C.steps.map((s, i) => (
              <li key={i}>
                <b>{tx(s.t)}</b><span>{tx(s.d)}</span>
                {s.x && <span className="lr-x"><strong>{tx(s.x.label)}</strong>{tx(s.x)}</span>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="lr-sec alt" id="lr-form">
        <div className="lr-in lr-formwrap">
          <div>
            <h2 className="lr-h2">{tx(C.limitsTitle)}</h2>
            <div className="lr-limits">
              <ol>{C.limits.map((l, i) => <li key={i}>{tx(l)}</li>)}</ol>
              <a href={`${TERMS_URL}${ko ? "#ko" : ""}`} target="_blank" rel="noopener noreferrer">{ko ? "전체 약관 보기 →" : "Read the full terms →"}</a>
            </div>
          </div>

          <div className="lr-form">
            {isLocal && (!CARD || !UPLOADS) && (
              <div className="lr-admin">
                Setup (shown on localhost only): {!CARD && `${LR_LAUNCH ? "STRIPE_PAYMENT_LINK_LAUNCH" : "STRIPE_PAYMENT_LINK"} is empty, so requests come in without card payment and you email Zelle payment instructions. `}
                {!UPLOADS && "FIREBASE_CONFIG is null, so there is no upload box and clients email the letter."}
              </div>
            )}
            <h2 className="lr-h2" style={{ marginBottom: 8 }}>{ko ? "편지 보내기" : "Send your letter"}</h2>
            <p className="lr-hint" style={{ margin: "0 0 22px", fontSize: 14.5 }}>
              {formIntro(ko)}
            </p>

            <div className="lr-row two">
              <div>
                <label className="lr-lbl" htmlFor="lr-name">{ko ? "성함" : "Name"} <span className="lr-req">*</span></label>
                <input id="lr-name" style={inStyle} value={fd.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" />
              </div>
              <div>
                <label className="lr-lbl" htmlFor="lr-biz">{ko ? "사업체 이름 (있다면)" : "Business name, if any"}</label>
                <input id="lr-biz" style={inStyle} value={fd.business} onChange={(e) => set("business", e.target.value)} autoComplete="organization" />
              </div>
            </div>
            <div className="lr-row two">
              <div>
                <label className="lr-lbl" htmlFor="lr-email">{ko ? "이메일 (회신 받을 주소)" : "Email (my reply goes here)"} <span className="lr-req">*</span></label>
                <input id="lr-email" type="email" style={inStyle} value={fd.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" />
              </div>
              <div>
                <label className="lr-lbl" htmlFor="lr-phone">{ko ? "전화번호" : "Phone"}</label>
                <input id="lr-phone" type="tel" style={inStyle} value={fd.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" />
              </div>
            </div>
            <div className="lr-row">
              <div>
                <span className="lr-lbl">{ko ? "회신 언어" : "Reply in"}</span>
                <div className="lr-radio">
                  <label><input type="radio" name="lr-lang" checked={replyLang === "ko"} onChange={() => set("replyLang", "ko")} /> 한국어</label>
                  <label><input type="radio" name="lr-lang" checked={replyLang === "en"} onChange={() => set("replyLang", "en")} /> English</label>
                </div>
              </div>
            </div>

            {UPLOADS && (
              <div className="lr-row">
                <div>
                  <span className="lr-lbl">{ko ? "편지 페이지 (사진 또는 PDF)" : "Letter pages (photos or PDF)"} <span className="lr-req">*</span></span>
                  <div className="lr-drop"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}>
                    <label>
                      <input type="file" multiple accept="image/*,application/pdf,.heic,.heif" onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
                      {ko ? "파일 선택 또는 사진 찍기" : "Choose files or take photos"}
                    </label>
                    <p className="lr-hint">{ko
                      ? `최대 ${MAX_FILES}개, 파일당 ${MAX_MB}MB. 모든 페이지를 앞뒤로 올려 주세요. SSN은 끝 4자리만 남기고 가려 주세요.`
                      : `Up to ${MAX_FILES} files, ${MAX_MB} MB each. Every page, front and back. Cover your SSN except the last four digits.`}</p>
                  </div>
                  {files.length > 0 && (
                    <ul className="lr-files">
                      {files.map((f, i) => (
                        <li key={`${f.name}-${i}`}>
                          <span>{i + 1}. {f.name} <span style={{ color: colors.gray }}>({Math.max(1, Math.round(f.size / 1024))} KB)</span></span>
                          <button type="button" onClick={() => setFileList(files.filter((_, j) => j !== i))}>{ko ? "삭제" : "Remove"}</button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}

            <div className="lr-row">
              <div>
                <label className="lr-lbl" htmlFor="lr-notes">{ko ? "알려 주실 내용 (선택)" : "Anything I should know (optional)"}</label>
                <textarea id="lr-notes" rows={4} style={{ ...inStyle, resize: "vertical" }} value={fd.notes} onChange={(e) => set("notes", e.target.value)}
                  placeholder={ko ? "무슨 일이 있었는지, 이미 하신 조치, 이전에 받은 편지 등. 여기에는 SSN을 적지 마세요." : "What happened, what you already did, earlier letters. Please don't type SSNs here."} />
              </div>
            </div>

            {check("c1", ko
              ? "보내는 자료만을 바탕으로 한 검토 의견이며, 기관에 대한 대리나 특정 결과의 약속이 아니라는 점, 그리고 소송·소환장 같은 법률 문제는 변호사 상담이 필요하다는 점을 이해합니다."
              : "I understand this is an advisory review based only on what I send. It is not representation before any agency or a promise of any outcome, and legal matters such as lawsuits and subpoenas need an attorney.")}
            {check("c2", ko
              ? `편지의 기한을 지킬 책임은 저에게 있으며, 회신은 결제 후 ${REPLY_DAYS}영업일 이내에 이메일로 받는다는 점을 이해합니다.`
              : `I understand that meeting the deadline on the letter is my responsibility, and that the reply comes by email within ${REPLY_DAYS} business days after payment.`)}
            {check("c3", <>{ko ? "" : "I have read and agree to the "}<a href={`${TERMS_URL}${ko ? "#ko" : ""}`} target="_blank" rel="noopener noreferrer">{ko ? "약관" : "terms"}</a>{ko ? "을 읽었고 동의합니다." : "."}</>)}

            {err && <p className="lr-err" role="alert">{err}</p>}
            <button type="button" className="lr-btn lr-btn-gold" style={{ width: "100%", marginTop: 6 }} onClick={submit} disabled={busy}>
              {busy
                ? (progress && progress.done < progress.total
                    ? (ko ? `올리는 중 ${progress.done}/${progress.total}` : `Uploading ${progress.done} of ${progress.total}`)
                    : CARD ? (ko ? "결제 화면으로 이동 중" : "Opening payment") : (ko ? "보내는 중" : "Sending"))
                : CARD ? (ko ? `결제로 이동 ($${PRICE})` : `Continue to payment ($${PRICE})`) : (ko ? "요청 보내기" : "Send request")}
            </button>
            <p className="lr-small">{CARD
              ? (ko ? "결제는 Stripe에서 처리되며, 카드 번호는 이 사이트에 저장되지 않습니다." : "Payment is handled by Stripe. Your card number never reaches this site.")
              : (ko ? "지금은 비용이 나가지 않습니다. 결제가 확인되면 검토를 시작합니다." : "Nothing is charged now. The review starts once payment is in.")}</p>
          </div>
        </div>
      </section>

      <section className="lr-sec">
        <div className="lr-in lr-faq">
          <h2 className="lr-h2">{ko ? "자주 묻는 질문" : "Questions people ask"}</h2>
          {C.faq.map((f, i) => (
            <details key={i}><summary>{tx(f.q)}</summary><p>{tx(f.a)}</p></details>
          ))}
          <p className="lr-small" style={{ marginTop: 28 }}>
            {ko
              ? "이 페이지는 서비스 안내이며, 개별 상황에 대한 세무 조언이 아닙니다."
              : "This page describes the service. It is not tax advice for your situation."}
          </p>
        </div>
      </section>

      <ReviewsSection lang={lang} />
    </div>
  );
}
