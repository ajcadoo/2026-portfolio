"use client";

import { useState } from "react";

const CASE_STUDIES = [
  {
    id: "0uFqpZQ5_KU",
    title: "Dell Technologies",
    subtitle: "Biweekly Multicam Livestream (45 min, Global Audience)",
    role: "Program Delivery Lead (end-to-end owner across production + post + client interface).",
    scope:
      "Recurring edutainment program featuring pre-produced packages, live interviews, demos, remote feeds/tours: delivered every two weeks to a global IT/CTO/buyer audience.",
    drove:
      "•	Owned end-to-end run of show: planning → production → post → publish\n•	Set \"how we ship\" standards: reliability, QC, handoffs, and repeatable workflow\n•	Ran cross-functional execution across creative + producers + crew + stakeholders",
    outcome:
      "Zero missed airtime, zero technical failures, consistent on-time delivery + high-reliability execution over a multi-year program.",
  },
  {
    id: "ew5bqW33DM8",
    title: "Walmart",
    subtitle: "CES Interview Series + Rapid Turn Social + Sizzle",
    role: "Post-Event Delivery Lead (delivery owner across edit + approvals)",
    scope:
      "10 full interviews + 10 social cutdowns delivered within one week of CES wrap, plus a sizzle published within 48 hours.",
    drove:
      "•	Built an assembly-line pipeline (ingest → selects → edit → gfx → mix → approvals)\n•	Coordinated parallel output across multiple editors without quality drift\n•	Managed stakeholder review/turns to hit compressed timelines",
    outcome:
      "Delivered ahead of deadline and exceeded stakeholder expectations under a compressed event window.",
  },
  {
    id: "MLKWVcKZHsg",
    title: "SiriusXM",
    subtitle: "BTS Interview",
    role: "Rapid-Turn Content Lead (editorial direction + launch orchestration)",
    scope:
      "High-visibility celebrity interview cutdown for national SXM app placement, delivered from capture to publish in a 2-hour turnaround window.",
    drove:
      "•	Set editorial priorities and criteria to keep speed high without sacrificing quality\n•	Directed cross-functional handoffs across post, app/publishing, and marketing\n•	Managed stakeholder approvals to enable a same-cycle nationwide release",
    outcome:
      "Published nationwide on SXM app within 2-hour window, secured dedicated carousel placement, and aligned digital + radio promotion to drive in-app viewing.",
  },
  {
    id: "ggMspFXs954",
    title: "Walmart Connect",
    subtitle: "2025 Brand Refresh Across 7 Core Assets + Templates",
    role: "Brand Systems Lead",
    scope:
      "Full rebrand of 7 major deliverables (promos, sizzles, AE templates) to align with new 2025 guidelines; original assets produced in 2024.",
    drove:
      "•	Created templating + mastering standards to enforce consistency at scale\n•	Built a packaging approach so delivery shipped cohesive, not piecemeal\n•	Protected brand rules while keeping speed high",
    outcome:
      "Compressed scope from ~2 weeks to ~1 week through systematized workflows and consolidated delivery.",
  },
  {
    id: "gcBe0iqNKPA",
    title: "Nutanix",
    subtitle: "Quarterly Virtual Experiential Events (As-Live, 60 min)",
    role: "Technical Program Lead (brand execution + technical delivery owner)",
    scope:
      'Quarterly hour-long "as-live" shows for IT decision-makers: interviews, demos, branded segments, and occasional special guests (e.g., Mythbusters Kari Byron).',
    drove:
      "•	Owned show consistency: pacing, polish, brand, and reliability end-to-end\n•	Standardized execution patterns so each quarter shipped cleanly\n•	Managed the technical + creative handoffs to avoid last-minute chaos",
    outcome:
      "Cut average revision cycles from 7 to 3 by standardizing workflow, QC gates, and stakeholder review.",
  },
];

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.04-6.86a1 1 0 0 0 0-1.72L9.5 4.28a1 1 0 0 0-1.5.86z" />
    </svg>
  );
}

export default function Home() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <div className="page">
      {/* ---- HEADER ---- */}
      <header className="header">
        <h1 className="header__name">Josh Howard</h1>
        <p className="header__role">Production Lead | Post + Live | Workflow & Delivery Systems</p>
        <p className="header__contact">
          hellojoshhoward@icloud.com&ensp;&middot;&ensp;(619)
          920-0447&ensp;&middot;&ensp;Austin, TX
        </p>
        <span className="header__line" />
      </header>

      {/* ---- CASE STUDIES ---- */}
      <main className="case-studies">
        {CASE_STUDIES.map((cs, i) => {
          const num = String(i + 1).padStart(2, "0");

          return (
            <article key={i} className="case-card">
              {/* Row number */}
              <span className="case-card__number">{num}</span>

              {/* Video thumbnail */}
              <div className="case-card__video" onClick={() => setActiveVideo(cs.id)}>
                <div className="case-card__thumb">
                  <div className="case-card__thumb-brand">
                    <span className="case-card__thumb-num">{num}</span>
                    <h3 className="case-card__thumb-title">{cs.title}</h3>
                    <p className="case-card__thumb-sub">{cs.subtitle}</p>
                  </div>
                  <div className="case-card__play">
                    <PlayIcon />
                  </div>
                </div>
              </div>

              {/* Case study details */}
              <div className="case-card__body">
                <div className="case-card__header">
                  <h2 className="case-card__title">{cs.title}</h2>
                  <p className="case-card__subtitle">{cs.subtitle}</p>
                </div>

                <dl className="case-card__details">
                  <div className="detail-row">
                    <dt>Role</dt>
                    <dd className="detail-row__value--bold">{cs.role}</dd>
                  </div>
                  <div className="detail-row">
                    <dt>Scope</dt>
                    <dd>{cs.scope}</dd>
                  </div>
                  <div className="detail-row">
                    <dt>What I Drove</dt>
                    <dd>{cs.drove}</dd>
                  </div>
                  <div className="detail-row detail-row--outcome">
                    <dt>Outcome</dt>
                    <dd>{cs.outcome}</dd>
                  </div>
                </dl>
              </div>
            </article>
          );
        })}
      </main>

      {/* ---- VIDEO MODAL ---- */}
      {activeVideo && (
        <div
          className="video-modal"
          onClick={() => setActiveVideo(null)}
        >
          <div className="video-modal__content" onClick={(e) => e.stopPropagation()}>
            <button
              className="video-modal__close"
              onClick={() => setActiveVideo(null)}
            >
              ×
            </button>
            <div className="video-modal__wrapper">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ border: 0 }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
