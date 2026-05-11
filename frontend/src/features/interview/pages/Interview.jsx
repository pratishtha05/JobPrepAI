import React, { useEffect, useState } from "react"
import "../style/interview.scss"
import { useInterview } from "../hooks/useInterview"
import { useParams } from "react-router"

const NAV = [
  { id: "technical", label: "Technical" },
  { id: "behavioral", label: "Behavioral" },
  { id: "roadmap", label: "Roadmap" }
]

export default function Interview() {
  const [active, setActive] = useState("technical")
  const { report, getReportById, loading, getResumePdf } = useInterview()
  const { interviewId } = useParams()

  useEffect(() => {
    if (interviewId) getReportById(interviewId)
  }, [interviewId])

  if (loading || !report) {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className="page">

      <div className="shell">

        {/* SIDEBAR LEFT */}
        <aside className="sidebar">
          <div className="brand">Interview AI</div>

          <div className="nav">
            {NAV.map(n => (
              <button
                key={n.id}
                onClick={() => setActive(n.id)}
                className={`navItem ${active === n.id ? "active" : ""}`}
              >
                {n.label}
              </button>
            ))}
          </div>

          {/* <button className="btn " onClick={() => getResumePdf(interviewId)}>
            Download Resume
          </button> */}
        </aside>

        {/* MAIN */}
        <main className="main">

          {/* CONTENT */}
          <div className="content">

            {active === "technical" &&
              report.technicalQuestions.map((q, i) => (
                <Card key={i} q={q} i={i} />
              ))
            }

            {active === "behavioral" &&
              report.behavioralQuestions.map((q, i) => (
                <Card key={i} q={q} i={i} />
              ))
            }

            {active === "roadmap" &&
              report.preparationPlan.map((d, i) => (
                <Roadmap key={i} d={d} />
              ))
            }

          </div>
        </main>

        {/* RIGHT PANEL */}
        <aside className="panel">

          <h3>Skill Gaps</h3>

          <div className="tags">
            {report.skillGaps.map((g, i) => (
              <span key={i} className={`tag ${g.severity}`}>
                {g.skill}
              </span>
            ))}
          </div>

        </aside>

      </div>
    </div>
  )
}

/* CARD */
function Card({ q, i }) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`card ${open ? "open" : ""}`}>

      <div className="cardHead" onClick={() => setOpen(!open)}>
        <span className="qIndex">Q{i + 1}</span>
        <p>{q.question}</p>
      </div>

      <div className="cardBody">
        <div>
          <span className="label">Intent</span>
          <p>{q.intention}</p>
        </div>

        <div>
          <span className="label accent">Answer</span>
          <p>{q.answer}</p>
        </div>
      </div>

    </div>
  )
}

/* ROADMAP */
function Roadmap({ d }) {
  return (
    <div className="road">

      <div className="roadHead">
        <span>Day {d.day}</span>
        <h4>{d.focus}</h4>
      </div>

      <ul>
        {d.tasks.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>

    </div>
  )
}