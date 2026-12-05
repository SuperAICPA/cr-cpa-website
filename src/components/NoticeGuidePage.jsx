/* ============================================================
   /notices            list of notice guides (hub)
   /notices/<slug>     one notice explained (content in noticeGuides.js)
   Korean versions live at /ko/notices/...
   ============================================================ */

import { NOTICE_GUIDES, AGENCIES, REVIEWED } from "./noticeGuides";
import { LR_PRICE_TEXT } from "./LetterReviewPage";

const MAIL = "info.dkcpa@gmail.com";
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function useLink(navigate, hrefFor) {
  return (p) => ({
    href: hrefFor ? hrefFor(p) : `/${p}`,
    onClick: (e) => {
      if (!navigate || e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      navigate(p);
    },
  });
}

function Styles({ colors, fonts }) {
  return (
    <style>{`
      .ng { --navy:${colors.navy}; --gold:${colors.gold}; --gray:${colors.gray}; --line:${colors.lightGray}; color:#1f2937; }
      .ng[data-ko="1"] { word-break: keep-all; overflow-wrap: anywhere; }
      .ng-hero { background: linear-gradient(165deg, ${colors.navy} 0%, #24324a 100%); color:#fff;
        padding: clamp(120px, 15vw, 156px) clamp(16px, 5vw, 40px) clamp(44px, 6vw, 64px); }
      .ng-in { max-width: 860px; margin: 0 auto; }
      .ng-wide { max-width: 1040px; }
      .ng-crumb { font-size: 13px; color: ${colors.lightGold}; margin: 0 0 16px; }
      .ng-crumb a { color: ${colors.lightGold}; text-decoration: none; border-bottom: 1px solid ${colors.lightGold}66; }
      .ng-code { display: inline-block; font-size: 12px; font-weight: 700; letter-spacing: 2px; color: ${colors.darkNavy};
        background: linear-gradient(135deg, ${colors.gold}, ${colors.lightGold}); padding: 4px 10px; border-radius: 3px; margin-bottom: 16px; }
      .ng-h1 { font-family: ${fonts.display}; font-weight: 400; font-size: clamp(30px, 4.8vw, 48px); line-height: 1.15; margin: 0 0 18px; }
      .ng[data-ko="1"] .ng-h1 { font-family: ${fonts.sans}; font-weight: 700; letter-spacing: -0.5px; }
      .ng-lede { font-size: clamp(16px, 1.9vw, 18.5px); line-height: 1.75; color: #ffffffcc; margin: 0; max-width: 64ch; }
      .ng-facts { display: grid; grid-template-columns: 1fr; gap: 0; background:#fff; border: 1px solid ${colors.lightGray};
        border-top: 4px solid ${colors.gold}; margin-top: -28px; position: relative; }
      .ng-fact { padding: 18px 22px; border-top: 1px solid ${colors.lightGray}; }
      .ng-fact:first-child { border-top: 0; }
      .ng-fact b { display:block; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; color: ${colors.gold}; margin-bottom: 6px; }
      .ng[data-ko="1"] .ng-fact b { letter-spacing: 0.5px; font-size: 13px; }
      .ng-fact p { margin: 0; font-size: 15.5px; line-height: 1.7; color: #1f2937; }
      @media (min-width: 820px) { .ng-facts { grid-template-columns: repeat(3, 1fr); } .ng-fact { border-top: 0; border-left: 1px solid ${colors.lightGray}; } .ng-fact:first-child { border-left: 0; } }
      .ng-body { padding: clamp(36px, 6vw, 56px) clamp(16px, 5vw, 40px) clamp(40px, 6vw, 64px); }
      .ng-sec { margin: 0 0 34px; }
      .ng-sec h2 { font-family: ${fonts.display}; font-weight: 400; font-size: clamp(23px, 3vw, 29px); color: ${colors.navy}; margin: 0 0 12px; }
      .ng[data-ko="1"] .ng-sec h2 { font-family: ${fonts.sans}; font-weight: 700; font-size: clamp(21px, 2.6vw, 25px); }
      .ng-sec p { margin: 0 0 12px; font-size: 16px; line-height: 1.8; color: #374151; }
      .ng-sec ul { margin: 0; padding-left: 20px; }
      .ng-sec li { font-size: 16px; line-height: 1.75; color: #374151; margin-bottom: 9px; }
      .ng-cta { background: #F6F4F0; border: 1px solid ${colors.lightGray}; border-left: 4px solid ${colors.navy}; padding: 24px 24px 20px; margin: 8px 0 34px; }
      .ng-cta h2 { font-size: 19px; color: ${colors.navy}; margin: 0 0 8px; font-family: ${fonts.sans}; font-weight: 700; }
      .ng-cta p { margin: 0 0 16px; font-size: 15.5px; line-height: 1.7; color: #374151; }
      .ng-btns { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 14px; }
      .ng-btn { display: inline-block; text-decoration: none; font-family: ${fonts.sans}; font-size: 14.5px; font-weight: 700; padding: 12px 20px; border-radius: 3px; }
      .ng-btn-gold { background: linear-gradient(135deg, ${colors.gold}, ${colors.lightGold}); color: ${colors.darkNavy}; }
      .ng-btn-line { border: 1px solid ${colors.navy}55; color: ${colors.navy}; background: #fff; }
      .ng-cta small { display:block; font-size: 13.5px; line-height: 1.6; color: ${colors.gray}; }
      .ng-cta small a { color: ${colors.navy}; }
      .ng-rel h2, .ng-src h2 { font-family: ${fonts.sans}; font-weight: 700; font-size: 15px; letter-spacing: 0.5px; color: ${colors.navy}; margin: 0 0 12px; }
      .ng-rel { margin: 0 0 30px; }
      .ng-rel-list { display: grid; grid-template-columns: 1fr; gap: 10px; }
      @media (min-width: 640px) { .ng-rel-list { grid-template-columns: 1fr 1fr; } }
      .ng-card { display: block; text-decoration: none; background: #fff; border: 1px solid ${colors.lightGray}; border-top: 3px solid ${colors.navy}; padding: 16px 18px; }
      .ng-card:hover { border-top-color: ${colors.gold}; }
      .ng-card b { display:block; color: ${colors.navy}; font-size: 15.5px; margin-bottom: 4px; }
      .ng-card span { font-size: 14px; color: ${colors.gray}; line-height: 1.55; }
      .ng-src ul { margin: 0; padding-left: 18px; }
      .ng-src li { font-size: 14px; line-height: 1.7; margin-bottom: 4px; }
      .ng-src a { color: ${colors.navy}; overflow-wrap: anywhere; }
      .ng-note { margin-top: 26px; font-size: 13px; line-height: 1.65; color: ${colors.gray}; border-top: 1px solid ${colors.lightGray}; padding-top: 16px; }
      .ng-group { margin: 0 0 34px; }
      .ng-group h2 { font-family: ${fonts.sans}; font-weight: 700; font-size: 17px; color: ${colors.navy}; margin: 0 0 12px; }
      .ng-hub-tip { background:#fff; border: 1px solid ${colors.lightGray}; border-left: 4px solid ${colors.gold}; padding: 18px 22px; margin: -28px 0 34px; position: relative; font-size: 15.5px; line-height: 1.7; color: #374151; }
    `}</style>
  );
}

const L = {
  hub: { en: "Notice guides", ko: "통지서 안내" },
  what: { en: "What it is", ko: "무슨 편지인가" },
  deadline: { en: "Deadline", ko: "기한" },
  todo: { en: "What to do", ko: "할 일" },
  related: { en: "Related notices", ko: "관련 통지서" },
  sources: { en: "Official sources", ko: "공식 자료" },
};

function Cta({ ko, link, service }) {
  const svc = service || "services/irs-ftb-notice-response";
  const svcLabel = svc === "services/cdtfa-sales-tax"
    ? (ko ? "판매세 대응 서비스 보기" : "Sales tax notice help")
    : (ko ? "대응까지 맡기기" : "Have me handle the response");
  return (
    <div className="ng-cta">
      <h2>{ko ? "편지를 직접 읽고 정리해 드립니다" : "I'll read your letter and write it up for you"}</h2>
      <p>{ko
        ? `편지를 보내 주시면 제가 직접 읽고, 무슨 편지인지, 기한, 해야 할 일을 한국어나 영어로 서면 정리해 드립니다. ${LR_PRICE_TEXT.ko}.`
        : `Send me the letter and I'll read it myself and write back in Korean or English: what it is, the deadline and what to do next. ${cap(LR_PRICE_TEXT.en)}.`}</p>
      <div className="ng-btns">
        <a className="ng-btn ng-btn-gold" {...link("services/letter-review")}>{ko ? "우편물 검토 신청 →" : "Request a letter review →"}</a>
        <a className="ng-btn ng-btn-line" {...link(svc)}>{svcLabel}</a>
      </div>
      <small>{ko
        ? <>어떤 편지인지만 알고 싶으시면 편지 번호와 날짜를 <a href={`mailto:${MAIL}`}>{MAIL}</a>으로 보내 주세요. 그건 무료입니다.</>
        : <>Only need to know which letter it is? Email the notice number and date to <a href={`mailto:${MAIL}`}>{MAIL}</a>. That part is free.</>}</small>
    </div>
  );
}

function GuideCard({ g, ko, link }) {
  return (
    <a className="ng-card" {...link(`notices/${g.slug}`)}>
      <b>{g.agency} {g.code}</b>
      <span>{ko ? g.name.ko : g.name.en}</span>
    </a>
  );
}

function Note({ ko }) {
  return (
    <p className="ng-note">{ko
      ? `기한과 금액은 받으신 편지에 적힌 내용이 기준입니다. 이 페이지는 일반적인 안내이며, 개별 상황에 대한 세무 조언이 아닙니다. ${REVIEWED.ko} 기준으로 정리했습니다.`
      : `The deadlines and amounts on your own letter control. This page is general information, not tax advice for your situation. Reviewed ${REVIEWED.en}.`}</p>
  );
}

export function NoticeHub({ lang, colors, fonts, navigate, hrefFor }) {
  const ko = lang === "ko";
  const link = useLink(navigate, hrefFor);
  return (
    <div className="ng" data-ko={ko ? "1" : "0"}>
      <Styles colors={colors} fonts={fonts} />
      <header className="ng-hero">
        <div className="ng-in ng-wide">
          <p className="ng-crumb">{ko ? "IRS · FTB · CDTFA 통지서" : "IRS · FTB · CDTFA notices"}</p>
          <h1 className="ng-h1">{ko ? "세금 편지를 받으셨다면, 번호부터 찾아보세요" : "Got a tax letter? Start with the notice number."}</h1>
          <p className="ng-lede">{ko
            ? "편지 오른쪽 위나 아래 모서리에 CP14, CP2000, LT11 같은 번호가 있습니다. 아래에서 그 번호를 고르시면 무슨 편지인지, 꼭 지켜야 할 기한, 해야 할 일을 한국어로 보실 수 있습니다."
            : "The notice number is printed in the top or bottom right corner, like CP14, CP2000 or LT11. Pick it below to see what the letter means, the deadline that matters and what to do, in English or Korean."}</p>
        </div>
      </header>
      <div className="ng-body">
        <div className="ng-in ng-wide">
          <div className="ng-hub-tip">{ko
            ? "기한은 대부분 편지에 인쇄된 날짜를 기준으로 셉니다. 받은 날이 아니라 편지 날짜입니다. 편지를 받으면 날짜부터 확인하세요."
            : "Most deadlines run from the date printed on the letter, not the day it arrived. Check that date first."}</div>
          {AGENCIES.map((a) => (
            <section className="ng-group" key={a.id}>
              <h2>{ko ? a.ko : a.en}</h2>
              <div className="ng-rel-list">
                {NOTICE_GUIDES.filter((g) => g.agency === a.id).map((g) => <GuideCard key={g.slug} g={g} ko={ko} link={link} />)}
              </div>
            </section>
          ))}
          <div className="ng-sec">
            <h2>{ko ? "찾는 편지가 없다면" : "Don't see your letter?"}</h2>
            <p>{ko
              ? "EDD 급여세 통지, 시청 사업세, 은행이나 보험사 편지처럼 여기 없는 편지도 보내 주시면 됩니다."
              : "Send it anyway. EDD payroll tax notices, city business tax letters, and mail from banks or insurers are all fine."}</p>
          </div>
          <Cta ko={ko} link={link} />
          <Note ko={ko} />
        </div>
      </div>
    </div>
  );
}

export default function NoticeGuidePage({ guide, lang, colors, fonts, navigate, hrefFor }) {
  const ko = lang === "ko";
  const tx = (o) => (o ? (ko ? o.ko : o.en) : "");
  const link = useLink(navigate, hrefFor);
  const g = guide;
  if (!g) return null;
  const related = (g.related || []).map((s) => NOTICE_GUIDES.find((x) => x.slug === s)).filter(Boolean);
  return (
    <div className="ng" data-ko={ko ? "1" : "0"}>
      <Styles colors={colors} fonts={fonts} />
      <header className="ng-hero">
        <div className="ng-in">
          <p className="ng-crumb"><a {...link("notices")}>{tx(L.hub)}</a> › {g.agency} {g.code}</p>
          <div className="ng-code">{g.agency} {g.code}</div>
          <h1 className="ng-h1">{tx(g.h1)}</h1>
          <p className="ng-lede">{tx(g.lede)}</p>
        </div>
      </header>
      <div className="ng-body" style={{ paddingTop: 0 }}>
        <div className="ng-in">
          <div className="ng-facts">
            {["what", "deadline", "todo"].map((k) => (
              <div className="ng-fact" key={k}><b>{tx(L[k])}</b><p>{tx(g.facts[k])}</p></div>
            ))}
          </div>
          <div style={{ height: 36 }} />
          {g.sections.map((s, i) => (
            <section className="ng-sec" key={i}>
              <h2>{tx(s.h)}</h2>
              {(s.p || []).map((p, j) => <p key={j}>{tx(p)}</p>)}
              {s.list && <ul>{s.list.map((it, j) => <li key={j}>{tx(it)}</li>)}</ul>}
            </section>
          ))}
          <Cta ko={ko} link={link} service={g.service} />
          {related.length > 0 && (
            <div className="ng-rel">
              <h2>{tx(L.related)}</h2>
              <div className="ng-rel-list">
                {related.map((r) => <GuideCard key={r.slug} g={r} ko={ko} link={link} />)}
              </div>
            </div>
          )}
          <div className="ng-src">
            <h2>{tx(L.sources)}</h2>
            <ul>{g.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
          </div>
          <Note ko={ko} />
        </div>
      </div>
    </div>
  );
}
