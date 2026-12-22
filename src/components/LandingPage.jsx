/* ============================================================
   Landing pages for ads and search
     /bookkeeping-payroll                business monthly books, payroll, tax
     /industries/korean-bbq-franchise    Korean BBQ, franchise, multi-location restaurants
     /services/irs-ftb-notice-response   IRS / FTB / EDD / CDTFA letters
     /services/cdtfa-sales-tax           California sales and use tax
     /services/payroll-tax               payroll and payroll tax filings
     /services/california-software-tax   software and SaaS sales tax from Jan 1, 2027 (SB 122)
     /services/foreign-accounts-fbar     FBAR, unreported Korean accounts, Streamlined, Form 3520
   (Old addresses /restaurant-tax, /irs-ftb-letter, /svc_3 and /svc_10 redirect here, see vercel.json.)
   Copy lives in LANDINGS below. To show a starting price later,
   fill in `price` for that page (leave null to hide it).
   Optional blocks: fit (who it's for), docs (what to have ready),
   includesFill (an email card that fills the last spot in the grid),
   promo (a card that points to another page, e.g. letter review),
   note items with `to` (adds a link to that notice guide, e.g. "notices/irs-cp2000"),
   faq items with `link` ({ href, en, ko }: an outside link under the answer),
   warn (a second box under the note, for penalties and other warnings; `foot` is a line under the list).
   ============================================================ */

import ReviewsSection from "./ReviewsSection";
import ClientStories from "./ClientStories";
import { LR_PRICE_TEXT } from "./LetterReviewPage";

const PHONE = "213-325-9800";
const TEL = "tel:+12133259800";

