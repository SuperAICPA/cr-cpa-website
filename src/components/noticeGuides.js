/* ============================================================
   Notice guides: /notices and /notices/<slug>  (Korean: /ko/notices/...)
   One entry per common IRS / FTB / CDTFA letter.
   Facts checked against the agency pages listed in `sources`
   (reviewed December 2026). When an agency changes a rule,
   update the entry and REVIEWED below.
   ============================================================ */

export const REVIEWED = { en: "December 2026", ko: "2026년 12월" };

export const AGENCIES = [
  { id: "IRS", en: "IRS (federal)", ko: "IRS (연방 국세청)" },
  { id: "FTB", en: "FTB (California income tax)", ko: "FTB (캘리포니아 소득세)" },
  { id: "CDTFA", en: "CDTFA (California sales tax)", ko: "CDTFA (캘리포니아 판매세)" },
];

export const NOTICE_GUIDES = [
  // ── IRS CP14 ────────────────────────────────────────────────
  {
    slug: "irs-cp14",
    agency: "IRS",
    code: "CP14",
    name: { en: "Balance due, first bill", ko: "미납 세금 첫 청구서" },
    h1: { en: "IRS Notice CP14: you have a balance due", ko: "IRS CP14: 내야 할 세금이 남아 있다는 통지서" },
    seo: {
      title: { en: "IRS CP14 Notice Explained: Balance Due and What to Do", ko: "IRS CP14 통지서 뜻과 대처 방법" },
      desc: {
        en: "CP14 is the IRS's first bill for tax left unpaid on a filed return. When it's due, how to pay or set up a payment plan, and what follows if it sits.",
        ko: "CP14는 신고 후 남은 세금에 대한 IRS의 첫 청구서입니다. 납부 기한, 분할 납부 방법, 그냥 두면 이어지는 절차를 한국어로 정리했습니다.",
      },
    },
    lede: {
      en: "The IRS sends a CP14 when it has processed a return and part of the tax is still unpaid. It is a bill: it shows the amount, the due date and the ways to pay.",
      ko: "CP14는 IRS가 신고서를 처리했는데 세금 일부가 아직 납부되지 않았을 때 보내는 청구서입니다. 금액, 납부 기한, 내는 방법이 적혀 있습니다.",
    },
    facts: {
      what: {
        en: "The first balance-due notice on an individual tax account. A business account usually gets a CP161 instead.",
        ko: "개인 세금 계정의 첫 체납 통지입니다. 사업체 계정은 보통 CP161을 받습니다.",
      },
      deadline: {
        en: "The due date printed on the notice, generally 21 days out. If the balance stays unpaid for 60 days, the IRS can start collection.",
        ko: "편지에 적힌 납부 기한이며 보통 21일입니다. 60일이 지나도록 내지 않으면 IRS는 징수 절차를 시작할 수 있습니다.",
      },
      todo: {
        en: "Check the amount against your own records. Then pay in full, or set up a payment plan before the due date.",
        ko: "금액이 본인 기록과 맞는지 먼저 확인하세요. 그다음 전액을 내거나, 기한 전에 분할 납부를 신청하시면 됩니다.",
      },
    },
    sections: [
      {
        h: { en: "Why you got it", ko: "이 편지가 온 이유" },
        p: [{
          en: "Most of the time the return showed tax due and it wasn't paid in full by the filing deadline. The same letter also goes out when a payment was made but hasn't posted yet, or was applied to a different tax year.",
          ko: "대부분은 신고서에 납부할 세금이 있었는데 신고 기한까지 다 내지 못한 경우입니다. 돈을 냈는데 아직 반영되지 않았거나, 다른 연도로 들어간 경우에도 같은 편지가 옵니다.",
        }],
      },
      {
        h: { en: "What to check first", ko: "먼저 확인할 것" },
        list: [
          { en: "The tax year and the amount. Do they match the balance on your return?",
            ko: "연도와 금액. 신고서에 적힌 납부액과 맞는지 보세요." },
          { en: "Payments you already made: dates, amounts and confirmation numbers. If you paid and it isn't showing, you'll need that proof.",
            ko: "이미 낸 세금의 날짜, 금액, 확인 번호. 냈는데 반영이 안 됐다면 그 증빙이 필요합니다." },
          { en: "The due date. If you pay the full amount by then, no more interest is added to it.",
            ko: "납부 기한. 그날까지 전액을 내면 이자가 더 붙지 않습니다." },
          { en: "That it really is from the IRS. A real CP14 comes by mail and points you to IRS.gov or a check payable to the U.S. Treasury. The IRS doesn't ask for gift cards, wire transfers or crypto.",
            ko: "진짜 IRS 편지인지. 진짜 CP14는 우편으로 오고, IRS.gov 납부나 미 재무부(U.S. Treasury) 앞 수표를 안내합니다. 상품권, 송금, 암호화폐로 내라고 하지 않습니다." },
        ],
      },
      {
        h: { en: "Your options", ko: "할 수 있는 일" },
        list: [
          { en: "Pay in full by the due date: IRS Direct Pay from a bank account, EFTPS, or a check mailed with the payment stub at the bottom of the notice.",
            ko: "기한까지 전액 납부. IRS Direct Pay(은행 계좌 이체), EFTPS, 또는 편지 아래쪽 납부 용지를 동봉한 수표로 냅니다." },
          { en: "Can't pay it all? Pay what you can now and request a payment plan. The online payment agreement is the quickest way, and Form 9465 works by mail.",
            ko: "한 번에 못 내시면 지금 낼 수 있는 만큼 내고 분할 납부를 신청하세요. 온라인 신청(Online Payment Agreement)이 가장 빠르고, 우편으로는 Form 9465를 씁니다." },
          { en: "Amount looks wrong? Call the number on the notice before the due date, with proof ready, such as a canceled check or an amended return.",
            ko: "금액이 틀렸다면 기한 전에 편지에 적힌 번호로 전화하세요. 결제된 수표나 수정 신고서 같은 증빙을 준비해 두시면 됩니다." },
          { en: "If paying would leave you short for basic living costs, a temporary collection delay or an offer in compromise may apply. Check eligibility before paying any application fee.",
            ko: "세금을 내면 기본 생활비가 모자라는 상황이라면 징수 유예나 세금 감액 합의(offer in compromise)를 검토할 수 있습니다. 신청비를 내기 전에 자격부터 확인하세요." },
        ],
      },
      {
        h: { en: "If it sits", ko: "그냥 두면" },
        p: [{
          en: "Interest keeps running on the unpaid balance and a late-payment penalty is added each month. The IRS follows up with reminder notices, CP501 and then CP503, and after that a CP504, which is a notice of intent to levy. It can also file a Notice of Federal Tax Lien, a public record that can make borrowing harder.",
          ko: "남은 금액에 이자가 계속 붙고, 납부 지연 벌금도 달마다 더해집니다. IRS는 CP501, CP503 같은 독촉장을 보내고, 그다음 압류 예고인 CP504를 보냅니다. 공개 기록으로 남는 연방 세금 선취특권(Notice of Federal Tax Lien)을 등록할 수도 있고, 그러면 대출 등에 영향을 줍니다.",
        }],
      },
    ],
    related: ["irs-cp504", "irs-lt11-letter-1058", "irs-cp2000"],
    sources: [
      { label: "IRS: Understanding your CP14 notice", url: "https://www.irs.gov/individuals/understanding-your-cp14-notice" },
      { label: "Taxpayer Advocate Service: Notice CP14", url: "https://www.taxpayeradvocate.irs.gov/notices/notice-cp14" },
    ],
  },

  // ── IRS CP2000 ──────────────────────────────────────────────
  {
    slug: "irs-cp2000",
    agency: "IRS",
    code: "CP2000",
    name: { en: "Income mismatch, proposed changes", ko: "소득 불일치, 변경 제안" },
    h1: { en: "IRS Notice CP2000: the IRS proposes changes to your return", ko: "IRS CP2000: 신고 내용을 바꾸겠다는 IRS의 제안서" },
    seo: {
      title: { en: "IRS CP2000 Notice Explained: Income Mismatch and How to Respond", ko: "IRS CP2000 통지서 뜻과 답변 방법" },
      desc: {
        en: "A CP2000 means income reported to the IRS doesn't match your return. What it is, how to agree or disagree, the response date, and what happens if you don't answer.",
        ko: "CP2000은 IRS에 보고된 소득이 신고서와 다를 때 옵니다. 무슨 편지인지, 동의·이의 답변 방법, 회신 기한, 답하지 않으면 생기는 일을 한국어로 정리했습니다.",
      },
    },
    lede: {
      en: "Employers, banks, brokers and payment apps report what they paid you to the IRS. When those reports don't match your return, the IRS sends a CP2000 proposing new figures. It isn't a bill yet, but it needs an answer by the date on the notice.",
      ko: "고용주, 은행, 증권사, 결제 앱은 지급한 금액을 IRS에 보고합니다. 이 보고가 신고서와 맞지 않으면 IRS가 새 금액을 제안하는 CP2000을 보냅니다. 아직 청구서는 아니지만, 편지에 적힌 날짜까지 답해야 합니다.",
    },
    facts: {
      what: {
        en: "A proposal to change your tax based on W-2s, 1099s and other third-party reports. The change can raise your tax, lower it or leave it the same.",
        ko: "W-2, 1099 등 제3자 보고를 근거로 세금을 조정하겠다는 제안입니다. 세금이 늘 수도, 줄 수도, 그대로일 수도 있습니다.",
      },
      deadline: {
        en: "The response date printed on the notice, usually about 30 days from the notice date.",
        ko: "편지에 적힌 회신 기한이며, 보통 편지 날짜로부터 30일 정도입니다.",
      },
      todo: {
        en: "Go through each item the IRS added, compare it with your records, and send back the response form saying whether you agree, with documents.",
        ko: "IRS가 추가한 항목을 하나씩 본인 기록과 비교한 뒤, 동의 여부를 표시한 회신서를 서류와 함께 보내세요.",
      },
    },
    sections: [
      {
        h: { en: "Why you got it", ko: "이 편지가 온 이유" },
        p: [{
          en: "The usual cause is a 1099 that never made it onto the return: bank interest, a brokerage account, freelance pay, or a 1099-K from a payment app. A W-2 from a second job is another. Stock sales reported without cost basis come up often too, because the IRS then counts the whole sale price as profit. Sometimes the income was reported, just on a different line than the IRS expected.",
          ko: "흔한 원인은 신고서에 빠진 1099입니다. 은행 이자, 증권 계좌, 프리랜서 수입, 결제 앱의 1099-K 같은 것들입니다. 두 번째 직장의 W-2가 빠진 경우도 있습니다. 주식 매도가 취득가(cost basis) 없이 보고돼 IRS가 매도 금액 전체를 이익으로 계산한 경우도 많습니다. 소득을 신고하긴 했는데 IRS가 예상한 줄과 다른 곳에 적은 경우도 있습니다.",
        }],
      },
      {
        h: { en: "What to check", ko: "확인할 것" },
        list: [
          { en: "Each payer and amount the IRS lists. Is it already on your return somewhere else?",
            ko: "IRS가 적은 지급처와 금액 하나하나. 신고서 다른 줄에 이미 들어가 있지 않은지." },
          { en: "Whether it's really your income. Joint accounts and 1099s issued under the wrong SSN happen.",
            ko: "정말 본인 소득인지. 공동 계좌이거나 1099가 본인 SSN으로 잘못 발행된 경우도 있습니다." },
          { en: "For stock or crypto sales, the cost basis. Your broker's year-end statement usually has it.",
            ko: "주식이나 암호화폐 매도라면 취득가. 증권사 연말 명세서에 보통 나와 있습니다." },
          { en: "Any penalty the IRS added, such as the accuracy-related penalty. An explanation sometimes gets it removed.",
            ko: "정확성 관련 벌금(accuracy-related penalty) 같은 벌금이 붙었는지. 사유를 설명하면 빠지는 경우도 있습니다." },
        ],
      },
      {
        h: { en: "How to respond", ko: "답변하는 방법" },
        list: [
          { en: "You agree: sign the response form and pay, or set up a payment plan. If you have nothing else to change, you don't need to file an amended return.",
            ko: "동의하는 경우: 회신서에 서명하고 세금을 내거나 분할 납부를 신청합니다. 다른 변경 사항이 없다면 수정 신고서는 내지 않아도 됩니다." },
          { en: "You disagree in whole or in part: mark it on the form, explain why, and attach proof, such as a corrected 1099 or the broker's cost basis statement.",
            ko: "전부 또는 일부 동의하지 않는 경우: 회신서에 표시하고 이유를 적은 뒤, 수정된 1099나 증권사 취득가 명세서 같은 증빙을 붙입니다." },
          { en: "Sending it: mail it to the address on the notice, fax it, or use the IRS document upload tool if the notice gives you an access code.",
            ko: "보내는 방법: 편지에 적힌 주소로 우편, 팩스, 또는 편지에 접속 코드가 있으면 IRS 문서 업로드 도구를 씁니다." },
          { en: "Need more time? Call the number on the notice before the response date.",
            ko: "시간이 더 필요하면 회신 기한 전에 편지에 적힌 번호로 전화하세요." },
        ],
      },
      {
        h: { en: "Is this an audit?", ko: "세무조사인가요?" },
        p: [{
          en: "Not in the usual sense. The IRS describes it as a review of your return by mail (Publication 5181), and the whole exchange happens in writing.",
          ko: "일반적인 의미의 세무조사는 아닙니다. IRS는 이를 우편으로 하는 신고서 검토라고 설명하며(Publication 5181), 모든 과정이 서면으로 진행됩니다.",
        }],
      },
      {
        h: { en: "If you don't respond", ko: "답하지 않으면" },
        p: [{
          en: "The IRS may send another notice and a bill for the proposed amount. Usually the next step is a statutory notice of deficiency, which gives you 90 days to petition the U.S. Tax Court. After that the tax is assessed and collection notices follow. Once an IRS change stands, California's Franchise Tax Board often makes a matching change to your state return.",
          ko: "IRS는 다른 통지와 함께 제안한 금액의 청구서를 보낼 수 있습니다. 보통 그다음 단계는 법정 결손 통지(statutory notice of deficiency)이고, 이 통지를 받으면 연방 조세법원(U.S. Tax Court)에 청구할 수 있는 기간이 90일로 정해집니다. 그 뒤에는 세금이 확정되고 징수 통지가 이어집니다. IRS 변경이 확정되면 캘리포니아 FTB도 같은 내용으로 주 세금을 조정하는 경우가 많습니다.",
        }],
      },
    ],
    related: ["irs-cp14", "ftb-notice-of-proposed-assessment", "irs-letter-5071c"],
    sources: [
      { label: "IRS: Understanding your CP2000 series notice", url: "https://www.irs.gov/individuals/understanding-your-cp2000-series-notice" },
    ],
  },

  // ── IRS CP504 ───────────────────────────────────────────────
  {
    slug: "irs-cp504",
    agency: "IRS",
    code: "CP504",
    name: { en: "Notice of intent to levy", ko: "압류 예고" },
    h1: { en: "IRS Notice CP504: notice of intent to levy", ko: "IRS CP504: 압류 예고 통지서" },
    seo: {
      title: { en: "IRS CP504 Notice Explained: Intent to Levy and What to Do Now", ko: "IRS CP504 통지서 뜻과 지금 해야 할 일" },
      desc: {
        en: "CP504 is the IRS's notice of intent to levy. What the IRS can take, how to stop it with payment or a payment plan, and what comes after.",
        ko: "CP504는 IRS의 압류 예고장입니다. IRS가 가져갈 수 있는 것, 납부나 분할 납부로 막는 방법, 다음 단계를 한국어로 정리했습니다.",
      },
    },
    lede: {
      en: "A CP504 comes after earlier balance-due notices went unpaid. It says the IRS intends to levy. A state tax refund can be taken right away, and the IRS is getting ready to go after other property.",
      ko: "CP504는 앞선 체납 통지에도 세금이 납부되지 않았을 때 옵니다. 압류하겠다는 예고이며, 주 세금 환급금은 바로 가져갈 수 있고 다른 재산 압류도 준비하는 단계입니다.",
    },
    facts: {
      what: {
        en: "Notice of Intent to Levy under Internal Revenue Code section 6331(d), the last reminder before collection action.",
        ko: "연방 세법 6331(d)조에 따른 압류 예고로, 징수 조치 전 마지막 독촉입니다.",
      },
      deadline: {
        en: "Act right away. The notice shows a date, but collection can begin without another notice.",
        ko: "바로 움직이셔야 합니다. 편지에 날짜가 있지만, 추가 통지 없이 징수가 시작될 수 있습니다.",
      },
      todo: {
        en: "Pay the balance, or pay what you can and call the number on the notice to set up a payment plan.",
        ko: "전액을 내거나, 낼 수 있는 만큼 낸 뒤 편지에 적힌 번호로 전화해 분할 납부를 정하세요.",
      },
    },
    sections: [
      {
        h: { en: "What the IRS can take", ko: "IRS가 가져갈 수 있는 것" },
        p: [{
          en: "First, any state tax refund you're due. If a balance remains, the IRS sends a notice of your right to a hearing, if you haven't had one, before going further. After that it can levy wages, commissions, bank accounts, business assets, a car or home, and Social Security benefits. It can also file a Notice of Federal Tax Lien, and seriously delinquent tax debt can lead to a passport being denied or revoked.",
          ko: "먼저 받을 예정인 주 세금 환급금입니다. 그래도 남으면, 아직 받지 않으셨다면 심리 청구 권리 통지를 먼저 보낸 뒤 더 나아갑니다. 그다음에는 급여, 커미션, 은행 계좌, 사업 자산, 자동차나 집, 소셜시큐리티 연금까지 압류할 수 있습니다. 연방 세금 선취특권(lien)을 등록할 수 있고, 체납액이 큰 경우 여권 발급이 거부되거나 취소될 수도 있습니다.",
        }],
      },
      {
        h: { en: "What to check", ko: "확인할 것" },
        list: [
          { en: "Which tax years are listed. One CP504 often covers several years.",
            ko: "어느 연도들이 적혀 있는지. CP504 하나에 여러 해가 묶여 오는 경우가 많습니다." },
          { en: "Whether payments you already made are credited. If you paid or set up a plan, still call to make sure the account shows it.",
            ko: "이미 낸 돈이 반영됐는지. 냈거나 분할 납부를 정했더라도 계정에 반영됐는지 전화로 확인하세요." },
          { en: "Whether every return is filed. A payment plan generally requires that.",
            ko: "신고하지 않은 연도가 없는지. 분할 납부를 받으려면 보통 모든 신고가 끝나 있어야 합니다." },
        ],
      },
      {
        h: { en: "Your options", ko: "할 수 있는 일" },
        list: [
          { en: "Pay in full online, or mail a check with the bottom part of the notice.",
            ko: "온라인으로 전액을 내거나, 편지 아래쪽 용지와 함께 수표를 우편으로 보냅니다." },
          { en: "Payment plan: if you owe $50,000 or less in combined tax, penalties and interest, the online payment agreement is the fastest route. Otherwise call the number on the notice or use Form 9465.",
            ko: "분할 납부: 세금, 벌금, 이자를 합쳐 5만 달러 이하라면 온라인 신청이 가장 빠릅니다. 그 이상이면 편지에 적힌 번호로 전화하거나 Form 9465를 씁니다." },
          { en: "Disagree with the amount? Call the number on the notice. To contest the collection action itself, you can request an appeal under the Collection Appeals Program before collection begins.",
            ko: "금액에 동의하지 않으면 편지에 적힌 번호로 전화하세요. 징수 조치 자체를 다투려면 징수가 시작되기 전에 징수 이의 프로그램(Collection Appeals Program)으로 이의를 신청할 수 있습니다." },
          { en: "With Form 2848 you can have a representative deal with the IRS for you.",
            ko: "Form 2848 위임장을 쓰면 대리인이 IRS를 대신 상대합니다." },
        ],
      },
      {
        h: { en: "What comes next", ko: "다음 단계" },
        p: [{
          en: "If the balance still isn't handled, the next letter is usually an LT11 or Letter 1058, the final notice before levy. That one gives you 30 days to request a Collection Due Process hearing, and it's the deadline to protect.",
          ko: "그래도 정리되지 않으면 다음은 보통 LT11이나 Letter 1058, 즉 압류 전 최종 통지입니다. 이 편지에는 징수 절차 심리(Collection Due Process hearing)를 요청할 수 있는 30일 기한이 있고, 꼭 지켜야 하는 기한입니다.",
        }],
      },
    ],
    related: ["irs-lt11-letter-1058", "irs-cp14"],
    sources: [
      { label: "IRS: Understanding your CP504 notice", url: "https://www.irs.gov/individuals/understanding-your-cp504-notice" },
    ],
  },

  // ── IRS LT11 / Letter 1058 ─────────────────────────────────
  {
    slug: "irs-lt11-letter-1058",
    agency: "IRS",
    code: "LT11 · 1058",
    name: { en: "Final notice before levy", ko: "압류 전 최종 통지" },
    h1: { en: "IRS LT11 or Letter 1058: final notice before levy", ko: "IRS LT11·Letter 1058: 압류 전 최종 통지" },
    seo: {
      title: { en: "IRS LT11 and Letter 1058: Final Notice Before Levy", ko: "IRS LT11·Letter 1058 뜻과 30일 심리 기한" },
      desc: {
        en: "LT11 and Letter 1058 are the IRS's final notice before levy. You have 30 days to request a Collection Due Process hearing. What that protects and how to respond.",
        ko: "LT11과 Letter 1058은 압류 전 최종 통지입니다. 30일 안에 징수 절차 심리(CDP)를 요청할 수 있습니다. 이 기한이 왜 중요한지, 어떻게 대응하는지 정리했습니다.",
      },
    },
    lede: {
      en: "This is the letter where the deadline matters most. It says the IRS intends to levy, and it gives you the right to a Collection Due Process (CDP) hearing with the IRS Independent Office of Appeals if you ask within 30 days.",
      ko: "기한이 가장 중요한 편지입니다. IRS가 압류할 예정이라는 통지이면서, 30일 안에 요청하면 IRS 독립 이의 사무소(Independent Office of Appeals)에서 징수 절차 심리(CDP hearing)를 받을 수 있다는 권리 안내입니다.",
    },
    facts: {
      what: {
        en: "Final notice of intent to levy, with notice of your right to a hearing (Internal Revenue Code section 6330).",
        ko: "압류 전 최종 통지이자 심리 청구 권리 안내입니다(연방 세법 6330조).",
      },
      deadline: {
        en: "30 days from the date on the letter to request a CDP hearing on Form 12153. After that, an equivalent hearing is available for up to one year, without the right to go to Tax Court.",
        ko: "편지 날짜로부터 30일 안에 Form 12153으로 CDP 심리를 요청해야 합니다. 30일이 지나면 1년 안에 동등 심리(equivalent hearing)를 요청할 수 있지만, 조세법원에 갈 권리는 없어집니다.",
      },
      todo: {
        en: "Within the 30 days, pay, set up a payment plan, or file Form 12153. If you haven't decided, filing the form first is often the safer move so the window doesn't close.",
        ko: "30일 안에 전액 납부, 분할 납부, Form 12153 제출 중 하나를 하셔야 합니다. 아직 정하지 못하셨다면 기한을 놓치지 않도록 Form 12153부터 내 두는 편이 안전한 경우가 많습니다.",
      },
    },
    sections: [
      {
        h: { en: "After the 30 days", ko: "30일이 지나면" },
        p: [{
          en: "The IRS can levy, up to the amount owed, wages and other income, bank accounts, business assets, personal property including a car or home, state tax refunds and Social Security benefits. It may file a Notice of Federal Tax Lien, and seriously delinquent tax debt can block a passport.",
          ko: "IRS는 체납액만큼 급여와 기타 소득, 은행 계좌, 사업 자산, 자동차나 집 같은 개인 재산, 주 세금 환급금, 소셜시큐리티 연금을 압류할 수 있습니다. 연방 세금 선취특권(lien)을 등록할 수 있고, 체납액이 큰 경우 여권 발급이 막힐 수 있습니다.",
        }],
      },
      {
        h: { en: "What a CDP hearing does", ko: "CDP 심리로 할 수 있는 일" },
        list: [
          { en: "A timely request generally puts the levy on hold for those tax periods while the hearing is pending.",
            ko: "기한 안에 요청하면, 심리가 진행되는 동안 해당 연도에 대한 압류가 대체로 멈춥니다." },
          { en: "At the hearing you can propose a payment plan, an offer in compromise or a hardship status, raise lien issues, and in some cases dispute the tax itself.",
            ko: "심리에서 분할 납부, 세금 감액 합의(offer in compromise), 생활 곤란에 따른 징수 보류 같은 대안을 제안하거나 lien 문제를 다툴 수 있고, 경우에 따라 세금 자체를 다툴 수도 있습니다." },
          { en: "If you disagree with Appeals' decision, you can take it to the U.S. Tax Court. An equivalent hearing doesn't give you that right, and collection can continue during it.",
            ko: "이의 사무소 결정에 동의하지 않으면 연방 조세법원에 갈 수 있습니다. 동등 심리에는 이 권리가 없고, 심리 중에도 징수가 계속될 수 있습니다." },
        ],
      },
      {
        h: { en: "Other ways to respond", ko: "다른 대응 방법" },
        list: [
          { en: "Pay the balance, or as much as you can. Partial payments cut the interest and penalties that keep adding up.",
            ko: "전액 또는 낼 수 있는 만큼 내기. 일부라도 내면 계속 붙는 이자와 벌금이 줄어듭니다." },
          { en: "Payment plan: if you owe $50,000 or less, the online payment agreement is fastest. You generally need to be current on your filings.",
            ko: "분할 납부: 5만 달러 이하라면 온라인 신청이 가장 빠릅니다. 보통 밀린 신고가 없어야 합니다." },
          { en: "Already paid? Send proof to the address at the top of the notice.",
            ko: "이미 냈다면 편지 위쪽 주소로 납부 증빙을 보내세요." },
          { en: "Authorize a representative with Form 2848, or contact the Taxpayer Advocate Service or a Low Income Taxpayer Clinic if you qualify.",
            ko: "Form 2848로 대리인을 지정하거나, 자격이 되면 납세자 옹호 서비스(Taxpayer Advocate Service)나 저소득 납세자 클리닉의 도움을 받을 수 있습니다." },
        ],
      },
    ],
    related: ["irs-cp504", "irs-cp14"],
    sources: [
      { label: "IRS: Understanding your LT11 notice or Letter 1058", url: "https://www.irs.gov/individuals/understanding-your-lt11-notice-or-letter-1058" },
      { label: "Taxpayer Advocate Service: Collection Due Process hearing", url: "https://www.taxpayeradvocate.irs.gov/notices/collection-due-process-cdp" },
      { label: "IRS Publication 1660, Collection Appeal Rights", url: "https://www.irs.gov/pub/irs-pdf/p1660.pdf" },
    ],
  },

  // ── IRS Letter 5071C ────────────────────────────────────────
  {
    slug: "irs-letter-5071c",
    agency: "IRS",
    code: "5071C",
    name: { en: "Identity verification", ko: "본인 확인 요청" },
    h1: { en: "IRS Letter 5071C: verify your identity", ko: "IRS 5071C 레터: 본인 확인 요청" },
    seo: {
      title: { en: "IRS Letter 5071C Explained: How to Verify Your Identity", ko: "IRS 5071C 레터 뜻과 본인 확인 방법" },
      desc: {
        en: "Letter 5071C means a return was filed under your SSN or ITIN and the IRS wants to confirm it was you. How to verify, what to have ready, and what to do if you didn't file.",
        ko: "5071C는 본인 SSN이나 ITIN으로 신고서가 접수돼 IRS가 본인 여부를 확인하려는 편지입니다. 확인 방법, 준비할 서류, 신고하지 않았을 때 할 일을 정리했습니다.",
      },
    },
    lede: {
      en: "The IRS received a tax return under your Social Security number or ITIN and wants to confirm it came from you before processing it. Until you verify, the return and any refund wait.",
      ko: "IRS가 본인의 SSN이나 ITIN으로 들어온 신고서를 처리하기 전에, 정말 본인이 낸 것인지 확인하려는 편지입니다. 확인하기 전까지 신고서와 환급금은 보류됩니다.",
    },
    facts: {
      what: {
        en: "An identity and return verification letter, part of the CP5071 series.",
        ko: "신원 및 신고서 확인 요청으로, CP5071 계열 편지입니다.",
      },
      deadline: {
        en: "Nothing moves until you verify, so respond as soon as you can.",
        ko: "확인 전에는 처리가 멈춰 있으니 되도록 빨리 답하세요.",
      },
      todo: {
        en: "Verify online at irs.gov/verifyreturn if your letter offers that, or call the number printed on the letter.",
        ko: "편지에 온라인 확인이 안내돼 있으면 irs.gov/verifyreturn에서, 아니면 편지에 인쇄된 번호로 전화해 확인하세요.",
      },
    },
    sections: [
      {
        h: { en: "Have these ready", ko: "준비할 것" },
        list: [
          { en: "The letter itself", ko: "받은 편지" },
          { en: "The return for the year on the letter", ko: "편지에 적힌 연도의 신고서" },
          { en: "The prior-year return, if you filed one", ko: "그 전 연도 신고서 (신고했다면)" },
          { en: "W-2s, 1099s and Schedules C or F that go with those returns", ko: "두 신고서의 W-2, 1099, Schedule C나 F 같은 근거 서류" },
        ],
      },
      {
        h: { en: "If you didn't file that return", ko: "본인이 신고하지 않았다면" },
        p: [{
          en: "Say so during verification. Someone may have filed using your information. You don't need to file Form 14039, the identity theft affidavit, unless the IRS asks for it. To keep it from happening again, you can get an Identity Protection PIN (IP PIN) from the IRS.",
          ko: "확인 과정에서 그렇게 말씀하세요. 누군가 본인 정보로 신고했을 수 있습니다. IRS가 요청하지 않는 한 신원 도용 신고서(Form 14039)는 따로 내지 않아도 됩니다. 다시 일어나지 않도록 IRS에서 신원 보호 PIN(IP PIN)을 받아 두실 수 있습니다.",
        }],
      },
      {
        h: { en: "Is the letter real?", ko: "진짜 편지인지" },
        p: [{
          en: "A real 5071C arrives by mail and sends you to irs.gov/verifyreturn or to the phone number on the letter. Type the address yourself instead of following a link in an email or text. The IRS doesn't start contact by email or text.",
          ko: "진짜 5071C는 우편으로 오고, irs.gov/verifyreturn이나 편지에 적힌 전화번호로 안내합니다. 이메일이나 문자 속 링크를 누르지 말고 주소를 직접 입력하세요. IRS는 이메일이나 문자로 먼저 연락하지 않습니다.",
        }],
      },
      {
        h: { en: "After you verify", ko: "확인 후" },
        p: [{
          en: "The IRS goes back to processing the return. It doesn't publish a set timeframe for the refund after verification, so allow several weeks before following up.",
          ko: "IRS가 신고서 처리를 다시 진행합니다. 확인 후 환급까지 걸리는 기간은 따로 밝히지 않으니, 몇 주는 여유를 두고 기다리세요.",
        }],
      },
    ],
    related: ["irs-cp2000", "irs-cp14"],
    sources: [
      { label: "IRS: Understanding your 5071C letter", url: "https://www.irs.gov/individuals/understanding-your-5071c-letter" },
    ],
  },

  // ── FTB Notice of Proposed Assessment ──────────────────────
  {
    slug: "ftb-notice-of-proposed-assessment",
    agency: "FTB",
    code: "NPA",
    name: { en: "Notice of Proposed Assessment", ko: "추가 세금 부과 예정 통지" },
    h1: { en: "FTB Notice of Proposed Assessment (NPA)", ko: "FTB Notice of Proposed Assessment(NPA): 캘리포니아 세금 추가 부과 예정 통지" },
    seo: {
      title: { en: "FTB Notice of Proposed Assessment Explained: The 60-Day Protest", ko: "FTB Notice of Proposed Assessment 뜻과 60일 이의 기한" },
      desc: {
        en: "An FTB Notice of Proposed Assessment says California intends to assess more tax. You have 60 days to protest. Common causes, how to protest or pay, and what happens if you wait.",
        ko: "FTB Notice of Proposed Assessment는 캘리포니아가 세금을 더 부과하겠다는 통지입니다. 이의 기한은 60일입니다. 흔한 원인, 이의 제기와 납부 방법, 기다리면 생기는 일을 정리했습니다.",
      },
    },
    lede: {
      en: "An NPA tells you the Franchise Tax Board intends to assess additional California tax, penalties or interest. It isn't final yet. You have until the Protest By date on the front of the notice, 60 days from the notice date, to disagree.",
      ko: "NPA는 캘리포니아 세무국(FTB)이 주 세금, 벌금, 이자를 더 부과하겠다는 예정 통지입니다. 아직 확정된 것은 아닙니다. 편지 앞면의 Protest By 날짜, 즉 통지일로부터 60일 안에 이의를 제기할 수 있습니다.",
    },
    facts: {
      what: {
        en: "A proposed assessment of California tax. It most often follows an FTB audit or a change the IRS made to your federal return, and sometimes a year with no return on file.",
        ko: "캘리포니아 세금 추가 부과 예정 통지입니다. FTB 감사나 IRS의 연방 신고 변경 뒤에 오는 경우가 가장 많고, 신고서가 없는 연도에 오기도 합니다.",
      },
      deadline: {
        en: "The Protest By date on the front of the notice, 60 days from the notice date. FTB takes no further action before that date.",
        ko: "편지 앞면의 Protest By 날짜이며, 통지일로부터 60일입니다. 그 전까지 FTB는 다른 조치를 하지 않습니다.",
      },
      todo: {
        en: "If you disagree, file a written protest by the Protest By date. If you agree, pay it.",
        ko: "동의하지 않으면 Protest By 날짜까지 서면 이의를 제출하고, 동의하면 납부하세요.",
      },
    },
    sections: [
      {
        h: { en: "Why you got it", ko: "이 편지가 온 이유" },
        list: [
          { en: "FTB finished an audit and found more tax due.",
            ko: "FTB 감사 결과 세금이 더 나왔습니다." },
          { en: "The IRS changed your federal return, for example after a CP2000, and FTB is making the matching California change.",
            ko: "IRS가 연방 신고 내용을 바꿨고(예: CP2000 이후), FTB가 같은 내용으로 캘리포니아 세금을 조정했습니다." },
          { en: "FTB had no return for the year. After a Demand for Tax Return went unanswered, it estimated your income from W-2s and 1099s and added penalties.",
            ko: "그해 신고서가 FTB에 없었습니다. Demand for Tax Return에 답하지 않자, W-2와 1099로 소득을 추정하고 벌금을 붙였습니다." },
        ],
      },
      {
        h: { en: "What to check", ko: "확인할 것" },
        list: [
          { en: "The tax year, and how FTB arrived at the income. An estimate built without your return usually leaves out deductions you would claim.",
            ko: "연도와, FTB가 소득을 어떻게 계산했는지. 신고서 없이 추정한 금액에는 받을 수 있는 공제가 빠져 있는 경우가 많습니다." },
          { en: "The penalties listed. A late filing penalty, a demand penalty and a filing enforcement fee each follow their own rules.",
            ko: "붙은 벌금 항목. 늦은 신고 벌금, demand penalty, filing enforcement fee는 각각 기준이 다릅니다." },
          { en: "Whether withholding and estimated payments were credited.",
            ko: "원천징수액과 예정 납부액이 반영됐는지." },
        ],
      },
      {
        h: { en: "Your options", ko: "할 수 있는 일" },
        list: [
          { en: "You agree: pay online with Web Pay (choose the Notice of Proposed Assessment payment type), or by mail with a copy of the notice.",
            ko: "동의하는 경우: Web Pay에서 Notice of Proposed Assessment 납부 유형을 골라 온라인으로 내거나, 통지서 사본과 함께 우편으로 냅니다." },
          { en: "You disagree: file a protest by the Protest By date, online through MyFTB or in writing by mail or fax. Say what you disagree with and why, include a copy of the notice, and attach your support.",
            ko: "동의하지 않는 경우: Protest By 날짜까지 MyFTB 온라인이나 우편·팩스로 서면 이의를 냅니다. 무엇에 왜 동의하지 않는지 적고, 통지서 사본과 근거 자료를 붙입니다." },
          { en: "It came because no return was filed: filing the actual return is usually the fix. FTB then recalculates from the return, though a demand penalty can remain.",
            ko: "신고서가 없어서 온 경우: 실제 신고서를 내는 것이 보통 해결책입니다. FTB가 신고서 기준으로 다시 계산하지만, demand penalty는 남을 수 있습니다." },
        ],
      },
      {
        h: { en: "If you do nothing", ko: "아무것도 하지 않으면" },
        p: [{
          en: "After the Protest By date the assessment becomes final, FTB bills you for it with penalties and interest, and collection can follow. If you protest and FTB still disagrees, it issues a Notice of Action, and from then you have 30 days to appeal to California's Office of Tax Appeals.",
          ko: "Protest By 날짜가 지나면 부과가 확정되고, FTB가 벌금과 이자를 포함한 금액을 청구하며 징수로 이어질 수 있습니다. 이의를 냈는데 FTB가 받아들이지 않으면 Notice of Action을 보내고, 그때부터 30일 안에 캘리포니아 조세심판원(Office of Tax Appeals)에 항소할 수 있습니다.",
        }],
      },
    ],
    related: ["ftb-demand-for-tax-return", "irs-cp2000"],
    sources: [
      { label: "FTB: Notice of Proposed Assessment", url: "https://www.ftb.ca.gov/file/after-you-file/audit/notice-of-proposed-assessment.html" },
      { label: "FTB 4058: California Taxpayers' Bill of Rights", url: "https://www.ftb.ca.gov/forms/misc/4058.html" },
      { label: "FTB 5821: Protest Procedures", url: "https://www.ftb.ca.gov/forms/misc/5821.html" },
    ],
  },

  // ── FTB Demand for Tax Return ──────────────────────────────
  {
    slug: "ftb-demand-for-tax-return",
    agency: "FTB",
    code: "Demand",
    name: { en: "Demand for Tax Return", ko: "신고서 제출 요구" },
    h1: { en: "FTB Demand for Tax Return", ko: "FTB Demand for Tax Return: 캘리포니아 신고서를 내라는 요구" },
    seo: {
      title: { en: "FTB Demand for Tax Return Explained: Avoid the 25% Demand Penalty", ko: "FTB Demand for Tax Return 뜻과 25% 벌금 피하는 방법" },
      desc: {
        en: "FTB sends a Demand for Tax Return when it thinks you had to file a California return and has none. How to respond by the date on the notice and avoid the 25% demand penalty.",
        ko: "FTB는 캘리포니아 신고 의무가 있는데 신고서가 없다고 볼 때 Demand for Tax Return을 보냅니다. 기한 안에 답하는 방법과 25% 벌금을 피하는 방법을 정리했습니다.",
      },
    },
    lede: {
      en: "FTB has information, usually W-2s, 1099s or mortgage interest reports, suggesting you needed to file a California return for a year, and it has no return on file. The Demand asks you to respond by a set date.",
      ko: "FTB가 W-2, 1099, 주택 담보 대출 이자 보고 같은 자료를 보고 그해 캘리포니아 신고 의무가 있다고 판단했는데, 접수된 신고서가 없는 경우입니다. 정해진 날짜까지 답하라는 요구서입니다.",
    },
    facts: {
      what: {
        en: "A formal demand to file a California return for the year listed, or to show that you already filed or didn't have to.",
        ko: "적힌 연도의 캘리포니아 신고서를 내거나, 이미 냈다는 증빙이나 신고 의무가 없는 이유를 내라는 공식 요구입니다.",
      },
      deadline: {
        en: "The response date printed on the Demand. Missing it can bring a demand penalty of 25% of the tax and a filing enforcement fee.",
        ko: "요구서에 적힌 회신 날짜입니다. 놓치면 세액의 25%인 demand penalty와 filing enforcement fee가 붙을 수 있습니다.",
      },
      todo: {
        en: "Respond by that date with whichever applies: the return, proof it was filed, or the questionnaire explaining why no return was required.",
        ko: "그 날짜까지 신고서, 신고 증빙, 신고 의무가 없는 이유를 적은 질문서 중 해당하는 것을 보내세요.",
      },
    },
    sections: [
      {
        h: { en: "Why you got it", ko: "이 편지가 온 이유" },
        p: [{
          en: "Common situations: you moved out of California but still had California income, a spouse's income never made it onto a return, a late return hadn't posted yet, or your income was under the filing threshold and FTB was never told.",
          ko: "흔한 경우는 캘리포니아를 떠났지만 캘리포니아 소득이 남아 있던 경우, 배우자 소득이 신고되지 않은 경우, 늦게 낸 신고서가 아직 반영되지 않은 경우, 소득이 신고 기준 이하라 신고하지 않았는데 FTB가 그 사실을 모르는 경우입니다.",
        }],
      },
      {
        h: { en: "The 25% penalty works differently", ko: "25% 벌금은 계산 방식이 다릅니다" },
        p: [{
          en: "The demand penalty is 25% of the tax for the year, figured before your withholding and payments are subtracted. So even if paycheck withholding covered the whole tax, ignoring the Demand can still cost a quarter of the tax. A filing enforcement fee is added if no return is filed within 25 days after a formal legal demand. Once imposed, the demand penalty often stays even after you file.",
          ko: "demand penalty는 그해 세액의 25%이고, 원천징수나 이미 낸 세금을 빼기 전 금액으로 계산합니다. 그래서 급여 원천징수로 세금을 다 냈더라도 요구서를 무시하면 세액의 4분의 1을 벌금으로 낼 수 있습니다. 공식 요구 후 25일 안에 신고서를 내지 않으면 filing enforcement fee도 붙습니다. 한번 붙은 demand penalty는 나중에 신고해도 남는 경우가 많습니다.",
        }],
      },
      {
        h: { en: "How to respond", ko: "답하는 방법" },
        list: [
          { en: "You had to file: file the return. Many individuals can use FTB's free CalFile.",
            ko: "신고 의무가 있었다면 신고서를 냅니다. 많은 개인은 FTB의 무료 CalFile을 쓸 수 있습니다." },
          { en: "You already filed: send a copy of the return or proof of filing.",
            ko: "이미 신고했다면 신고서 사본이나 접수 증빙을 보냅니다." },
          { en: "You didn't have to file: complete the questionnaire on the notice, for example because you weren't a resident or your income was under the threshold.",
            ko: "신고 의무가 없었다면 편지에 있는 질문서를 작성합니다. 거주자가 아니었거나 소득이 기준 이하였던 경우입니다." },
          { en: "Send it the way the notice says, and keep a copy with the date you sent it.",
            ko: "편지에 적힌 방법으로 보내고, 보낸 날짜와 함께 사본을 보관하세요." },
        ],
      },
      {
        h: { en: "If you don't respond", ko: "답하지 않으면" },
        p: [{
          en: "FTB issues a Notice of Proposed Assessment based on its estimate of your income, with tax, a late filing penalty, the demand penalty and the fee. You then have 60 days to protest that notice.",
          ko: "FTB가 추정 소득으로 세금, 늦은 신고 벌금, demand penalty, 수수료를 넣은 Notice of Proposed Assessment를 보냅니다. 그때부터 60일 안에 이의를 제기할 수 있습니다.",
        }],
      },
    ],
    related: ["ftb-notice-of-proposed-assessment"],
    sources: [
      { label: "FTB: Notices and letters", url: "https://www.ftb.ca.gov/help/letters/" },
      { label: "FTB: Regulation 19133, demand penalty (final text)", url: "https://www.ftb.ca.gov/tax-pros/law/final-regulations/19133/final-text.pdf" },
    ],
  },

  // ── CDTFA Notice of Determination ──────────────────────────
  {
    slug: "cdtfa-notice-of-determination",
    agency: "CDTFA",
    code: "NOD",
    name: { en: "Notice of Determination", ko: "판매세 추가 부과 통지" },
    h1: { en: "CDTFA Notice of Determination", ko: "CDTFA Notice of Determination: 판매세 추가 부과 통지" },
    seo: {
      title: { en: "CDTFA Notice of Determination Explained: The 30-Day Petition", ko: "CDTFA Notice of Determination 뜻과 30일 이의 기한" },
      desc: {
        en: "A CDTFA Notice of Determination bills additional sales and use tax, often after an audit. You have 30 days to file a petition for redetermination. What to check and how to respond.",
        ko: "CDTFA Notice of Determination은 감사 등으로 판매세를 더 부과하는 통지입니다. 30일 안에 재결정 청구(petition for redetermination)를 낼 수 있습니다. 확인할 것과 대응 방법을 정리했습니다.",
      },
    },
    lede: {
      en: "When the California Department of Tax and Fee Administration decides you owe more sales and use tax, it sends a Notice of Determination with the tax, penalty and interest. Most often it comes at the end of an audit. The appeal window is short: 30 days from the date it was mailed.",
      ko: "캘리포니아 세금·수수료국(CDTFA)이 판매세를 더 내야 한다고 결정하면 세금, 벌금, 이자를 적은 Notice of Determination을 보냅니다. 대부분 감사가 끝날 때 옵니다. 이의 기간이 짧아서, 발송일로부터 30일입니다.",
    },
    facts: {
      what: {
        en: "CDTFA's bill for additional tax or fees, with penalty and interest, usually after an audit or for periods with no return.",
        ko: "CDTFA의 추가 세금 청구로, 감사 후나 신고를 빠뜨린 기간에 대해 주로 옵니다.",
      },
      deadline: {
        en: "30 days from the date the notice was mailed to file a petition for redetermination. A Notice of Jeopardy Determination allows only 10 days.",
        ko: "발송일로부터 30일 안에 재결정 청구를 내야 합니다. Notice of Jeopardy Determination은 10일뿐입니다.",
      },
      todo: {
        en: "Compare the audit findings with your records. If you disagree, file the petition within the 30 days, online or on form CDTFA-416.",
        ko: "감사 결과를 본인 기록과 비교하고, 동의하지 않으면 30일 안에 온라인이나 CDTFA-416 양식으로 청구를 내세요.",
      },
    },
    sections: [
      {
        h: { en: "Why you got it", ko: "이 편지가 온 이유" },
        p: [{
          en: "In an audit, the usual causes are reported sales that look low next to bank deposits, card processor reports or purchase records; markup tests on restaurants and stores; untaxed purchases that owe use tax; and periods with no return, where CDTFA estimates.",
          ko: "감사에서 흔한 원인은 은행 입금액, 카드 결제 보고, 매입 기록에 비해 신고 매출이 낮은 경우, 식당과 소매점에 대한 마진 테스트(markup test), 사용세(use tax)를 내지 않은 매입, 신고하지 않은 기간에 대한 CDTFA의 추정입니다.",
        }],
      },
      {
        h: { en: "Filing a petition", ko: "재결정 청구(petition) 내는 법" },
        list: [
          { en: "Wait for the Notice of Determination itself. A petition filed before it's issued isn't valid.",
            ko: "Notice of Determination을 받은 뒤에 내야 합니다. 그 전에 낸 청구는 효력이 없습니다." },
          { en: "Put it in writing and sign it, with your account number, the amount you dispute and the reasons.",
            ko: "서면으로 작성하고 서명합니다. 계정 번호, 다투는 금액, 이유를 적습니다." },
          { en: "File online through CDTFA online services (Submit a Petition for Redetermination) or on form CDTFA-416. You can ask for an appeals conference.",
            ko: "CDTFA 온라인 서비스(Submit a Petition for Redetermination)나 CDTFA-416 양식으로 냅니다. 이의 회의(appeals conference)를 요청할 수 있습니다." },
        ],
      },
      {
        h: { en: "If the 30 days pass", ko: "30일이 지나면" },
        p: [{
          en: "The determination becomes final. A late petition isn't accepted as a petition, though CDTFA may review it as an administrative protest. The other route is to pay first and then file a claim for refund. Meeting the 30 days is far simpler.",
          ko: "부과가 확정됩니다. 늦게 낸 청구는 정식 청구로 받아 주지 않고, 경우에 따라 행정 이의(administrative protest)로 검토할 뿐입니다. 다른 길은 먼저 내고 환급 청구(claim for refund)를 하는 것입니다. 30일을 지키는 편이 훨씬 간단합니다.",
        }],
      },
      {
        h: { en: "Paying", ko: "납부" },
        p: [{
          en: "If you agree, pay by the date on the notice to limit interest. If you can't pay at once, ask CDTFA about a payment plan before the account moves to collections.",
          ko: "동의하면 이자가 늘지 않도록 편지에 적힌 날짜까지 냅니다. 한 번에 못 내면 징수 단계로 넘어가기 전에 CDTFA에 분할 납부를 문의하세요.",
        }],
      },
    ],
    service: "services/cdtfa-sales-tax",
    related: ["ftb-notice-of-proposed-assessment"],
    sources: [
      { label: "CDTFA Publication 17, Appeals Procedures", url: "https://cdtfa.ca.gov/formspubs/pub17.pdf" },
      { label: "CDTFA Regulation 35007, time to file a petition", url: "https://cdtfa.ca.gov/lawguides/vol1/rta/35007.html" },
      { label: "CDTFA-416, Petition for Redetermination", url: "https://www.cdtfa.ca.gov/formspubs/cdtfa416.pdf" },
    ],
  },
];

export const NOTICE_ROUTES = ["notices", ...NOTICE_GUIDES.map((g) => `notices/${g.slug}`)];
export const guideFor = (page) => (page && page.startsWith("notices/") ? NOTICE_GUIDES.find((g) => `notices/${g.slug}` === page) || null : null);
