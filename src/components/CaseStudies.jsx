/* ============================================================
   /case-studies — anonymized client cases

   How to publish a case
   1. Fill in the five fields of one entry below, in English and Korean.
      Leave out names, amounts, years, notice numbers and anything else
      that could identify the client.
   2. Get the client's consent first, and write down how and when
      (for example "Email consent, 2026-12-03"). Keep the email.
   3. Set published: true.
   Once at least one case is published, the page is opened to search
   engines, added to the sitemap and linked from the footer. Until then
   it stays out of search results (noindex) and only the template shows.

   케이스 공개 방법: 아래 항목의 다섯 칸을 영어·한국어로 채우고, 고객 동의를
   받은 뒤 published를 true로 바꾸세요. 비어 있는 칸은 [내용 입력]으로 표시됩니다.
   ============================================================ */

const EMPTY = null; // an empty field shows as [내용 입력]

export const CASES = [
  {
    id: "case-1",
    published: false,
    clientType: EMPTY, // e.g. { en: "...", ko: "..." }
    situation: EMPTY,
    work: EMPTY,
    result: EMPTY,
    consent: EMPTY,
  },
  {
    id: "case-2",
    published: false,
    clientType: EMPTY,
    situation: EMPTY,
    work: EMPTY,
    result: EMPTY,
    consent: EMPTY,
  },
  {
    id: "case-3",
    published: false,
    clientType: EMPTY,
    situation: EMPTY,
    work: EMPTY,
    result: EMPTY,
    consent: EMPTY,
  },
];

export const HAS_PUBLISHED_CASES = CASES.some((c) => c.published);

const FIELDS = [
  { key: "clientType", en: "Client type", ko: "고객 유형" },
  { key: "situation", en: "Starting point", ko: "초기 상황" },
  { key: "work", en: "What I did", ko: "수행 내용" },
  { key: "result", en: "Result", ko: "결과" },
  { key: "consent", en: "Client consent", ko: "고객 동의" },
];

const PLACEHOLDER = "[내용 입력]";

export default function CaseStudies({ lang, colors, fonts, navigate }) {
  const ko = lang === "ko";
  const tx = (o) => (o ? (ko ? o.ko : o.en) || PLACEHOLDER : PLACEHOLDER);
  const list = HAS_PUBLISHED_CASES ? CASES.filter((c) => c.published) : CASES;

  return (
    <div className="cs" data-ko={ko ? "1" : "0"}>
      <style>{`
        .cs[data-ko="1"] { word-break: keep-all; overflow-wrap: anywhere; }
        .cs-head { background: linear-gradient(165deg, ${colors.white} 0%, ${colors.cream} 100%); text-align: center;
          padding: clamp(100px, 9vw, 116px) clamp(16px, 5vw, 40px) clamp(32px, 4vw, 44px); }
        .cs-eyebrow { font-size: 11px; letter-spacing: 6px; color: ${colors.gold}; text-transform: uppercase; margin-bottom: 12px; font-weight: 500; }
        .cs-h1 { font-family: ${fonts.display}; font-size: clamp(32px, 4.2vw, 48px); color: ${colors.navy}; font-weight: 700; margin: 0 0 14px; }
        .cs-rule { width: 60px; height: 2px; background: ${colors.gold}; margin: 0 auto; }
        .cs-lede { font-size: 17px; line-height: 1.75; color: ${colors.gray}; max-width: 640px; margin: 20px auto 0; }
        .cs-body { max-width: 1040px; margin: 0 auto; padding: 48px clamp(16px, 5vw, 40px) 88px; }
        .cs-list { display: grid; gap: 24px; }
        .cs-case { background: #fff; border: 1px solid ${colors.lightGray}; border-top: 3px solid ${colors.gold}; border-radius: 6px; padding: 8px 26px; }
        .cs-row { display: grid; grid-template-columns: 160px 1fr; gap: 6px 24px; padding: 16px 0; border-bottom: 1px solid ${colors.lightGray}; }
        .cs-row:last-child { border-bottom: 0; }
        .cs-k { font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; color: ${colors.gold}; font-weight: 700; padding-top: 3px; }
        .cs[data-ko="1"] .cs-k { letter-spacing: 0.5px; font-size: 13px; }
        .cs-v { font-size: 15.5px; line-height: 1.75; color: #374151; margin: 0; }
        .cs-v.empty { color: #9CA3AF; }
        .cs-note { font-size: 13px; line-height: 1.6; color: ${colors.gray}; margin: 24px 0 0; }
        .cs-cta { margin-top: 40px; text-align: center; }
        .cs-cta a { display: inline-block; background: ${colors.navy}; color: #fff; text-decoration: none; font-family: ${fonts.sans};
          font-size: 14.5px; font-weight: 600; padding: 13px 24px; border-radius: 4px; }
        @media (max-width: 640px) { .cs-row { grid-template-columns: 1fr; } .cs-case { padding: 4px 18px; } }
      `}</style>

      <header className="cs-head">
        <div className="cs-eyebrow">{ko ? "익명 · 고객 동의" : "Anonymized · With consent"}</div>
        <h1 className="cs-h1">{ko ? "처리 사례" : "Case studies"}</h1>
        <div className="cs-rule" />
        <p className="cs-lede">
          {ko
            ? "모든 사례는 익명으로 정리합니다. 이름, 금액, 고객을 알아볼 수 있는 내용은 빼고, 고객이 동의한 사례만 올립니다."
            : "Every case here is anonymized. Names, amounts and anything that could identify the client are left out, and a case goes up only with the client's consent."}
        </p>
      </header>

      <div className="cs-body">
        <div className="cs-list">
          {list.map((c) => (
            <article className="cs-case" key={c.id}>
              {FIELDS.map((f) => {
                const v = tx(c[f.key]);
                return (
                  <div className="cs-row" key={f.key}>
                    <div className="cs-k">{ko ? f.ko : f.en}</div>
                    <p className={v === PLACEHOLDER ? "cs-v empty" : "cs-v"}>{v}</p>
                  </div>
                );
              })}
            </article>
          ))}
        </div>
        <p className="cs-note">
          {ko ? "결과는 사안마다 다릅니다." : "Results depend on each situation."}
        </p>
        <div className="cs-cta">
          <a href={ko ? "/contact?lang=ko" : "/contact"} onClick={(e) => { e.preventDefault(); navigate("contact"); }}>
            {ko ? "상담 신청하기" : "Request a consultation"}
          </a>
        </div>
      </div>
    </div>
  );
}