export const LANDINGS = {
  "bookkeeping-payroll": {
    stories: ["ccorp"],
    price: null, // e.g. { en: "From $___ a month", ko: "월 $___부터" }
    seo: {
      title: {
        en: "Bookkeeping, Payroll & Business Tax in Koreatown LA | Danny Kim, CPA",
        ko: "LA 한인 사업체 장부·급여·세금 월 관리 | Danny Kim, CPA",
      },
      desc: {
        en: "Monthly bookkeeping, payroll, sales tax and year-end returns for LA small businesses, by one California CPA. Email questions answered free.",
        ko: "LA 소규모 사업체의 월별 장부, 급여, 판매세, 연말 세금 신고를 캘리포니아 CPA 한 사람이 맡습니다. 이메일 문의는 무료로 답변드립니다.",
      },
    },
    eyebrow: { en: "For business owners", ko: "사업체 월 관리" },
    h1: { en: "Books, payroll and taxes in one place, every month", ko: "장부, 급여, 세금을 한 곳에서 매달" },
    lede: {
      en: "If you are juggling a bookkeeper, a payroll company and a tax preparer, I can take over all of it. You get one monthly report and one person to call, and your tax returns are built from the same books.",
      ko: "장부, 급여, 세금 신고를 각각 다른 곳에 맡기고 계시다면 제가 한꺼번에 맡겠습니다. 매달 보고서 한 부와 연락할 사람 한 명이 생기고, 세금 신고서도 같은 장부에서 나옵니다.",
    },
    note: {
      title: { en: "What changes for 2026 payroll", ko: "2026년 급여 신고에서 바뀌는 것" },
      items: [
        {
          en: "2026 W-2s report tips (code TP) and overtime (code TT) separately in box 12, and tipped jobs need an occupation code in box 14b. Only the overtime premium required by federal law counts, so California daily overtime has to be worked out separately.",
          ko: "2026년분 W-2부터 12번 칸에 팁(코드 TP)과 초과근무 수당(코드 TT)을 따로 적고, 팁을 받는 직종은 14b 칸에 직종 코드를 넣어야 합니다. 연방법이 요구하는 초과근무 할증분만 인정되기 때문에 캘리포니아의 하루 8시간 초과 오버타임은 따로 계산해야 합니다.",
        },
        {
          en: "For payments made in 2026, 1099-NEC and 1099-MISC are required at $2,000 instead of $600.",
          ko: "2026년 지급분부터 1099-NEC·1099-MISC 발행 기준이 $600에서 $2,000으로 올랐습니다.",
        },
      ],
    },
    includesTitle: { en: "What I handle", ko: "제가 맡는 일" },
    includes: [
      { t: { en: "Monthly bookkeeping", ko: "월별 장부" },
        d: { en: "Transactions coded and bank and card accounts reconciled in QuickBooks Online, with a profit and loss statement and balance sheet each month.",
             ko: "QuickBooks Online에서 거래 분류와 은행·카드 대사를 하고, 매달 손익계산서와 대차대조표를 드립니다." } },
      { t: { en: "Payroll", ko: "급여" },
        d: { en: "Pay runs and direct deposit, federal 941 and 940, California DE 9 and DE 9C, new hire reports, W-2s and 1099s.",
             ko: "급여 계산과 직접 입금, 연방 941·940, 캘리포니아 DE 9·DE 9C, 신규 직원 신고, W-2와 1099 발행." } },
      { t: { en: "Sales tax", ko: "판매세" },
        d: { en: "CDTFA sales and use tax returns on the schedule CDTFA assigns, tied out to your POS reports and bank deposits.",
             ko: "CDTFA가 정한 주기에 맞춰 판매세 신고를 하고, POS 매출과 은행 입금액과 맞춰 봅니다." } },
      { t: { en: "Owner taxes during the year", ko: "사장님 세금 관리" },
        d: { en: "Quarterly estimated payments for the owners, and a reasonable salary set for S corporation owners.",
             ko: "사장님의 분기별 예정세 납부와, S corp 사장님의 적정 급여 설정." } },
      { t: { en: "Year-end returns", ko: "연말 세금 신고" },
        d: { en: "The business return (1120-S, 1065 or 1120), the California return, and the owners' personal returns.",
             ko: "법인 신고서(1120-S, 1065, 1120), 캘리포니아 신고서, 사장님 개인 신고서." } },
      { t: { en: "Letters from agencies", ko: "세무 당국 통지서" },
        d: { en: "IRS, FTB, EDD and CDTFA letters handled as they arrive.",
             ko: "IRS, FTB, EDD, CDTFA에서 오는 편지를 받는 대로 처리합니다." } },
    ],
    fitTitle: { en: "A good fit if", ko: "이런 사업체에 맞습니다" },
    fit: [
      { en: "You have employees and run payroll every week or two.", ko: "직원이 있고 매주 또는 격주로 급여를 줍니다." },
      { en: "You hold a seller's permit and file sales tax.", ko: "판매세 허가(seller's permit)가 있고 판매세를 신고합니다." },
      { en: "Your books are behind, or nobody has looked at them since last year's return.", ko: "장부가 밀려 있거나, 작년 세금 신고 이후로 아무도 장부를 안 봤습니다." },
      { en: "You want to talk to the person who does the work, in Korean or English.", ko: "실제로 일하는 사람과 한국어나 영어로 직접 이야기하고 싶습니다." },
    ],
    steps: [
      { t: { en: "Start with an email", ko: "이메일로 시작" },
        d: { en: "Tell me how many companies, employees and bank accounts you have and what software you use now. There is no charge for this.",
             ko: "회사 수, 직원 수, 은행 계좌 수와 지금 쓰는 프로그램을 알려 주세요. 비용은 없습니다." } },
      { t: { en: "Scope and fee in writing", ko: "범위와 비용을 서면으로" },
        d: { en: "Before any work starts, the scope and a fixed monthly fee go into an engagement letter.",
             ko: "일을 시작하기 전에 업무 범위와 월 고정 비용을 업무 계약서(engagement letter)로 정리합니다." } },
      { t: { en: "Catch-up if needed", ko: "밀린 장부 정리" },
        d: { en: "If the books are behind, I bring them current first. That part is quoted separately.",
             ko: "장부가 밀려 있으면 먼저 정리합니다. 이 부분은 따로 견적을 드립니다." } },
      { t: { en: "Every month", ko: "매달" },
        d: { en: "Books closed, payroll filed, and a short report with the numbers you actually use.",
             ko: "장부 마감, 급여 신고, 그리고 실제로 쓰시는 숫자만 담은 짧은 보고서." } },
    ],
    faq: [
      { q: { en: "Do I have to use QuickBooks?", ko: "꼭 QuickBooks를 써야 하나요?" },
        a: { en: "QuickBooks Online is what I use most. If you are on Xero or something else, tell me when you write and I will say plainly whether I can work in it.",
             ko: "제가 가장 많이 쓰는 건 QuickBooks Online입니다. Xero나 다른 프로그램을 쓰신다면 문의하실 때 말씀해 주세요. 제가 그 프로그램으로 일할 수 있는지 솔직하게 말씀드리겠습니다." } },
      { q: { en: "Can you take over from Gusto, ADP or my current bookkeeper?", ko: "지금 쓰는 Gusto, ADP나 북키퍼에서 넘겨받을 수 있나요?" },
        a: { en: "Yes. I can keep payroll on Gusto or QuickBooks Payroll, or move it. Switching mid-year means carrying the year-to-date numbers over correctly, so January 1 or the start of a quarter is the easiest time.",
             ko: "네. Gusto나 QuickBooks Payroll을 그대로 쓰거나 옮길 수 있습니다. 연중에 바꾸면 그해 누적 금액을 정확히 옮겨야 해서, 1월 1일이나 분기 시작일이 가장 수월합니다." } },
      { q: { en: "How much does it cost?", ko: "비용은 얼마인가요?" },
        a: { en: "It depends on the number of companies, employees and monthly transactions. Once I know the scope, I quote a fixed monthly fee in writing.",
             ko: "회사 수, 직원 수, 월 거래량에 따라 다릅니다. 범위를 확인한 뒤 월 고정 비용을 서면으로 드립니다." } },
      { q: { en: "Do I need to come to the office?", ko: "사무실에 가야 하나요?" },
        a: { en: "Most of the work happens online. You are welcome to meet me at the office in Koreatown whenever it helps.",
             ko: "대부분 온라인으로 진행합니다. 필요하시면 언제든 코리아타운 사무실에서 만나실 수 있습니다." } },
    ],
  },

  "industries/korean-bbq-franchise": {
    price: null,
    seo: {
      title: {
        en: "Korean BBQ & Franchise Restaurant Accounting in LA | Danny Kim, CPA",
        ko: "한식 BBQ·프랜차이즈 식당 회계·세무 | LA CPA Danny Kim",
      },
      desc: {
        en: "Korean BBQ, franchise and multi-location restaurants in LA: CDTFA sales tax, tips, payroll, royalties and P&L by store. Email questions answered free.",
        ko: "LA 한식 BBQ·프랜차이즈·다점포 식당의 판매세, 팁 신고, 급여, 로열티, 매장별 손익. 이메일 문의는 무료로 답변드립니다.",
      },
    },
    eyebrow: { en: "Korean BBQ · Franchise · Multi-location", ko: "한식 BBQ · 프랜차이즈 · 다점포" },
    h1: { en: "Accounting for Korean BBQ and franchise restaurants", ko: "한식 BBQ·프랜차이즈 식당의 회계와 세무" },
    lede: {
      en: "Restaurants are a common target for CDTFA sales tax audits, and 2026 changes how tips go on W-2s. With more than one store or a franchise unit, the numbers also have to agree store by store and with what you report to the franchisor. I keep POS sales, bank deposits, sales tax returns and payroll lined up so they match when someone asks.",
      ko: "식당은 CDTFA 판매세 감사를 자주 받는 업종이고, 2026년부터는 W-2의 팁 신고 방식도 바뀝니다. 매장이 여러 곳이거나 프랜차이즈 가맹점이라면 매장별 숫자, 본사에 보고하는 매출까지 서로 맞아야 합니다. POS 매출, 은행 입금, 판매세 신고, 급여가 서로 맞도록 관리해서 누가 물어도 숫자가 일치하게 해 드립니다.",
    },
    note: {
      title: { en: "Tips in 2026", ko: "2026년 팁 신고" },
      items: [
        {
          en: "Employees can deduct qualified tips on their federal return for 2025 through 2028, up to $25,000 a year. To claim it they need the tips shown separately on the W-2 you give them.",
          ko: "직원은 2025~2028년 동안 연방 세금에서 적격 팁을 연 최대 $25,000까지 공제받을 수 있습니다. 그러려면 사장님이 주는 W-2에 팁이 따로 표시돼 있어야 합니다.",
        },
        {
          en: "Starting with 2026 W-2s, tips go in box 12 with code TP and the job's occupation code goes in box 14b. Your POS tip data has to reach payroll in a form that supports this.",
          ko: "2026년분 W-2부터 팁은 12번 칸에 코드 TP로, 직종 코드는 14b 칸에 들어갑니다. POS의 팁 기록이 이 형식에 맞게 급여로 넘어와야 합니다.",
        },
      ],
    },
    includesTitle: { en: "What I handle", ko: "제가 맡는 일" },
    includes: [
      { t: { en: "Sales tax returns", ko: "판매세 신고" },
        d: { en: "CDTFA returns for each location, with sales tied to POS reports and bank deposits.",
             ko: "매장별 CDTFA 신고. POS 매출 보고서와 은행 입금액에 맞춰 신고합니다." } },
      { t: { en: "Tip reporting", ko: "팁 신고" },
        d: { en: "Tip records carried from your POS into payroll, Form 8027 if you are a large food or beverage establishment, and a check on the FICA tip credit (Form 8846).",
             ko: "POS 팁 기록을 급여로 연결하고, 대형 요식업소에 해당하면 Form 8027을 신고하며, FICA 팁 세액공제(Form 8846)도 검토합니다." } },
      { t: { en: "Payroll", ko: "급여" },
        d: { en: "Pay runs, 941, DE 9 and DE 9C, and W-2s with the new tip and overtime codes.",
             ko: "급여 계산, 941, DE 9·DE 9C, 새 팁·초과근무 코드가 들어간 W-2." } },
      { t: { en: "Monthly numbers by store", ko: "매장별 월 숫자" },
        d: { en: "Food cost and labor by month and by location, so you can see which store is carrying the others.",
             ko: "월별·매장별 식자재비와 인건비. 어느 매장이 다른 매장을 먹여 살리는지 보입니다." } },
      { t: { en: "Franchise royalties and fees", ko: "프랜차이즈 로열티·수수료" },
        d: { en: "Royalty and ad fund payments recorded by store and checked against the gross sales you report to the franchisor. The initial franchise fee is amortized over 15 years for tax.",
             ko: "로열티와 광고 분담금을 매장별로 기록하고, 본사에 보고하는 총매출과 맞춰 봅니다. 처음 낸 가맹비는 세법상 15년에 걸쳐 나눠 비용 처리합니다." } },
      { t: { en: "Year-end returns", ko: "연말 세금 신고" },
        d: { en: "Business and California returns, and the owners' personal returns.",
             ko: "법인 신고서, 캘리포니아 신고서, 사장님 개인 신고서." } },
      { t: { en: "Audits and letters", ko: "감사와 통지서" },
        d: { en: "If a CDTFA audit letter or an IRS or EDD notice arrives, I prepare the records and deal with the agency.",
             ko: "CDTFA 감사 통지나 IRS·EDD 편지가 오면 자료를 준비하고 기관을 직접 상대합니다." } },
    ],
    includesFill: { t: { en: "Email questions are free", ko: "이메일 문의는 무료입니다" },
      d: { en: "Send a question about your restaurant's sales tax, tips or payroll and I'll answer it at no charge.",
           ko: "식당 판매세, 팁, 급여에 관한 질문을 보내 주세요. 비용 없이 답변드립니다." } },
    fitTitle: { en: "A good fit if", ko: "이런 식당에 맞습니다" },
    fit: [
      { en: "You run a Korean BBQ or another full-service restaurant with tipped staff.", ko: "한식 BBQ나 팁을 받는 직원이 있는 풀서비스 식당을 운영합니다." },
      { en: "You own several locations or franchise units and need each one's numbers separately.", ko: "여러 매장이나 프랜차이즈 지점을 갖고 있어 매장별 숫자가 필요합니다." },
      { en: "You pay royalties and ad fund fees based on gross sales.", ko: "총매출을 기준으로 로열티와 광고 분담금을 냅니다." },
      { en: "Nobody has compared your POS reports with your sales tax returns.", ko: "POS 보고서와 판매세 신고 금액을 아무도 맞춰 본 적이 없습니다." },
    ],
    docsTitle: { en: "What to have ready", ko: "준비할 서류" },
    docs: [
      { en: "POS sales and tip reports by store", ko: "매장별 POS 매출·팁 보고서" },
      { en: "Recent sales tax returns for each location", ko: "매장별 최근 판매세 신고서" },
      { en: "Bank and credit card statements", ko: "은행·카드 명세서" },
      { en: "Payroll reports and the latest 941 and DE 9", ko: "급여 보고서와 최근 941, DE 9" },
      { en: "Franchise agreement and royalty statements, if you are a franchisee", ko: "가맹점이라면 가맹 계약서와 로열티 정산서" },
      { en: "Last year's business and personal tax returns", ko: "작년 법인·개인 세금 신고서" },
    ],
    steps: [
      { t: { en: "Start with an email", ko: "이메일로 시작" },
        d: { en: "Tell me how many locations you have, which POS you use and who does payroll now. No charge.",
             ko: "매장 수, 쓰시는 POS, 지금 급여를 누가 하는지 알려 주세요. 무료입니다." } },
      { t: { en: "Scope and fee in writing", ko: "범위와 비용을 서면으로" },
        d: { en: "The scope and a fixed monthly fee go into an engagement letter before work starts.",
             ko: "일을 시작하기 전에 업무 범위와 월 고정 비용을 업무 계약서로 정리합니다." } },
      { t: { en: "First review", ko: "첫 점검" },
        d: { en: "I compare recent POS reports, deposits and sales tax returns and show you where they differ.",
             ko: "최근 POS 보고서, 입금액, 판매세 신고를 비교해서 어디가 다른지 보여 드립니다." } },
      { t: { en: "Every month", ko: "매달" },
        d: { en: "Sales tax, payroll and books kept in step, with a store-by-store report.",
             ko: "판매세, 급여, 장부를 같이 맞추고 매장별 보고서를 드립니다." } },
    ],
    faq: [
      { q: { en: "My POS already calculates sales tax. Why would the return be off?", ko: "POS가 판매세를 계산해 주는데 왜 신고가 틀릴 수 있나요?" },
        a: { en: "POS totals and the return often differ because of voids, gift cards, delivery apps, catering and discounts. CDTFA auditors compare your deposits and purchases to what you reported, so the differences need an explanation before they ask.",
             ko: "취소, 상품권, 배달앱, 케이터링, 할인 때문에 POS 합계와 신고 금액이 자주 달라집니다. CDTFA 감사관은 입금액과 매입액을 신고 금액과 비교하기 때문에, 차이는 묻기 전에 설명할 수 있어야 합니다." } },
      { q: { en: "Do I need to file Form 8027?", ko: "Form 8027을 신고해야 하나요?" },
        a: { en: "Generally yes if food or drinks are consumed on site, tipping is customary and you had more than 10 employees on a typical business day. I check this when we start.",
             ko: "일반적으로 매장 안에서 음식을 먹고, 팁 문화가 있고, 평소 영업일에 직원이 10명을 넘으면 해당됩니다. 시작할 때 확인해 드립니다." } },
      { q: { en: "We have several locations. Can you keep them separate?", ko: "매장이 여러 곳인데 따로 관리되나요?" },
        a: { en: "Yes. Each location gets its own sales, food cost and labor in the monthly report, and sales tax is reported by location.",
             ko: "네. 월 보고서에 매장별 매출, 식자재비, 인건비가 따로 나오고, 판매세도 매장별로 신고합니다." } },
      { q: { en: "How are franchise fees and royalties handled for tax?", ko: "가맹비와 로열티는 세금에서 어떻게 처리되나요?" },
        a: { en: "The initial franchise fee is generally amortized over 15 years rather than deducted all at once. Royalties and ad fund fees based on sales are deducted in the year you pay them.",
             ko: "처음 낸 가맹비는 보통 한 번에 비용 처리하지 않고 15년에 걸쳐 나눠 공제합니다. 매출에 따라 내는 로열티와 광고 분담금은 낸 해에 공제합니다." } },
      { q: { en: "How much does it cost?", ko: "비용은 얼마인가요?" },
        a: { en: "It depends on locations, employees and transactions. Once I know the scope, I quote a fixed monthly fee in writing.",
             ko: "매장 수, 직원 수, 거래량에 따라 다릅니다. 범위를 확인한 뒤 월 고정 비용을 서면으로 드립니다." } },
    ],
  },

  "services/irs-ftb-notice-response": {
    stories: ["levy", "parents"],
    price: null,
    seo: {
      title: {
        en: "IRS & FTB Notice Response in Koreatown LA | Danny Kim, CPA",
        ko: "IRS·FTB 통지서 대응 | LA 코리아타운 CPA Danny Kim",
      },
      desc: {
        en: "Help with IRS, FTB, EDD and CDTFA letters: deadlines, payment plans, penalty relief, unfiled years and audits. Email the notice number, answered free.",
        ko: "IRS, FTB, EDD, CDTFA 통지서 대응. 답변 기한, 분할 납부, 벌금 감면, 미신고 연도, 세무조사. 편지 번호를 이메일로 보내 주시면 무료로 답변드립니다.",
      },
    },
    eyebrow: { en: "IRS · FTB · EDD · CDTFA letters", ko: "세무 당국 통지서" },
    h1: { en: "Got a letter from the IRS or FTB?", ko: "IRS나 FTB에서 편지를 받으셨나요?" },
    lede: {
      en: "Most letters have a response deadline, and missing it narrows your options. Tell me the notice number (top or bottom right corner, like CP2000 or LT11) and the date on it. I will tell you what it means and what it would cost to handle.",
      ko: "대부분의 통지서에는 답변 기한이 있고, 기한을 넘기면 할 수 있는 일이 줄어듭니다. 편지 오른쪽 위나 아래에 있는 번호(CP2000, LT11 같은)와 날짜를 알려 주세요. 무슨 내용인지, 처리 비용이 얼마인지 말씀드리겠습니다.",
    },
    note: {
      title: { en: "Common letters", ko: "자주 받는 편지" },
      items: [
        { en: "IRS CP2000: income reported to the IRS doesn't match your return. Answer by the date on the notice, usually 30 days.",
          ko: "IRS CP2000: IRS에 보고된 소득과 신고서가 다릅니다. 편지에 적힌 날짜까지 답해야 하며, 보통 30일입니다.", to: "notices/irs-cp2000" },
        { en: "IRS CP14, CP501, CP503: balance due reminders. Interest and penalties keep adding up.",
          ko: "IRS CP14, CP501, CP503: 체납 안내입니다. 이자와 벌금이 계속 붙습니다.", to: "notices/irs-cp14" },
        { en: "IRS CP504: notice of intent to levy. The IRS can take your state tax refund and move toward other levies.",
          ko: "IRS CP504: 압류 예고입니다. 주 세금 환급금을 가져갈 수 있고 다른 압류로 이어집니다.", to: "notices/irs-cp504" },
        { en: "IRS LT11 or Letter 1058: final notice before levy. You have 30 days to request a Collection Due Process hearing.",
          ko: "IRS LT11 또는 Letter 1058: 압류 전 최종 통지입니다. 30일 안에 징수 절차 심리(CDP hearing)를 요청할 수 있습니다.", to: "notices/irs-lt11-letter-1058" },
        { en: "FTB Notice of Proposed Assessment: you generally have 60 days to file a protest.",
          ko: "FTB Notice of Proposed Assessment: 보통 60일 안에 이의(protest)를 제기할 수 있습니다.", to: "notices/ftb-notice-of-proposed-assessment" },
        { en: "EDD and CDTFA letters: payroll tax and sales tax notices, often tied to an audit.",
          ko: "EDD·CDTFA 편지: 급여세와 판매세 통지로, 감사와 연결되는 경우가 많습니다.", to: "notices" },
      ],
    },
    promo: {
      k: { en: "Want it in writing first?", ko: "먼저 서면으로 정리받고 싶으시다면" },
      d: { en: "Send me the letter and I'll write back in Korean or English with what it is, the deadline and what to do next, before you decide on anything else.",
           ko: "편지를 보내 주시면 무슨 편지인지, 기한, 해야 할 일을 한국어나 영어로 서면 정리해 드립니다. 대응을 맡기실지는 그다음에 정하셔도 됩니다." },
      to: "services/letter-review",
      a: { en: "Letter review →", ko: "우편물 검토 보기 →" },
      to2: "notices",
      a2: { en: "Notice guides →", ko: "통지서별 안내 보기 →" },
    },
    includesTitle: { en: "What I handle", ko: "제가 맡는 일" },
    includesFill: { t: { en: "Not sure which letter it is?", ko: "어떤 편지인지 모르겠다면" },
      d: { en: "Email a photo of the letter, with SSNs and account numbers covered. I'll tell you what it is at no charge.",
           ko: "SSN과 계좌번호를 가리고 편지 사진을 이메일로 보내 주세요. 무슨 편지인지 무료로 알려 드립니다." } },
    includes: [
      { t: { en: "Responses", ko: "답변서" },
        d: { en: "Reading the letter, gathering the records and writing the response before the deadline.",
             ko: "편지를 읽고 자료를 모아 기한 전에 답변서를 보냅니다." } },
      { t: { en: "Payment plans", ko: "분할 납부" },
        d: { en: "Installment agreements with the IRS and FTB that fit what you can actually pay.",
             ko: "실제로 낼 수 있는 금액에 맞춰 IRS·FTB와 분할 납부를 정합니다." } },
      { t: { en: "Penalty relief", ko: "벌금 감면" },
        d: { en: "First-time abatement and reasonable cause requests.",
             ko: "최초 위반 감면(first-time abatement)과 정당한 사유(reasonable cause) 요청." } },
      { t: { en: "Unfiled years", ko: "미신고 연도" },
        d: { en: "Preparing past returns so the account can be settled.",
             ko: "밀린 연도의 신고서를 작성해 계정을 정리합니다." } },
      { t: { en: "Levies and garnishments", ko: "압류 해제" },
        d: { en: "Working with collections to release a bank levy or wage garnishment.",
             ko: "징수 부서와 협의해 은행 계좌 압류나 급여 압류를 풀어 냅니다." } },
      { t: { en: "Audits", ko: "세무조사" },
        d: { en: "Correspondence and office audits with the IRS and FTB, with a power of attorney (IRS Form 2848, FTB 3520) so I deal with them for you.",
             ko: "IRS·FTB 서면 조사와 사무실 조사. 위임장(IRS Form 2848, FTB 3520)을 받아 제가 직접 상대합니다." } },
      { t: { en: "Offer in compromise", ko: "세금 감액 합의(OIC)" },
        d: { en: "I check first whether you qualify, because many people don't, before anyone pays an application fee.",
             ko: "신청비를 내기 전에 자격이 되는지부터 확인합니다. 해당되지 않는 경우가 많기 때문입니다." } },
    ],
    notTitle: { en: "What I don't take", ko: "맡지 않는 일" },
    not: [
      { en: "Tax Court cases and criminal tax matters belong with a tax attorney. If your case needs one, I will tell you at the start.",
        ko: "조세법원 소송과 형사 세무 사건은 세무 변호사의 일입니다. 변호사가 필요한 사건이면 처음 연락하실 때 말씀드립니다." },
    ],
    fitTitle: { en: "Who this is for", ko: "이런 분께 필요합니다" },
    fit: [
      { en: "You got a letter from the IRS or FTB and aren't sure what it is asking for.", ko: "IRS나 FTB에서 편지를 받았는데 무엇을 요구하는지 잘 모르겠습니다." },
      { en: "The notice shows a balance you can't pay in full right now.", ko: "통지서에 적힌 금액을 지금 한 번에 낼 수 없습니다." },
      { en: "Your bank account or wages were levied, or you got a final notice before levy.", ko: "은행 계좌나 급여가 압류됐거나, 압류 전 최종 통지를 받았습니다." },
      { en: "Some years were never filed.", ko: "신고하지 않은 연도가 있습니다." },
      { en: "You are dealing with a letter on behalf of an elderly parent.", ko: "연로한 부모님 앞으로 온 편지를 대신 처리해야 합니다." },
    ],
    docsTitle: { en: "What to have ready", ko: "준비할 서류" },
    docsNote: { en: "To start, the notice number and date are enough. The rest can come after we talk.",
                ko: "처음에는 편지 번호와 날짜만 있으면 됩니다. 나머지는 상담 후에 보내 주셔도 됩니다." },
    docs: [
      { en: "The letter itself, every page", ko: "받은 편지 전체 (모든 페이지)" },
      { en: "The tax return for the year on the letter", ko: "편지에 적힌 연도의 세금 신고서" },
      { en: "W-2s, 1099s and other income forms for that year", ko: "그해 W-2, 1099 등 소득 서류" },
      { en: "Records of any payments already made", ko: "이미 낸 세금이 있다면 납부 기록" },
      { en: "Earlier letters about the same year", ko: "같은 연도로 받은 이전 편지" },
      { en: "For a payment plan: recent pay stubs, bank statements and monthly bills", ko: "분할 납부를 원하시면 최근 급여명세서, 은행 명세서, 매달 나가는 비용" },
    ],
    steps: [
      { t: { en: "Tell me the notice", ko: "편지 번호 알려 주기" },
        d: { en: "Email the notice number and date, or use the form below. Telling you what the letter is costs nothing.",
             ko: "편지 번호와 날짜를 이메일이나 아래 양식으로 보내 주세요. 무슨 편지인지 알려 드리는 건 무료입니다." } },
      { t: { en: "Fixed fee in writing", ko: "고정 비용을 서면으로" },
        d: { en: "An engagement letter and a power of attorney so I can speak to the agency for you.",
             ko: "업무 계약서와 위임장을 받아 제가 기관과 직접 이야기합니다." } },
      { t: { en: "To the end", ko: "끝까지" },
        d: { en: "I follow it until the balance is resolved or the payment plan is in place.",
             ko: "체납이 정리되거나 분할 납부가 확정될 때까지 챙깁니다." } },
    ],
    faq: [
      { q: { en: "How do I know the letter is real?", ko: "편지가 진짜인지 어떻게 아나요?" },
        a: { en: "The IRS and FTB first contact you by mail. They don't demand payment by gift card, wire or crypto, and they don't threaten arrest over the phone. If you're unsure, send me the notice number and I will check.",
             ko: "IRS와 FTB는 처음에 우편으로 연락합니다. 상품권, 송금, 암호화폐로 돈을 내라고 하지 않고, 전화로 체포하겠다고 위협하지도 않습니다. 의심되시면 편지 번호를 보내 주세요. 확인해 드립니다." } },
      { q: { en: "The deadline already passed. Is it too late?", ko: "기한이 이미 지났는데 늦었나요?" },
        a: { en: "Usually not, but some options close. The sooner I see it, the more choices you have.",
             ko: "대부분 늦지 않았지만, 일부 선택지는 사라집니다. 빨리 보여 주실수록 할 수 있는 게 많습니다." } },
      { q: { en: "Do I have to talk to the IRS myself?", ko: "제가 직접 IRS와 통화해야 하나요?" },
        a: { en: "No. Once you sign a power of attorney, I deal with them directly.",
             ko: "아니요. 위임장에 서명하시면 제가 직접 상대합니다." } },
      { q: { en: "Should I send a photo of the letter?", ko: "편지 사진을 보내도 되나요?" },
        a: { en: "You can email a photo to info.dkcpa@gmail.com once you cover your SSN and account numbers. The notice number and date are often enough to start. If we work together, I will give you a secure way to send the full letter.",
             ko: "SSN과 계좌번호를 가린 뒤 info.dkcpa@gmail.com으로 사진을 보내 주시면 됩니다. 처음에는 편지 번호와 날짜만으로도 충분한 경우가 많습니다. 함께 일하게 되면 편지 전체를 안전하게 보내실 방법을 따로 드립니다." } },
    ],
  },
  "services/cdtfa-sales-tax": {
    price: null,
    seo: {
      title: {
        en: "CDTFA Sales Tax Returns, Notices & Audits in LA | Danny Kim, CPA",
        ko: "캘리포니아 판매세(CDTFA) 신고·통지서·감사 대응 | Danny Kim, CPA",
      },
      desc: {
        en: "CDTFA sales and use tax returns, seller's permits, missed periods, notices and audits for LA restaurants, retailers and auto dealers. Email questions answered free.",
        ko: "LA 식당, 소매점, 자동차 딜러의 CDTFA 판매세 신고, 판매세 허가, 밀린 신고, 통지서와 감사 대응. 이메일 문의는 무료로 답변드립니다.",
      },
    },
    eyebrow: { en: "California sales and use tax · CDTFA", ko: "캘리포니아 판매세 · CDTFA" },
    h1: { en: "Sales tax returns that agree with your POS and your bank", ko: "POS 매출, 은행 입금과 맞아떨어지는 판매세 신고" },
    lede: {
      en: "CDTFA checks what you report against your deposits and your purchases. I file your sales and use tax returns on the schedule CDTFA assigns and keep the numbers tied out, so a notice or an audit doesn't start from a gap nobody knew about.",
      ko: "CDTFA는 신고한 매출을 은행 입금액과 매입액에 비춰 봅니다. CDTFA가 정한 주기에 맞춰 판매세를 신고하고 숫자를 서로 맞춰 두어서, 아무도 몰랐던 차이 때문에 통지서나 감사가 시작되지 않게 합니다.",
    },
    note: {
      title: { en: "Filing basics", ko: "신고 기본" },
      items: [
        { en: "CDTFA assigns each account a filing schedule: monthly, quarterly, quarterly with prepayments, or yearly. Returns are generally due by the last day of the month after the period ends.",
          ko: "CDTFA는 계정마다 신고 주기(월별, 분기별, 분기별+선납, 연간)를 정합니다. 신고 기한은 보통 기간이 끝난 다음 달 말일입니다." },
        { en: "A late return or a late payment adds a 10% penalty, plus interest.",
          ko: "신고나 납부가 늦으면 10% 벌금과 이자가 붙습니다." },
        { en: "Sales records have to be kept for at least four years, longer if an audit is open. If your POS deletes old data, export it before it does.",
          ko: "판매 기록은 최소 4년, 감사가 진행 중이면 그보다 오래 보관해야 합니다. POS가 오래된 자료를 지운다면 지워지기 전에 따로 받아 두세요." },
      ],
    },
    promo: {
      k: { en: "Got a CDTFA letter?", ko: "CDTFA에서 편지가 왔다면" },
      d: { en: "A Notice of Determination leaves only 30 days to appeal. Send me the letter and I'll write back with what it is, the deadline and what to do next.",
           ko: "Notice of Determination은 이의 기간이 30일뿐입니다. 편지를 보내 주시면 무슨 편지인지, 기한, 해야 할 일을 서면으로 정리해 드립니다." },
      to: "services/letter-review",
      a: { en: "Letter review →", ko: "우편물 검토 보기 →" },
      to2: "notices/cdtfa-notice-of-determination",
      a2: { en: "Notice of Determination guide →", ko: "Notice of Determination 안내 →" },
    },
    includesTitle: { en: "What I handle", ko: "제가 맡는 일" },
    includes: [
      { t: { en: "Seller's permits", ko: "판매세 허가" },
        d: { en: "Registering a new business or location with CDTFA, and closing out a permit when a location shuts down.",
             ko: "새 사업체나 새 매장을 CDTFA에 등록하고, 문을 닫는 매장의 허가를 정리합니다." } },
      { t: { en: "Returns on schedule", ko: "기한 내 신고" },
        d: { en: "Monthly, quarterly or yearly returns, and prepayments, filed and paid online by the due date.",
             ko: "월별, 분기별, 연간 신고와 선납을 기한 안에 온라인으로 신고·납부합니다." } },
      { t: { en: "Tie-out to POS and bank", ko: "POS·은행 대조" },
        d: { en: "Taxable and nontaxable sales checked against POS reports and deposits before each return goes in.",
             ko: "신고 전에 과세·비과세 매출을 POS 보고서와 입금액에 맞춰 봅니다." } },
      { t: { en: "Use tax", ko: "사용세" },
        d: { en: "Use tax on items bought without California tax and used in the business, reported on the same return.",
             ko: "캘리포니아 세금 없이 사서 사업에 쓴 물건의 사용세를 같은 신고서에 반영합니다." } },
      { t: { en: "Late or missed periods", ko: "밀린 신고" },
        d: { en: "Missing periods filed, and a request for penalty relief when there is a reason that qualifies.",
             ko: "빠진 기간을 신고하고, 해당되는 사유가 있으면 벌금 감면을 요청합니다." } },
      { t: { en: "Notices and audits", ko: "통지서와 감사" },
        d: { en: "With a power of attorney (CDTFA-392) I answer CDTFA letters, prepare the records an auditor asks for, and deal with CDTFA for you.",
             ko: "위임장(CDTFA-392)을 받아 CDTFA 편지에 답하고, 감사관이 요청하는 자료를 준비하며, CDTFA를 직접 상대합니다." } },
    ],
    fitTitle: { en: "Who this is for", ko: "이런 사업체에 필요합니다" },
    fit: [
      { en: "Restaurants and cafés, where voids, gift cards, delivery apps and catering make POS totals differ from the return.", ko: "취소, 상품권, 배달앱, 케이터링 때문에 POS 합계와 신고 금액이 달라지는 식당·카페." },
      { en: "Retail stores with both taxable and nontaxable items, or a lot of cash sales.", ko: "과세·비과세 상품이 섞여 있거나 현금 매출이 많은 소매점." },
      { en: "Used car dealers reporting retail vehicle sales and wholesale sales to other dealers.", ko: "소매 차량 판매와 다른 딜러에게 하는 도매 판매를 신고하는 중고차 딜러." },
      { en: "Any business that got a CDTFA notice, missed a return, or was picked for an audit.", ko: "CDTFA 통지서를 받았거나, 신고를 빠뜨렸거나, 감사 대상이 된 사업체." },
    ],
    steps: [
      { t: { en: "Start with an email", ko: "이메일로 시작" },
        d: { en: "Tell me what you sell, how many locations you have, your filing schedule and which POS you use. No charge.",
             ko: "무엇을 파는지, 매장 수, 신고 주기, 쓰시는 POS를 알려 주세요. 무료입니다." } },
      { t: { en: "Scope and fee in writing", ko: "범위와 비용을 서면으로" },
        d: { en: "The returns I will file and a fixed fee go into an engagement letter before work starts.",
             ko: "일을 시작하기 전에 맡을 신고와 고정 비용을 업무 계약서로 정리합니다." } },
      { t: { en: "First tie-out", ko: "첫 대조" },
        d: { en: "I compare your last few returns with POS reports and deposits and show you any gaps.",
             ko: "최근 몇 번의 신고를 POS 보고서, 입금액과 비교해서 차이가 있으면 보여 드립니다." } },
      { t: { en: "Every period", ko: "매 신고 기간" },
        d: { en: "Returns filed and paid by the due date, with the tie-out kept on file.",
             ko: "기한 안에 신고·납부하고, 대조 자료는 보관해 둡니다." } },
    ],
    docsTitle: { en: "What to have ready", ko: "준비할 서류" },
    docs: [
      { en: "Seller's permit number and your recent sales tax returns", ko: "판매세 허가 번호(seller's permit)와 최근 판매세 신고서" },
      { en: "POS reports for the same periods: sales, voids, discounts, gift cards", ko: "같은 기간의 POS 보고서 (매출, 취소, 할인, 상품권)" },
      { en: "Bank statements for the account your sales go into", ko: "매출이 들어오는 계좌의 은행 명세서" },
      { en: "Resale certificates from customers who bought for resale", ko: "재판매 목적으로 산 거래처의 재판매 증명서 (resale certificate)" },
      { en: "Invoices for purchases made without California tax", ko: "캘리포니아 세금 없이 산 물품의 인보이스" },
      { en: "Any CDTFA letters or audit notices", ko: "받은 CDTFA 편지나 감사 통지서" },
    ],
    faq: [
      { q: { en: "I missed a sales tax return. What should I do first?", ko: "판매세 신고를 놓쳤습니다. 먼저 뭘 해야 하나요?" },
        a: { en: "File the missing return as soon as you can, even if you can't pay all of it yet. Penalties and interest keep growing, and if a return isn't filed, CDTFA can estimate the tax on its own. If there is a qualifying reason, I ask for penalty relief at the same time.",
             ko: "다 낼 수 없더라도 빠진 신고부터 최대한 빨리 하세요. 벌금과 이자는 계속 늘어나고, 신고가 없으면 CDTFA가 세금을 추정해서 부과할 수 있습니다. 해당되는 사유가 있으면 벌금 감면도 함께 요청합니다." } },
      { q: { en: "Why would my return differ from what my POS says?", ko: "POS에 나온 숫자와 신고 금액이 왜 다를 수 있나요?" },
        a: { en: "Voids, refunds, gift card sales, delivery app orders, catering, discounts and nontaxable items all move the numbers. The difference is fine as long as you can explain it. An auditor will ask.",
             ko: "취소, 환불, 상품권 판매, 배달앱 주문, 케이터링, 할인, 비과세 상품이 모두 숫자를 바꿉니다. 차이 자체는 괜찮지만, 설명할 수 있어야 합니다. 감사관은 반드시 묻습니다." } },
      { q: { en: "Can you deal with CDTFA for me?", ko: "CDTFA를 대신 상대해 주실 수 있나요?" },
        a: { en: "Yes. Once you sign a power of attorney (CDTFA-392), I talk to CDTFA, answer their letters and work through the audit with you.",
             ko: "네. 위임장(CDTFA-392)에 서명하시면 제가 CDTFA와 직접 이야기하고, 편지에 답하고, 감사도 함께 진행합니다." } },
      { q: { en: "How much does it cost?", ko: "비용은 얼마인가요?" },
        a: { en: "It depends on how often you file, how many locations you have and whether past periods need fixing. Once I know the scope, I quote a fixed fee in writing.",
             ko: "신고 주기, 매장 수, 고쳐야 할 과거 기간이 있는지에 따라 다릅니다. 범위를 확인한 뒤 고정 비용을 서면으로 드립니다." } },
    ],
  },

  "services/payroll-tax": {
    price: null,
    seo: {
      title: {
        en: "Payroll, Payroll Tax & CalSavers in LA (941, DE 9, W-2) | Danny Kim, CPA",
        ko: "급여·급여세 신고와 CalSavers (941, DE 9, W-2) | LA 코리아타운 CPA Danny Kim",
      },
      desc: {
        en: "Payroll and payroll tax filings for LA businesses: 941, 940, DE 9, DE 9C, W-2s, CalSavers registration and contributions, missed quarters and payroll notices. Email questions answered free.",
        ko: "LA 사업체의 급여와 급여세 신고. 941, 940, DE 9, DE 9C, W-2, CalSavers 등록과 적립금 송금, 밀린 분기, IRS·EDD 급여세 통지서. 이메일 문의는 무료로 답변드립니다.",
      },
    },
    eyebrow: { en: "Payroll · 941 · DE 9 · W-2", ko: "급여 · 급여세 신고" },
    h1: { en: "Payroll and payroll tax, filed on time every quarter", ko: "급여와 급여세, 분기마다 기한 안에" },
    lede: {
      en: "Payroll tax runs on a lot of deadlines: deposits during the quarter, the 941 and DE 9 after it, W-2s in January. I run payroll and file the federal and California returns that come with it. If quarters were missed, I start by catching them up. CalSavers, the state retirement program for employers without a plan, is part of the job too.",
      ko: "급여세는 기한이 많습니다. 분기 중에는 세금 납부, 분기가 끝나면 941과 DE 9, 1월에는 W-2가 있습니다. 급여를 처리하고 그에 따르는 연방·캘리포니아 신고를 맡습니다. 빠진 분기가 있으면 그것부터 정리합니다. 퇴직연금이 없는 고용주가 챙겨야 하는 캘리포니아 CalSavers도 함께 맡습니다.",
    },
    note: {
      title: { en: "Due dates to know", ko: "알아 두실 기한" },
      items: [
        { en: "Form 941 and California DE 9 and DE 9C are due April 30, July 31, October 31 and January 31.",
          ko: "Form 941과 캘리포니아 DE 9, DE 9C는 4월 30일, 7월 31일, 10월 31일, 1월 31일까지입니다." },
        { en: "Form 940, W-2s and 1099-NEC for the prior year are due January 31.",
          ko: "전년도 Form 940, W-2, 1099-NEC는 1월 31일까지입니다." },
        { en: "Starting with 2026 W-2s, tips and overtime are reported separately in box 12 (codes TP and TT).",
          ko: "2026년분 W-2부터 팁과 초과근무 수당을 12번 칸에 따로 적습니다 (코드 TP, TT)." },
        { en: "CalSavers: new employees go on the roster within 30 days of hire, and contributions are sent every pay period.",
          ko: "CalSavers: 새 직원은 입사 30일 안에 명단에 올리고, 적립금은 급여 때마다 보냅니다." },
      ],
    },
    includesTitle: { en: "What I handle", ko: "제가 맡는 일" },
    includes: [
      { t: { en: "Payroll runs", ko: "급여 처리" },
        d: { en: "Weekly, biweekly or monthly payroll with direct deposit.",
             ko: "주급, 격주급, 월급 계산과 직접 입금." } },
      { t: { en: "Federal filings", ko: "연방 신고" },
        d: { en: "Form 941 every quarter, Form 940 for federal unemployment, and the tax deposits that go with them.",
             ko: "분기별 Form 941, 연방 실업세 Form 940, 그에 따른 세금 납부." } },
      { t: { en: "California filings", ko: "캘리포니아 신고" },
        d: { en: "DE 9 and DE 9C every quarter, EDD registration, and state deposits for UI, ETT, SDI and withholding.",
             ko: "분기별 DE 9·DE 9C, EDD 등록, UI·ETT·SDI·주 원천징수 납부." } },
      { t: { en: "Year-end forms", ko: "연말 서류" },
        d: { en: "W-2s and W-3 for employees, and 1099-NEC for contractors.",
             ko: "직원 W-2와 W-3, 독립 계약자 1099-NEC 발행." } },
      { t: { en: "New hires and changes", ko: "신규 직원과 변경 사항" },
        d: { en: "W-4, DE 4 and I-9 paperwork, new hire reports, and wage garnishment orders.",
             ko: "W-4, DE 4, I-9 서류, 신규 직원 신고, 임금 압류 명령 처리." } },
      { t: { en: "Missed quarters and notices", ko: "밀린 분기와 통지서" },
        d: { en: "Missing 941 or DE 9 quarters filed, IRS and EDD payroll notices answered, and penalty relief requested where it applies.",
             ko: "빠진 941·DE 9 분기를 신고하고, IRS·EDD 급여세 통지서에 답하며, 해당되면 벌금 감면을 요청합니다." } },
      { t: { en: "CalSavers", ko: "CalSavers (주 퇴직연금)" },
        d: { en: "Registration or exemption filed, the employee roster kept current, new hires added within 30 days, and contributions sent with each payroll.",
             ko: "등록이나 면제 신고, 직원 명단 관리, 새 직원 30일 안 추가, 급여 때마다 적립금 송금." } },
    ],
    includesFill: {
      t: { en: "Not sure what's missing?", ko: "빠진 게 있는지 모르겠다면" },
      d: { en: "Email me how many employees you have and what you file now. I'll tell you what's missing.",
           ko: "직원 수와 지금 하고 있는 신고를 이메일로 알려 주세요. 빠진 것을 알려 드립니다." },
    },
    fitTitle: { en: "Who this is for", ko: "이런 분께 필요합니다" },
    fit: [
      { en: "You have employees, or you own an S corp and pay yourself a salary.", ko: "직원이 있거나, S corp 오너로 본인 급여를 받습니다." },
      { en: "You run payroll yourself and aren't sure every quarter's filings went in.", ko: "급여를 직접 처리하는데 매 분기 신고가 제대로 들어갔는지 확실하지 않습니다." },
      { en: "A quarter was missed, or you got a payroll tax notice from the IRS or EDD.", ko: "빠진 분기가 있거나, IRS·EDD에서 급여세 통지서를 받았습니다." },
      { en: "You want to move off Gusto, ADP or another payroll provider.", ko: "Gusto, ADP 등 지금 쓰는 급여 업체에서 옮기고 싶습니다." },
      { en: "You have employees and no retirement plan, and haven't registered with CalSavers.", ko: "직원은 있는데 퇴직연금이 없고, CalSavers 등록을 아직 하지 않았습니다." },
    ],
    steps: [
      { t: { en: "Start with an email", ko: "이메일로 시작" },
        d: { en: "Tell me how many employees you have, how often you pay and what you use now. No charge.",
             ko: "직원 수, 급여 주기, 지금 쓰는 방법을 알려 주세요. 무료입니다." } },
      { t: { en: "Setup", ko: "초기 설정" },
        d: { en: "EIN, EDD account, employees and pay schedule set up. If you switch mid-year, the year-to-date numbers come over first.",
             ko: "EIN, EDD 계정, 직원 정보, 급여 일정을 설정합니다. 연중에 옮기시면 그해 누적 금액부터 옮깁니다." } },
      { t: { en: "Every payday and quarter", ko: "급여일과 분기마다" },
        d: { en: "Payroll run, taxes deposited and quarterly returns filed by the due date.",
             ko: "급여 처리, 세금 납부, 분기 신고를 기한 안에 마칩니다." } },
      { t: { en: "Year end", ko: "연말" },
        d: { en: "W-2s and 1099s prepared and filed in January.",
             ko: "1월에 W-2와 1099를 작성해 제출합니다." } },
    ],
    docsTitle: { en: "What to have ready", ko: "준비할 서류" },
    docs: [
      { en: "EIN confirmation letter (CP 575 or 147C)", ko: "EIN 확인서 (CP 575 또는 147C)" },
      { en: "California EDD employer account number", ko: "캘리포니아 EDD 고용주 계정 번호" },
      { en: "Each employee's W-4, DE 4 and pay rate", ko: "직원별 W-4, DE 4, 급여 조건" },
      { en: "Payroll registers or pay stubs for this year so far", ko: "올해 지금까지의 급여 대장이나 급여명세서" },
      { en: "Recent 941, 940, DE 9 and DE 9C filings", ko: "최근 941, 940, DE 9, DE 9C 신고서" },
      { en: "Any IRS or EDD letters about payroll", ko: "받은 IRS·EDD 급여세 관련 편지" },
      { en: "Any CalSavers or FTB letters about CalSavers (they carry your access code)", ko: "받은 CalSavers 안내문이나 FTB의 CalSavers 편지 (접근 코드가 적혀 있습니다)" },
    ],
    faq: [
      { q: { en: "How many employees do you need to start?", ko: "몇 명부터 맡기실 수 있나요?" },
        a: { en: "Anyone from a one-person company paying only the owner to businesses with 50 or more employees.", ko: "오너 혼자 급여를 받는 1인 회사부터 직원 50명 이상인 회사까지 맡습니다." } },
      { q: { en: "I missed a quarter. Is it too late?", ko: "분기 신고를 놓쳤는데 늦었나요?" },
        a: { en: "No. File the missing 941 or DE 9 as soon as you can, because penalties and interest grow the longer it sits. For federal penalties, first-time abatement may be available.",
             ko: "늦지 않았습니다. 빠진 941이나 DE 9는 최대한 빨리 신고하세요. 오래 둘수록 벌금과 이자가 늘어납니다. 연방 벌금은 최초 위반 감면(first-time abatement)을 받을 수 있는 경우가 있습니다." } },
      { q: { en: "Do S corp owners have to be on payroll?", ko: "S corp 오너도 급여를 받아야 하나요?" },
        a: { en: "If you work in the business and take money out, the IRS expects a reasonable salary through payroll, not only distributions. I help you set a number you can support.",
             ko: "회사 일을 하면서 돈을 가져가신다면, IRS는 배당(distribution)만이 아니라 급여로 적정한 보수를 받기를 요구합니다. 근거를 댈 수 있는 금액을 함께 정해 드립니다." } },
      { q: { en: "Can I switch from Gusto, ADP or Paychex?", ko: "Gusto, ADP, Paychex에서 옮길 수 있나요?" },
        a: { en: "Yes. January 1 or the start of a quarter is the easiest time, because the year-to-date numbers have to come over correctly.",
             ko: "네. 그해 누적 금액을 정확히 옮겨야 해서 1월 1일이나 분기 시작일이 가장 수월합니다." } },
      { q: { en: "I have only one employee. Do I need CalSavers?", ko: "직원이 1명뿐인데 CalSavers를 해야 하나요?" },
        a: { en: "In most cases, yes. Since January 1, 2026, California employers with at least one employee have to offer a qualified retirement plan, such as a 401(k), or register with CalSavers. Employees 18 and older count, part-time included. A company whose only employee is the owner is generally not covered, but if CalSavers sends you a notice, it still needs an answer.",
             ko: "대부분 해야 합니다. 2026년 1월 1일부터 직원이 1명 이상인 캘리포니아 고용주는 401(k) 같은 적격 퇴직연금을 제공하거나 CalSavers에 등록해야 합니다. 만 18세 이상 직원이면 파트타임도 포함됩니다. 오너 본인만 급여를 받는 회사는 보통 대상이 아니지만, CalSavers에서 안내문이 왔다면 답은 해야 합니다." } },
      { q: { en: "We already have a 401(k). Is there anything to do?", ko: "이미 401(k)가 있는데 할 일이 있나요?" },
        a: { en: "If CalSavers has sent you a notice, yes: you certify the exemption in the CalSavers employer portal, so the state knows your employees are covered. It takes a few minutes.",
             ko: "CalSavers에서 안내문을 받으셨다면 있습니다. CalSavers 고용주 포털에서 면제를 신고해야 주 정부가 이미 퇴직연금이 있다는 것을 압니다. 몇 분이면 됩니다." } },
      { q: { en: "I got a CalSavers penalty notice from the FTB.", ko: "FTB에서 CalSavers 벌금 통지서가 왔어요." },
        a: { en: "The FTB collects CalSavers penalties: $250 per eligible employee on the first notice, and another $500 per employee if you don't comply within 90 days. Register or file the exemption right away. An appeal has to be requested within 90 days of the first FTB notice. Send me the notice and I'll tell you what to do first.",
             ko: "CalSavers 벌금은 FTB가 걷습니다. 첫 통지에 해당 직원 1명당 $250, 90일 안에 해결하지 않으면 1명당 $500이 더 붙습니다. 바로 등록하거나 면제를 신고하세요. 이의 신청은 FTB 첫 통지일로부터 90일 안에 해야 합니다. 통지서를 보내 주시면 무엇부터 할지 알려 드립니다." } },
      { q: { en: "What exactly do you do for CalSavers?", ko: "CalSavers에서 정확히 무엇을 해 주나요?" },
        a: { en: "I handle the employer side: registration or the exemption, the employee roster, new hires, and the contributions that go out with payroll. I don't advise employees on whether to join or how to invest. CalSavers rules keep employers out of that, and employees' questions go to CalSavers. CalSavers is a state program, and I'm not affiliated with it. My help is administrative, not legal advice.",
             ko: "고용주 쪽 일을 맡습니다. 등록이나 면제 신고, 직원 명단, 새 직원 추가, 급여 때 나가는 적립금 송금입니다. 직원에게 가입할지, 어떻게 투자할지는 조언하지 않습니다. CalSavers 규정상 고용주가 관여하면 안 되는 부분이라 직원 질문은 CalSavers로 안내합니다. CalSavers는 주 정부 프로그램이며 저는 CalSavers와 관계가 없습니다. 제 일은 행정 지원이며 법률 자문이 아닙니다." },
        link: { href: "https://www.calsavers.com/", en: "CalSavers official site (calsavers.com) →", ko: "CalSavers 공식 사이트 (calsavers.com) →" } },
      { q: { en: "How much does it cost?", ko: "비용은 얼마인가요?" },
        a: { en: "It depends on the number of employees and how often you pay. Once I know the scope, I quote a fixed monthly fee in writing.",
             ko: "직원 수와 급여 주기에 따라 다릅니다. 범위를 확인한 뒤 월 고정 비용을 서면으로 드립니다." } },
    ],
  },

  // SB 122 (signed June 29, 2026). CDTFA sent its emergency regulations to OAL on
  // Nov 30, 2026 (File No. 2026-1130-03E): re-check the note and FAQ once OAL approves.
  "services/california-software-tax": {
    price: null,
    seo: {
      title: {
        en: "California Software & SaaS Sales Tax Advisory (SB 122) | LA Korean CPA Danny Kim",
        ko: "캘리포니아 SaaS·소프트웨어 판매세 상담 (2027년 시행) | LA 한인 CPA Danny Kim",
      },
      desc: {
        en: "Danny Kim, a CPA in Koreatown, Los Angeles, advises on California's sales tax on software and SaaS starting January 1, 2027: what is taxable, seller's permits, contracts that run into 2027 and use tax. English and Korean. Email questions answered free.",
        ko: "LA 코리아타운의 한인 CPA Danny Kim이 2027년 1월 1일부터 시행되는 캘리포니아 소프트웨어·SaaS 판매세를 한국어로 상담합니다. 과세 여부, 판매세 허가, 2027년으로 넘어가는 계약, 사용세까지 봅니다. 이메일 문의는 무료로 답변드립니다.",
      },
    },
    eyebrow: { en: "Koreatown, Los Angeles · SB\u00a0122", ko: "LA 코리아타운 한인 CPA · SB\u00a0122" },
    h1: { en: "Software and SaaS become taxable in California on January\u00a01, 2027", ko: "2027년 1월 1일부터 소프트웨어와 SaaS에도 판매세가 붙습니다" },
    lede: {
      en: "Until now, California generally taxed software only when it came on a disc or other physical media. Under SB\u00a0122, downloads and software used online, SaaS included, are taxed too. I help companies that sell software, and businesses that pay for it, work out what is taxable and how to bill or report it. My office is in Koreatown, Los Angeles, and I work in English and Korean.",
      ko: "지금까지 캘리포니아는 대체로 디스크 같은 실물에 담긴 소프트웨어에만 판매세를 매겼습니다. SB\u00a0122에 따라 내려받는 소프트웨어와 SaaS처럼 온라인으로 쓰는 소프트웨어도 과세됩니다. 소프트웨어를 파는 회사와 소프트웨어 비용을 내는 사업체가 무엇이 과세되는지, 어떻게 청구하고 신고할지 정리해 드립니다. LA 코리아타운 사무실에서 한국어와 영어로 상담합니다.",
    },
    note: {
      title: { en: "What changes", ko: "달라지는 점" },
      items: [
        { en: "SB\u00a0122 was signed on June 29, 2026. From January 1, 2027, California sales and use tax applies to prewritten software whether it comes on a disc, is downloaded or is accessed online. SaaS is included.",
          ko: "SB\u00a0122는 2026년 6월 29일 서명됐습니다. 2027년 1월 1일부터 미리 만들어 파는 소프트웨어(prewritten software)는 디스크든, 다운로드든, 온라인 접속이든 캘리포니아 판매세·사용세 대상입니다. SaaS도 포함됩니다." },
        { en: "Custom software written for one customer stays exempt. As with other taxable sales, local and district taxes apply on top of the state rate.",
          ko: "한 고객을 위해 따로 만든 맞춤형 소프트웨어(custom software)는 계속 면세입니다. 다른 과세 판매와 마찬가지로 주 세율에 지역 세율이 더해집니다." },
        { en: "CDTFA's emergency regulations cover where a sale is taxed, contracts signed before 2027 and maintenance plans. CDTFA sent them to the Office of Administrative Law for approval on November 30, 2026, and approval is expected in December. Until then, details can change.",
          ko: "CDTFA의 긴급 규정은 어느 지역 세율을 적용할지, 2027년 전에 맺은 계약, 유지보수 계약 등을 다룹니다. CDTFA는 2026년 11월 30일 이 규정을 행정법실(OAL)에 승인 요청했고, 승인은 12월 중으로 예상됩니다. 그 전까지는 세부 내용이 바뀔 수 있습니다." },
      ],
    },
    includesTitle: { en: "What I help with", ko: "도와드리는 일" },
    includes: [
      { t: { en: "Is it taxable?", ko: "과세 대상인지 검토" },
        d: { en: "Each product or plan checked against the new rules: prewritten or custom, software or a service that is mainly human work, and bundles with hardware or support.",
             ko: "판매하는 제품과 요금제를 새 규정에 맞춰 봅니다. 기성품인지 맞춤형인지, 소프트웨어인지 사람이 하는 서비스가 중심인지, 기기나 지원 서비스와 묶어 파는지 확인합니다." } },
      { t: { en: "Seller's permit and billing", ko: "판매세 허가와 청구" },
        d: { en: "CDTFA registration if you need a permit, and invoices or subscription billing set up to charge tax at the rate for the customer's California address.",
             ko: "판매세 허가가 필요하면 CDTFA에 등록하고, 고객의 캘리포니아 주소 기준 세율로 청구되도록 인보이스나 구독 결제 설정을 맞춥니다." } },
      { t: { en: "Contracts around January 1", ko: "1월 1일 전후 계약" },
        d: { en: "Annual plans, renewals and contracts signed in late 2026 checked against CDTFA's timing rules, so you know which payments are taxed.",
             ko: "연간 요금제, 갱신, 2026년 말에 맺은 계약을 CDTFA의 시점 규정에 맞춰 보고, 어떤 결제에 세금이 붙는지 정리합니다." } },
      { t: { en: "Software you buy", ko: "사서 쓰는 소프트웨어" },
        d: { en: "Subscription and license bills checked from January on. Where a vendor doesn't charge California tax, I report the use tax.",
             ko: "1월부터 구독료와 라이선스 청구서를 확인합니다. 업체가 캘리포니아 세금을 붙이지 않은 경우 사용세를 신고합니다." } },
      { t: { en: "Returns and CDTFA letters", ko: "신고와 CDTFA 편지" },
        d: { en: "Sales tax returns that include software sales, and answers when CDTFA asks about them.",
             ko: "소프트웨어 매출을 반영해 판매세를 신고하고, CDTFA가 그에 대해 물어 오면 답합니다." } },
    ],
    includesFill: {
      t: { en: "Not sure this applies to you?", ko: "해당되는지 잘 모르겠다면" },
      d: { en: "Email me what you sell or buy and how customers get it. I'll tell you whether the change affects you.",
           ko: "무엇을 팔거나 사는지, 고객이 어떻게 받는지 이메일로 알려 주세요. 해당되는지 답해 드립니다." },
    },
    fitTitle: { en: "Who this is for", ko: "이런 사업체에 필요합니다" },
    fit: [
      { en: "Companies selling software, apps or subscriptions to customers in California, including POS, kiosk, booking and ordering systems sold to restaurants and shops.",
        ko: "캘리포니아 고객에게 소프트웨어, 앱, 구독 서비스를 파는 회사. 식당·매장에 파는 POS, 키오스크, 예약·주문 시스템도 포함됩니다." },
      { en: "Developers who build programs for clients and need to know whether the work counts as custom or prewritten.",
        ko: "고객 의뢰로 프로그램을 만드는데, 그 작업이 맞춤형인지 기성품인지 판단이 필요한 개발사." },
      { en: "Software companies outside California, including in Korea, with customers here.",
        ko: "한국 등 캘리포니아 밖에 있으면서 캘리포니아에 고객이 있는 소프트웨어 회사." },
      { en: "Businesses that pay every month for accounting, POS, design or other software and want to know what changes on the bill.",
        ko: "회계, POS, 디자인 등 소프트웨어 이용료를 매달 내면서 청구서에 무엇이 달라지는지 알고 싶은 사업체." },
    ],
    steps: [
      { t: { en: "Start with an email", ko: "이메일로 시작" },
        d: { en: "Tell me what software you sell or buy, how customers get it (download, online or on a device) and where they are. No charge.",
             ko: "어떤 소프트웨어를 팔거나 쓰는지, 고객이 어떻게 받는지(다운로드, 온라인 접속, 기기에 설치), 고객이 어디 있는지 알려 주세요. 무료입니다." } },
      { t: { en: "Scope and fee in writing", ko: "범위와 비용을 서면으로" },
        d: { en: "What I will review and a fixed fee go into an engagement letter before work starts.",
             ko: "일을 시작하기 전에 검토할 범위와 고정 비용을 업무 계약서로 정리합니다." } },
      { t: { en: "Review", ko: "검토" },
        d: { en: "I go through your products, price lists and contracts and show you what looks taxable under the new rules, and why.",
             ko: "제품, 가격표, 계약서를 보고 새 규정상 과세로 보이는 것과 그 이유를 설명드립니다." } },
      { t: { en: "Ready for 2027", ko: "2027년 준비" },
        d: { en: "Permit, billing and the first returns set up so 2027 sales are reported on time.",
             ko: "판매세 허가, 청구 방식, 첫 신고를 준비해서 2027년 매출을 기한 안에 신고하게 합니다." } },
    ],
    faq: [
      { q: { en: "We only sell SaaS. Do we have to charge sales tax now?", ko: "SaaS만 파는데, 이제 판매세를 받아야 하나요?" },
        a: { en: "From January 1, 2027, prewritten software accessed online is taxable in California, so most SaaS sold to California customers will be. Custom software written for one customer, and services that are mainly human work, stay exempt. Which side you fall on depends on what the customer actually gets.",
             ko: "2027년 1월 1일부터 온라인으로 쓰는 기성 소프트웨어는 캘리포니아에서 과세되므로, 캘리포니아 고객에게 파는 SaaS는 대부분 해당됩니다. 한 고객을 위해 만든 맞춤형 소프트웨어와 사람이 하는 일이 중심인 서비스는 계속 면세입니다. 어느 쪽인지는 고객이 실제로 받는 것이 무엇인지에 따라 달라집니다." } },
      { q: { en: "We signed a contract in December 2026. Is it taxed?", ko: "2026년 12월에 계약했는데 세금이 붙나요?" },
        a: { en: "Under CDTFA's proposed rules, the sale happens when the customer gets the right to use the software. If access starts in December 2026, payments over that contract term generally aren't taxed. If the license starts January 1, 2027, it is. Monthly renewals after January 1 count as new sales. These rules are still proposed, so check the contract against the final text.",
             ko: "CDTFA 규정안에 따르면 고객이 소프트웨어를 쓸 권리를 받는 시점에 판매가 이뤄집니다. 2026년 12월부터 바로 쓸 수 있었다면 그 계약 기간의 결제에는 대체로 세금이 붙지 않고, 라이선스가 2027년 1월 1일에 시작되면 과세됩니다. 1월 1일 이후의 월 갱신은 새 판매로 봅니다. 아직 규정안 단계이므로 최종 규정이 나오면 계약 내용과 맞춰 보셔야 합니다." } },
      { q: { en: "We only buy software. Does anything change for us?", ko: "소프트웨어를 사서 쓰기만 하는데, 달라지는 게 있나요?" },
        a: { en: "Yes. Starting in 2027, many software bills will include California sales tax. If a vendor doesn't charge it on software you use here, you generally owe use tax yourself.",
             ko: "네. 2027년부터 소프트웨어 청구서 상당수에 캘리포니아 판매세가 붙습니다. 캘리포니아에서 쓰는 소프트웨어에 업체가 세금을 붙이지 않았다면, 보통 사용세를 직접 내셔야 합니다." } },
      { q: { en: "How much does it cost?", ko: "비용은 얼마인가요?" },
        a: { en: "It depends on how many products and contracts need review. Once I know the scope, I quote a fixed fee in writing.",
             ko: "검토할 제품과 계약의 수에 따라 다릅니다. 범위를 확인한 뒤 고정 비용을 서면으로 드립니다." } },
    ],
  },
  "services/foreign-accounts-fbar": {
    price: null,
    seo: {
      title: {
        en: "Unreported Korean Accounts, FBAR & Streamlined Filing | LA Korean CPA Danny Kim",
        ko: "신고 안 한 한국 계좌 정리 · FBAR · Streamlined 상담 | LA 한인 CPA Danny Kim",
      },
      desc: {
        en: "Danny Kim, a CPA in Koreatown, Los Angeles, helps people who never reported Korean bank, brokerage or insurance accounts, or gifts from parents in Korea: late FBARs, Streamlined filing, Forms 8938, 3520 and 5471. Updated for the IRS's July 2026 removal of the Delinquent FBAR Submission Procedures and its revised Voluntary Disclosure Practice from March 31, 2027. English and Korean.",
        ko: "LA 코리아타운의 한인 CPA Danny Kim이 미국에 신고하지 않은 한국 은행·증권 계좌, 보험, 부모님께 받은 증여·상속의 정리를 한국어로 상담합니다. 늦은 FBAR, Streamlined, Form 8938·3520·5471. 2026년 7월 IRS의 늦은 FBAR 무가산세 절차 폐지와 2027년 3월 31일 시행되는 자진신고 제도(VDP) 개편을 반영했습니다.",
      },
    },
    eyebrow: { en: "Koreatown, Los Angeles · FBAR", ko: "LA 코리아타운 한인 CPA · 해외 계좌" },
    h1: { en: "Unreported Korean accounts are easier to fix before an IRS exam starts", ko: "신고하지 않은 한국 계좌, IRS\u00a0조사가 시작되기 전에 정리하세요" },
    lede: {
      en: "If you never reported a Korean bank or brokerage account, an insurance policy, or money from your parents in Korea, there are ways to come into compliance. Some of them close once the IRS opens an exam, and in July 2026 the IRS dropped the procedure that let people file late FBARs without a penalty. I handle the yearly FBAR and Form 8938 as well as catching up on years that were missed. My office is in Koreatown, Los Angeles, and I work in Korean and English.",
      ko: "한국 은행·증권 계좌, 보험, 부모님께 받은 돈을 미국에 신고하지 않으셨다면 정리할 방법이 있습니다. 다만 IRS가 세무조사를 시작하면 쓸 수 없는 방법이 있고, 2026년 7월에는 IRS가 늦은 FBAR를 가산세 없이 받아 주던 절차도 없앴습니다. 매년 FBAR·8938 신고부터 몇 년 빠진 신고 정리까지 맡습니다. LA 코리아타운 사무실에서 한국어와 영어로 상담합니다.",
    },
    note: {
      title: { en: "What changed in 2026 (as of December 2026)", ko: "2026년에 바뀐 점 (2026년 12월 기준)" },
      items: [
        { en: "July 1, 2026: the IRS took its Delinquent FBAR Submission Procedures off irs.gov without any announcement. Those procedures were the IRS's published promise that if all your income had been reported and only the FBAR was missing, a late FBAR would not be penalized. That promise is gone. Late FBARs are now filed with a written explanation, and the IRS decides case by case whether to assess a penalty.",
          ko: "2026년 7월 1일: IRS가 별도 발표 없이 '늦은 FBAR 제출 절차(Delinquent FBAR Submission Procedures)'를 홈페이지에서 내렸습니다. 소득은 모두 신고했고 FBAR만 빠진 경우 늦게 내도 가산세를 묻지 않겠다는, IRS가 공개적으로 해 온 약속이었습니다. 이 약속이 없어졌습니다. 이제는 늦은 FBAR를 사유서와 함께 내고, 가산세를 물릴지는 IRS가 건마다 판단합니다." },
        { en: "December 11, 2026: IRS Criminal Investigation (IRS-CI) announced changes to its Voluntary Disclosure Practice (VDP), for applications made on or after March 31, 2027. The VDP is for people who failed to comply on purpose. If it wasn't willful, the route is an amended or late return, or the Streamlined procedures.",
          ko: "2026년 12월 11일: IRS 형사조사국(IRS-CI)이 자진신고 제도(Voluntary Disclosure Practice, VDP) 개편을 발표했습니다. 2027년 3월 31일 이후 신청분부터 적용됩니다. VDP는 고의로 신고하지 않은 경우를 위한 제도이고, 고의가 아니면 수정신고나 기한 후 신고, 또는 Streamlined 절차를 씁니다." },
        { en: "Under the new VDP, six years are disclosed. The penalty is 20% of the tax on amended returns (25% on late returns), and with foreign accounts an extra 5% a year, which takes the place of the FBAR and other international information-return penalties. Returns are picked for full exam by risk rather than all examined, everything must be filed and paid within 120 days of acceptance, and installment plans are limited. Under the old VDP, a 75% civil fraud penalty and the willful FBAR penalty applied. I go over the details in a consultation.",
          ko: "개편 VDP는 최근 6년을 공개합니다. 가산세는 수정신고 세액의 20%(기한 후 신고는 25%)이고, 해외 계좌가 있으면 해마다 5%가 더해지는 대신 FBAR와 다른 국제 정보신고서 가산세는 따로 붙지 않습니다. 모든 건을 정밀 조사하지 않고 위험도에 따라 고르며, 승인 후 120일 안에 신고와 전액 납부를 마쳐야 하고 분납은 제한적입니다. 이전 VDP에서는 75% 민사 사기 가산세와 고의 FBAR 가산세가 붙었습니다. 자세한 내용은 상담 때 안내해 드립니다." },
        { en: "The Streamlined Filing Compliance Procedures were not changed by this announcement. They cannot be used once the IRS has started an exam of your return for any year, even an exam that has nothing to do with foreign accounts.",
          ko: "Streamlined 절차는 이번 개편으로 바뀌지 않았습니다. 다만 IRS가 어느 해든 세금 신고서 조사를 시작하면 쓸 수 없습니다. 해외 계좌와 관계없는 조사여도 마찬가지입니다." },
      ],
    },
    warn: {
      title: { en: "Penalties and interest that grow the longer it waits", ko: "늦어질수록 커지는 가산세와 이자" },
      items: [
        { en: "FBAR not filed: up to $16,536 per year's report if it wasn't willful. If the IRS decides it was willful, up to $165,353 or 50% of the account balance, whichever is greater, and criminal charges are possible.",
          ko: "FBAR 미제출: 고의가 아니어도 한 해 보고서당 최대 $16,536입니다. 고의로 판단되면 $165,353과 계좌 잔액의 50% 중 큰 금액까지 부과될 수 있고, 형사 처벌 대상이 될 수도 있습니다." },
        { en: "Form 8938 not filed: $10,000 a year. If it still isn't filed 90 days after an IRS notice, another $10,000 for every 30 days, up to $50,000 more.",
          ko: "Form 8938 미제출: 한 해 $10,000입니다. IRS 통지를 받고 90일이 지나도 내지 않으면 30일마다 $10,000씩, 최대 $50,000이 더 붙습니다." },
        { en: "Form 3520 not filed for gifts or inheritances over $100,000 a year from someone abroad: 5% of the amount for each month it is late, up to 25%.",
          ko: "Form 3520 미제출 (외국에 있는 분께 한 해 $100,000 넘게 받은 증여·상속): 받은 금액의 매달 5%, 최대 25%입니다." },
        { en: "Form 5471 not filed for a Korean company you own 10% or more of: $10,000 per form, and up to $50,000 more after an IRS notice.",
          ko: "Form 5471 미제출 (지분 10% 이상인 한국 법인): 서식 한 장당 $10,000이고, IRS 통지 후 최대 $50,000이 더 붙습니다." },
        { en: "Tax on income left off the return: interest runs from the original due date and compounds daily. An accuracy penalty of 20% can apply, or 40% when the shortfall comes from an undisclosed foreign financial asset.",
          ko: "신고에서 빠진 소득의 세금: 원래 납부기한부터 이자가 매일 복리로 붙습니다. 과소신고 가산세 20%가 붙을 수 있고, 신고하지 않은 해외 금융자산 때문이면 40%입니다." },
        { en: "Old years stay open: for a year in which Form 8938, 3520 or 5471 was required and not filed, the usual three-year period for the IRS to assess tax does not start. The IRS can come back to those years later.",
          ko: "기한이 끝나지 않습니다: Form 8938·3520·5471을 내야 했는데 내지 않은 해는 IRS가 세금을 매길 수 있는 3년 기한이 시작되지 않습니다. 오래된 해도 계속 열려 있게 됩니다." },
      ],
      foot: { en: "These are the maximums set by law, adjusted for inflation through 2026. What is actually assessed depends on the facts, and no penalty applies where the IRS accepts reasonable cause.",
              ko: "위 금액은 법이 정한 최대치(2026년 물가 조정 기준)입니다. 실제로 얼마가 부과되는지는 사안마다 다르고, IRS가 합리적 사유를 인정하면 가산세가 붙지 않습니다." },
    },
    includesTitle: { en: "What I do, case by case", ko: "경우별로 하는 일" },
    includes: [
      { t: { en: "Only the FBAR was missed", ko: "FBAR만 빠진 경우" },
        d: { en: "All the income was on your US returns, but no FBAR was filed. I file the missing FBARs with a statement of reasonable cause. With the no-penalty procedure gone, how that statement is written matters more than it used to.",
             ko: "소득은 미국 세금 신고에 모두 넣었는데 FBAR만 내지 않은 경우입니다. 빠진 해의 FBAR를 합리적 사유를 적은 사유서와 함께 냅니다. 무가산세 절차가 없어져서 사유서를 어떻게 쓰느냐가 전보다 중요해졌습니다." } },
      { t: { en: "Income missed, living in the US", ko: "소득도 빠졌고 미국에 사는 경우" },
        d: { en: "Streamlined Domestic: amended returns for three years, FBARs for six, and a one-time 5% of the highest year-end balance of the foreign assets, in place of the FBAR and other information-return penalties. You sign a statement (Form 14654) that the failure was not willful.",
             ko: "Streamlined Domestic: 3년치 수정신고와 6년치 FBAR를 내고, 해외 자산의 연말 최고 잔액의 5%를 한 번 냅니다. 이 5%가 FBAR와 정보신고서 가산세를 대신합니다. 고의가 아니었다는 진술서(Form 14654)에 본인이 서명합니다." } },
      { t: { en: "Income missed, living outside the US", ko: "해외에 사는 경우" },
        d: { en: "Streamlined Foreign: the same returns and FBARs, with no 5% penalty, if you meet the non-residency test (Form 14653). The test is strict, so I check it first.",
             ko: "Streamlined Foreign: 미국 밖 거주 요건을 충족하면 같은 서류를 내고 5% 가산세가 없습니다(Form 14653). 거주 요건이 까다로워 먼저 확인합니다." } },
      { t: { en: "Gifts or inheritance from Korea", ko: "부모님께 받은 증여·상속" },
        d: { en: "Money from parents in Korea usually isn't taxable to you, but over $100,000 in a year has to be reported on Form 3520. Late forms go in with a reasonable cause statement.",
             ko: "한국 부모님께 받은 돈은 보통 받는 사람에게 소득세가 없지만, 한 해 $100,000이 넘으면 Form 3520으로 신고해야 합니다. 늦었다면 합리적 사유를 적은 사유서와 함께 냅니다." } },
      { t: { en: "Every year after, and other cross-border work", ko: "정리 후 매년 신고와 그 밖의 국제 세무" },
        d: { en: "The yearly FBAR and Form 8938 filed on time. Form 5471 for Korean companies, the US-Korea tax treaty, and nonresident returns (1040-NR) too.",
             ko: "매년 FBAR와 Form 8938을 기한 안에 냅니다. 한국 법인 지분(Form 5471), 한미 조세조약, 비거주자 신고(1040-NR)도 맡습니다." } },
    ],
    includesFill: {
      t: { en: "Not sure which case you are?", ko: "어느 경우인지 모르겠다면" },
      d: { en: "Email me what accounts you have, roughly how much was in them, and which years were missed. I'll tell you where to start.",
           ko: "어떤 계좌가 있는지, 잔액이 대략 얼마였는지, 몇 년이 빠졌는지 이메일로 알려 주세요. 어디서부터 시작할지 답해 드립니다." },
    },
    notTitle: { en: "If it may have been willful", ko: "고의로 볼 여지가 있는 경우" },
    not: [
      { en: "If the accounts or income may have been hidden on purpose, I work on it together with a tax attorney.",
        ko: "계좌나 소득을 일부러 숨긴 것으로 볼 여지가 있으면 세무 변호사와 함께 진행합니다." },
    ],
    fitTitle: { en: "Who this is for", ko: "이런 분께 필요합니다" },
    fit: [
      { en: "Your Korean bank and brokerage accounts added up to more than $10,000 at some point in a year, and you have never filed an FBAR.",
        ko: "한국 은행·증권 계좌 잔액 합계가 한 해 중 한 번이라도 $10,000을 넘었는데 FBAR를 낸 적이 없는 분." },
      { en: "Interest, dividends, stock gains or rent from Korea never made it onto your US return.",
        ko: "한국에서 생긴 이자, 배당, 주식 매매 이익, 임대 소득을 미국 세금 신고에 넣지 않은 분." },
      { en: "You received more than $100,000 in a year from parents or family in Korea.",
        ko: "한국에 계신 부모님이나 가족에게 한 해 $100,000 넘게 받은 분." },
      { en: "You own shares in a Korean company, or have a Korean savings-type insurance policy or pension.",
        ko: "한국 법인 지분, 저축성 보험이나 연금이 있는 분." },
      { en: "You kept the Korean accounts you had before getting a green card or citizenship.",
        ko: "영주권이나 시민권을 받기 전부터 있던 한국 계좌를 그대로 두신 분." },
    ],
    steps: [
      { t: { en: "Start with an email", ko: "이메일로 시작" },
        d: { en: "Tell me what accounts you have, roughly the highest balance, which years were missed, and whether the income was reported. No charge.",
             ko: "어떤 계좌가 있는지, 대략적인 최고 잔액, 빠진 연도, 소득을 신고했는지 알려 주세요. 무료입니다." } },
      { t: { en: "First review", ko: "1단계 검토" },
        d: { en: "I go through your statements and past returns, tell you which case you are in, and lay out the options and their cost. Scope and fee go into an engagement letter first.",
             ko: "잔액 내역과 지난 세금 신고서를 보고 어느 경우인지, 어떤 방법이 있고 각각 비용이 얼마인지 설명드립니다. 범위와 비용은 먼저 업무 계약서로 정합니다." } },
      { t: { en: "Prepare and file", ko: "서류 준비와 제출" },
        d: { en: "Amended returns, FBARs and the other forms prepared, reviewed with you and filed.",
             ko: "수정신고서, FBAR, 그 밖의 서식을 준비해 함께 확인한 뒤 제출합니다." } },
      { t: { en: "After filing", ko: "제출 후" },
        d: { en: "If the IRS writes back, I answer it with you.",
             ko: "IRS에서 편지가 오면 함께 대응합니다." } },
    ],
    docsTitle: { en: "What to have ready", ko: "준비하실 서류" },
    docsNote: { en: "For the first email, rough figures are enough.", ko: "처음 이메일에는 대략적인 내용만 적으셔도 됩니다." },
    docs: [
      { en: "Year-end and highest balances for each account (Korean bank or brokerage statements)", ko: "계좌별 연말 잔액과 연중 최고 잔액 (한국 은행·증권사 잔액증명서, 거래내역)" },
      { en: "Interest, dividend and sale records from Korea", ko: "한국에서 받은 이자, 배당, 주식 매매 내역" },
      { en: "Your US tax returns for the last three to six years", ko: "최근 3~6년 미국 세금 신고서" },
      { en: "Transfer records and papers for gifts or inheritances", ko: "증여·상속 송금 내역과 관련 서류" },
      { en: "Financial statements of any Korean company you own shares in", ko: "지분이 있는 한국 법인의 재무제표" },
      { en: "Any letter you have received from the IRS", ko: "IRS에서 받은 편지가 있다면 그 편지" },
    ],
    faq: [
      { q: { en: "I missed several years of FBARs. Can I just file them now?", ko: "FBAR를 몇 년 안 냈습니다. 지금 내기만 하면 되나요?" },
        a: { en: "It depends on whether the income was reported. If it was, the late FBARs go in with a reasonable cause statement. If it wasn't, filing only the FBARs is a so-called quiet disclosure, which the IRS warns against. The returns need to be fixed too.",
             ko: "소득을 모두 신고했는지에 따라 다릅니다. 소득을 다 신고했다면 늦은 FBAR를 사유서와 함께 냅니다. 소득이 빠졌는데 FBAR만 내면 IRS가 경고하는 '조용한 신고(quiet disclosure)'가 되므로 세금 신고도 함께 고쳐야 합니다." } },
      { q: { en: "Can the IRS find out about my Korean accounts?", ko: "IRS가 제 한국 계좌를 알 수 있나요?" },
        a: { en: "Yes. Under the US-Korea FATCA agreement, Korean financial institutions report accounts held by US persons to Korea's National Tax Service, which passes the information to the IRS.",
             ko: "네. 한미 FATCA 협정에 따라 한국 금융기관은 미국 납세자의 계좌 정보를 한국 국세청에 보고하고, 이 정보가 IRS로 넘어갑니다." } },
      { q: { en: "I already got a letter from the IRS. Can I still use Streamlined?", ko: "IRS 편지를 이미 받았는데 Streamlined를 쓸 수 있나요?" },
        a: { en: "Not if the IRS has opened an exam of any year's return. Many IRS letters are not exams, though, so the first step is to read the letter. Send it to me before you reply to the IRS.",
             ko: "어느 해든 세무조사가 시작됐다면 쓸 수 없습니다. 다만 IRS 편지가 모두 조사 통지는 아니므로 편지 내용부터 확인해야 합니다. IRS에 답하시기 전에 편지를 보내 주세요." } },
      { q: { en: "Do I pay tax on money my parents in Korea gave me?", ko: "한국 부모님께 받은 돈에도 세금을 내나요?" },
        a: { en: "Usually not. If it was more than $100,000 in a year, it still has to be reported on Form 3520. The penalty for a late form can reach 25% of the amount, so it is worth fixing even when no tax is due.",
             ko: "보통은 내지 않습니다. 다만 한 해 $100,000이 넘으면 Form 3520으로 신고해야 합니다. 늦으면 받은 금액의 최대 25%까지 가산세가 붙을 수 있어, 낼 세금이 없어도 정리해 두셔야 합니다." } },
      { q: { en: "Who decides whether it was willful?", ko: "고의였는지는 누가 판단하나요?" },
        a: { en: "For Streamlined, you sign a statement under penalty of perjury that it was not willful, and the IRS can test that statement later. So I hear the facts first and tell you whether Streamlined fits before anything is filed. If it may have been willful, the VDP is reviewed together with a tax attorney.",
             ko: "Streamlined에서는 고의가 아니었다는 진술서에 본인이 위증 처벌을 전제로 서명하고, IRS는 나중에 그 내용을 따져 볼 수 있습니다. 그래서 무엇을 내기 전에 사실관계를 먼저 듣고 Streamlined가 맞는지 말씀드립니다. 고의로 볼 여지가 있으면 세무 변호사와 함께 VDP를 검토합니다." } },
      { q: { en: "How much does it cost?", ko: "비용은 얼마인가요?" },
        a: { en: "It depends on how many years, accounts and forms are involved. Email questions are free. The first review of your documents is a paid step, and after it I quote a fixed fee in writing.",
             ko: "빠진 연도, 계좌, 서식의 수에 따라 다릅니다. 이메일 문의는 무료이고, 서류를 보는 1단계 검토부터 유료입니다. 검토 후 고정 비용을 서면으로 드립니다." } },
    ],
  },
};

export default function LandingPage({ id, lang, colors, fonts, form, navigate, hrefFor }) {
  const L = LANDINGS[id];
  if (!L) return null;
  const ko = lang === "ko";
  const tx = (o) => (o ? (ko ? o.ko : o.en) : "");
  // Link to another page of the site: real href for crawlers, opened in place when possible
  const link = (p) => ({
    href: hrefFor ? hrefFor(p) : `/${p}`,
    onClick: (e) => {
      if (!navigate || e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      navigate(p);
    },
  });
  const goForm = () => {
    const el = document.getElementById("lp-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="lp" data-ko={ko ? "1" : "0"}>
      <style>{`
        .lp { --navy:${colors.navy}; --gold:${colors.gold}; --gray:${colors.gray}; --line:${colors.lightGray}; }
        .lp[data-ko="1"] { word-break: keep-all; overflow-wrap: anywhere; }
        .lp-hero { background: linear-gradient(165deg, ${colors.navy} 0%, #24324a 100%); color:#fff;
          padding: clamp(120px, 15vw, 160px) clamp(16px, 5vw, 40px) clamp(56px, 7vw, 80px); }
        .lp-in { max-width: 1040px; margin: 0 auto; }
        .lp-eyebrow { font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: ${colors.lightGold}; font-weight: 600; margin-bottom: 18px; }
        .lp-h1 { font-family: ${fonts.display}; font-weight: 400; font-size: clamp(32px, 5.4vw, 54px); line-height: 1.12; margin: 0 0 20px; max-width: 18ch; }
        .lp[data-ko="1"] .lp-h1 { font-family: ${fonts.sans}; font-weight: 700; letter-spacing: -0.5px; max-width: 20ch; }
        .lp-lede { font-size: clamp(16px, 1.9vw, 19px); line-height: 1.7; color: #ffffffcc; max-width: 62ch; margin: 0 0 30px; }
        .lp-cta { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
        .lp-btn { display: inline-block; text-decoration: none; cursor: pointer; border: 0; font-family: ${fonts.sans};
          font-size: 15px; font-weight: 700; padding: 15px 26px; border-radius: 3px; }
        .lp-btn-gold { background: linear-gradient(135deg, ${colors.gold}, ${colors.lightGold}); color: ${colors.darkNavy}; }
        .lp-btn-line { background: transparent; color: #fff; border: 1px solid #ffffff66; }
        .lp-mailnote { margin: 16px 0 0; font-size: 14px; line-height: 1.6; color: #ffffffa6; max-width: 60ch; }
        .lp-price { margin-top: 18px; font-size: 15px; color: ${colors.lightGold}; font-weight: 600; }
        .lp-sec { padding: clamp(48px, 7vw, 80px) clamp(16px, 5vw, 40px); }
        .lp-sec.alt { background: #F6F4F0; }
        .lp-h2 { font-family: ${fonts.display}; font-weight: 400; font-size: clamp(26px, 3.4vw, 36px); color: ${colors.navy}; margin: 0 0 28px; }
        .lp[data-ko="1"] .lp-h2 { font-family: ${fonts.sans}; font-weight: 700; }
        .lp-note { background: #fff; border: 1px solid ${colors.lightGray}; border-left: 4px solid ${colors.gold}; padding: 22px 24px; }
        .lp-note h3 { font-size: 16px; color: ${colors.navy}; margin: 0 0 12px; }
        .lp-note ul, .lp-fit ul { margin: 0; padding-left: 20px; }
        .lp-note li, .lp-fit li { font-size: 15.5px; line-height: 1.7; color: #374151; margin-bottom: 8px; }
        .lp-warn { margin-top: 20px; border-left-color: #A33A2B; }
        .lp-warn h3 { color: #8A2E22; }
        .lp-warn-foot { margin: 6px 0 0; font-size: 14px; line-height: 1.65; color: ${colors.gray}; }
        .lp-grid { display: grid; grid-template-columns: 1fr; gap: 16px; }
        @media (min-width: 600px) { .lp-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1000px) { .lp-grid { grid-template-columns: repeat(var(--cols), 1fr); } }
        .lp-note li a { color: ${colors.navy}; font-weight: 600; white-space: nowrap; text-decoration: none; border-bottom: 1px solid ${colors.navy}40; }
        .lp-promo { display: grid; grid-template-columns: 1fr; gap: 14px 28px; align-items: center; background: ${colors.navy}; color: #fff;
          border-left: 4px solid ${colors.gold}; padding: 24px 26px; }
        @media (min-width: 820px) { .lp-promo { grid-template-columns: 1fr auto; } }
        .lp-promo h3 { margin: 0 0 6px; font-size: 18px; color: #fff; }
        .lp-promo p { margin: 0; font-size: 15px; line-height: 1.7; color: #ffffffcc; }
        .lp-promo .lp-promo-price { display: block; margin-top: 8px; color: ${colors.lightGold}; font-weight: 600; }
        .lp-promo-btns { display: flex; flex-wrap: wrap; gap: 10px; }
        .lp-promo-btns a { text-decoration: none; }
        .lp-card-fill { display: block; text-decoration: none; background: #F6F4F0; border: 1px dashed ${colors.gold}99; border-top: 3px solid ${colors.gold}; }
        .lp-card-fill span { display: inline-block; margin-top: 12px; font-size: 14px; font-weight: 700; color: ${colors.navy}; border-bottom: 1px solid ${colors.navy}40; }
        .lp-card { background: #fff; border: 1px solid ${colors.lightGray}; border-top: 3px solid ${colors.navy}; padding: 22px 22px 20px; }
        .lp-card h3 { font-size: 16px; color: ${colors.navy}; margin: 0 0 8px; }
        .lp-card p { font-size: 14.5px; line-height: 1.7; color: ${colors.gray}; margin: 0; }
        .lp-two { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
        .lp-steps { counter-reset: s; list-style: none; margin: 0; padding: 0; }
        .lp-steps li { position: relative; padding: 0 0 20px 52px; }
        .lp-steps li::before { counter-increment: s; content: counter(s); position: absolute; left: 0; top: 0;
          width: 36px; height: 36px; border-radius: 50%; background: ${colors.navy}; color: #fff;
          display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 15px; }
        .lp-steps b { display: block; color: ${colors.navy}; font-size: 16px; margin-bottom: 4px; }
        .lp-steps span { font-size: 14.5px; line-height: 1.7; color: ${colors.gray}; }
        .lp-steps-row { display: grid; grid-template-columns: 1fr; gap: 4px; }
        @media (min-width: 821px) { .lp-steps-row { grid-template-columns: repeat(var(--n), 1fr); gap: 32px; } .lp-steps-row li { padding-bottom: 0; } }
        .lp-fit-cta { margin-top: 28px; padding: 20px 22px; background: #fff; border: 1px solid ${colors.lightGray}; border-radius: 4px; }
        .lp-fit-cta p { margin: 0 0 14px; font-size: 15px; line-height: 1.6; color: #374151; }
        .lp-btn-navy { background: ${colors.navy}; color: #fff; padding: 12px 22px; font-size: 14.5px; }
        .lp-docs { margin-top: 44px; background: #fff; border: 1px solid ${colors.lightGray}; border-radius: 4px; padding: 26px 26px 16px; }
        .lp-docs h2 { font-family: ${fonts.display}; font-weight: 400; font-size: clamp(22px, 2.6vw, 26px); color: ${colors.navy}; margin: 0 0 6px; }
        .lp[data-ko="1"] .lp-docs h2 { font-family: ${fonts.sans}; font-weight: 700; }
        .lp-docs-note { margin: 0 0 6px; font-size: 14.5px; line-height: 1.6; color: ${colors.gray}; }
        .lp-docs ul { list-style: none; margin: 12px 0 0; padding: 0; display: grid; grid-template-columns: 1fr; column-gap: 36px; }
        @media (min-width: 700px) { .lp-docs ul { grid-template-columns: 1fr 1fr; } }
        .lp-docs li { position: relative; padding: 11px 0 11px 28px; border-top: 1px solid ${colors.lightGray}; font-size: 15px; line-height: 1.55; color: #374151; }
        .lp-docs li::before { content: ""; position: absolute; left: 2px; top: 15px; width: 12px; height: 12px; border: 1.5px solid ${colors.gold}; border-radius: 2px; }
        .lp-not { margin-top: 28px; font-size: 14.5px; line-height: 1.7; color: #374151; background: #fff; border: 1px dashed #c9c3b8; padding: 16px 18px; }
        .lp-faq details { border-bottom: 1px solid ${colors.lightGray}; padding: 16px 0; }
        .lp-faq summary { cursor: pointer; font-weight: 600; color: ${colors.navy}; font-size: 16px; line-height: 1.5; }
        .lp-faq p { margin: 10px 0 0; font-size: 15px; line-height: 1.75; color: #374151; }
        .lp-faq .lp-faq-link a { color: ${colors.navy}; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
        #lp-form { scroll-margin-top: 80px; }
        .lp-contact { display: grid; grid-template-columns: 1fr 1.25fr; gap: 40px; align-items: start; }
        .lp-contact .lp-ph { font-size: 26px; font-weight: 700; color: ${colors.navy}; text-decoration: none; }
        .lp-contact .lp-mail { font-size: clamp(20px, 2.4vw, 24px); border-bottom: 2px solid ${colors.gold}; padding-bottom: 2px; overflow-wrap: anywhere; }
        .lp-small { font-size: 12.5px; color: ${colors.gray}; line-height: 1.6; margin-top: 28px; }
        @media (max-width: 820px) {
          .lp-two, .lp-contact { grid-template-columns: 1fr; gap: 28px; }
          .lp-btn { flex: 1 1 auto; text-align: center; }
        }
      `}</style>

      <div>
        <header className="lp-hero">
          <div className="lp-in">
            <div className="lp-eyebrow">{tx(L.eyebrow)}</div>
            <h1 className="lp-h1">{tx(L.h1)}</h1>
            <p className="lp-lede">{tx(L.lede)}</p>
            <div className="lp-cta">
              <button type="button" className="lp-btn lp-btn-gold" onClick={goForm}>{ko ? "이메일로 문의하기" : "Email your question"}</button>
              <a className="lp-btn lp-btn-line" href={TEL}>{ko ? `전화 ${PHONE}` : `Call ${PHONE}`}</a>
            </div>
            <p className="lp-mailnote">{ko
              ? "이메일 문의는 무료로 답변드리며, 전화보다 대개 더 빠르고 정확합니다."
              : "Email questions are answered at no charge, usually faster and more precisely than a call."}</p>
            {L.price && <div className="lp-price">{tx(L.price)}</div>}
          </div>
        </header>

        {(L.note || L.warn) && (
          <section className="lp-sec alt">
            {L.note && (
              <div className="lp-in lp-note">
                <h3>{tx(L.note.title)}</h3>
                <ul>{L.note.items.map((it, i) => (
                  <li key={i}>{tx(it)}{it.to && <>{" "}<a {...link(it.to)}>{ko ? "자세히 →" : "Details →"}</a></>}</li>
                ))}</ul>
              </div>
            )}
            {L.warn && (
              <div className="lp-in lp-note lp-warn">
                <h3>{tx(L.warn.title)}</h3>
                <ul>{L.warn.items.map((it, i) => <li key={i}>{tx(it)}</li>)}</ul>
                {L.warn.foot && <p className="lp-warn-foot">{tx(L.warn.foot)}</p>}
              </div>
            )}
          </section>
        )}

        {L.promo && (
          <section className={L.note ? "lp-sec alt" : "lp-sec"} style={L.note ? { paddingTop: 0 } : undefined}>
            <div className="lp-in lp-promo">
              <div>
                <h3>{tx(L.promo.k)}</h3>
                <p>{tx(L.promo.d)}
                  {L.promo.to === "services/letter-review" && (
                    <span className="lp-promo-price">{ko ? LR_PRICE_TEXT.ko : LR_PRICE_TEXT.en.charAt(0).toUpperCase() + LR_PRICE_TEXT.en.slice(1)}</span>
                  )}
                </p>
              </div>
              <div className="lp-promo-btns">
                <a className="lp-btn lp-btn-gold" {...link(L.promo.to)}>{tx(L.promo.a)}</a>
                {L.promo.to2 && <a className="lp-btn lp-btn-line" {...link(L.promo.to2)}>{tx(L.promo.a2)}</a>}
              </div>
            </div>
          </section>
        )}

        <section className="lp-sec">
          <div className="lp-in">
            <h2 className="lp-h2">{tx(L.includesTitle)}</h2>
            <div className="lp-grid" style={{ "--cols": ((L.includes.length + (L.includesFill ? 1 : 0)) % 3 === 0) ? 3 : 4 }}>
              {L.includes.map((c, i) => (
                <div className="lp-card" key={i}>
                  <h3>{tx(c.t)}</h3>
                  <p>{tx(c.d)}</p>
                </div>
              ))}
              {L.includesFill && (
                <a className="lp-card lp-card-fill" href="mailto:info.dkcpa@gmail.com">
                  <h3>{tx(L.includesFill.t)}</h3>
                  <p>{tx(L.includesFill.d)}</p>
                  <span>info.dkcpa@gmail.com →</span>
                </a>
              )}
            </div>
            {L.not && (
              <div className="lp-not">
                <b>{tx(L.notTitle)}</b>{" "}
                {L.not.map((n, i) => <span key={i}>{tx(n)} </span>)}
              </div>
            )}
          </div>
        </section>

        <section className="lp-sec alt">
          {L.fit ? (
            <div className="lp-in lp-two">
              <div className="lp-fit">
                <h2 className="lp-h2">{tx(L.fitTitle)}</h2>
                <ul>{L.fit.map((f, i) => <li key={i}>{tx(f)}</li>)}</ul>
                <div className="lp-fit-cta">
                  <p>{ko ? "해당된다면 먼저 이메일로 물어보세요. 이메일 문의는 무료입니다." : "If this sounds like you, email me first. Email questions are free."}</p>
                  <button type="button" className="lp-btn lp-btn-navy" onClick={goForm}>{ko ? "이메일로 문의하기" : "Email your question"}</button>
                </div>
              </div>
              <div>
                <h2 className="lp-h2">{ko ? "진행 방식" : "How it starts"}</h2>
                <ol className="lp-steps">
                  {L.steps.map((s, i) => (
                    <li key={i}><b>{tx(s.t)}</b><span>{tx(s.d)}</span></li>
                  ))}
                </ol>
              </div>
            </div>
          ) : (
            <div className="lp-in">
              <h2 className="lp-h2">{ko ? "진행 방식" : "How it starts"}</h2>
              <ol className="lp-steps lp-steps-row" style={{ "--n": L.steps.length }}>
                {L.steps.map((s, i) => (
                  <li key={i}><b>{tx(s.t)}</b><span>{tx(s.d)}</span></li>
                ))}
              </ol>
            </div>
          )}
          {L.docs && (
            <div className="lp-in">
              <div className="lp-docs">
                <h2>{tx(L.docsTitle)}</h2>
                {L.docsNote && <p className="lp-docs-note">{tx(L.docsNote)}</p>}
                <ul>{L.docs.map((d, i) => <li key={i}>{tx(d)}</li>)}</ul>
              </div>
            </div>
          )}
        </section>

        <section className="lp-sec">
          <div className="lp-in lp-faq">
            <h2 className="lp-h2">{ko ? "자주 묻는 질문" : "Questions people ask"}</h2>
            {L.faq.map((f, i) => (
              <details key={i}>
                <summary>{tx(f.q)}</summary>
                <p>{tx(f.a)}</p>
                {f.link && <p className="lp-faq-link"><a href={f.link.href} target="_blank" rel="noopener noreferrer">{tx(f.link)}</a></p>}
              </details>
            ))}
          </div>
        </section>

        {L.stories && <ClientStories ids={L.stories} lang={lang} colors={colors} fonts={fonts} background="#F6F4F0" />}

        <ReviewsSection lang={lang} />

        <section className="lp-sec alt" id="lp-form">
          <div className="lp-in lp-contact">
            <div>
              <h2 className="lp-h2">{ko ? "이메일로 문의해 주세요" : "Email me your question"}</h2>
              <p style={{ fontSize: 15.5, lineHeight: 1.7, color: "#374151", margin: "0 0 18px" }}>
                {ko
                  ? "이메일 문의는 무료로 답변드립니다. 내용을 확인하고 답할 수 있어서 전화보다 대개 더 빠르고 정확합니다. 한국어나 영어로 쓰시거나 옆의 양식을 이용해 주세요."
                  : "Email questions are answered at no charge, usually faster and more precisely than a call, because I can check the details before I reply. Write in Korean or English, or use the form."}
              </p>
              <a className="lp-ph lp-mail" href="mailto:info.dkcpa@gmail.com">info.dkcpa@gmail.com</a>
              <p style={{ fontSize: 14.5, lineHeight: 1.8, color: colors.gray, marginTop: 14 }}>
                {ko ? "전화" : "Phone"} <a href={TEL} style={{ color: colors.navy, fontWeight: 600, textDecoration: "none" }}>{PHONE}</a><br />611 S Catalina St, Ste 216<br />Los Angeles, CA 90005
              </p>
              <p className="lp-small">
                {ko
                  ? "이 페이지는 일반적인 안내이며, 개별 상황에 대한 세무 조언이 아닙니다."
                  : "This page is general information, not tax advice for your situation."}
              </p>
            </div>
            <div>{form}</div>
          </div>
        </section>
      </div>
    </div>
  );
}
