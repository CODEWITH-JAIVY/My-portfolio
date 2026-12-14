import Link from "next/link";
import { existsSync } from "node:fs";
import {
  ArrowUpRight,
  ArrowDown,
  Play,
  Mail,
  Phone,
  BriefcaseBusiness,
  FileText,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { person as p, skills, projects } from "../data/portfolio";
import { Portrait, Activity, Lab, Clipboard, ContactForm } from "./client";
import { Booking, MapDemo, Follow, Roles } from "./demos";
import { Flow } from "./flow";
export const dynamic = "force-static";
export default function Home() {
  const book = projects[0];
  return (
    <>
      <div className="hero">
        <div>
          <div className="identity">
            <i />
            Open to internships & SDE-1 roles
          </div>
          <h1>
            {p.name}
            <em>.</em>
          </h1>
          <div className="role">
            {p.role} <span>·</span> <em>{p.specialty}</em>
          </div>
          <p>{p.intro}</p>
          <div className="actions">
            <a className="primary" href="#work">
              View all projects <ArrowDown />
            </a>
            <a href="#hire">
              <BriefcaseBusiness />
              Hire Me
            </a>
          </div>
          <div className="social">
            <a href={p.github}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0A12 12 0 008 23.3c.6.1.8-.25.8-.57v-2.3c-3.35.73-4.05-1.42-4.05-1.42-.55-1.4-1.34-1.77-1.34-1.77-1.1-.75.08-.74.08-.74 1.2.09 1.85 1.24 1.85 1.24 1.08 1.84 2.82 1.31 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.23v3.38c0 .32.2.68.82.57A12 12 0 0012 0" />
              </svg>
              GitHub
              <ArrowUpRight />
            </a>
            <a href={p.leetcode}>
              <svg
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.8"
                fill="none"
                strokeLinecap="round"
              >
                <path d="M17 2 5 14Q3 16 6 19L8 21Q11 24 16 20M10 9Q14 5 19 10M12 15H22" />
              </svg>
              LeetCode
              <ArrowUpRight />
            </a>
            {existsSync("public/resume.pdf") && (
              <Link href="/resume.pdf" download>
                <FileText />
                Résumé
              </Link>
            )}
          </div>
        </div>
        <Portrait />
      </div>
      <Activity>
        <section id="work">
          <span className="tag">Selected work</span>
          <h2>Engineering case studies</h2>
          <div className="row">
            <h3>01 / {book.name}</h3>
            <small>{book.date}</small>
          </div>
          <h3 className="question">{p.headline}</h3>
          <p>{book.work}</p>
          <div className="actions mt-5">
            <a className="primary" href="#demo">
              <Play fill="currentColor" />
              Run the booking demo
            </a>
          </div>
          <Booking />
          <Flow items={book.flow} />
          <div className="timeline">
            <Link href="/work/bookmyshow">
              Read the booking case study <ArrowRight />
            </Link>
            <Link className="row project" href="/work/labour">
              <div>
                <small>02 / {projects[1].date}</small>
                <h3>{projects[1].name}</h3>
                <p>{projects[1].work}</p>
              </div>
              <ArrowUpRight />
            </Link>
          </div>
          <MapDemo />
          <div className="timeline">
            <Link href="/work/labour">
              Read the LabourSearching case study <ArrowRight />
            </Link>
            <Link className="row project" href="/work/contractor">
              <div>
                <small>03 / {projects[2].date}</small>
                <h3>{projects[2].name}</h3>
                <p>{projects[2].work}</p>
              </div>
              <ArrowUpRight />
            </Link>
          </div>
          <Follow />
          <div className="timeline">
            <Link href="/work/contractor">
              Read the Contractor Jobs case study <ArrowRight />
            </Link>
            <Link className="row project" href="/work/markt">
              <div>
                <small>04 / {projects[3].date}</small>
                <h3>{projects[3].name}</h3>
                <p>{projects[3].work}</p>
              </div>
              <ArrowUpRight />
            </Link>
          </div>
          <Roles />
          <div className="timeline">
            <Link href="/work/markt">
              Read the Markt case study <ArrowRight />
            </Link>
          </div>
        </section>
        <section id="skills">
          <span className="tag">Skills</span>
          <h2>What I use and where</h2>
          {skills.map(([title, kind, list, detail, label, link]) => (
            <details key={title}>
              <summary className="row">
                {title}
                <ChevronDown />
              </summary>
              <small>{kind}</small>
              <p>{list}</p>
              <p>{detail}</p>
              <a href={link}>{label} ↗</a>
            </details>
          ))}
        </section>
      </Activity>
      <Lab />
      <section id="about">
        <span className="tag">About</span>
        <h2>
          {p.name} · {p.specialty}
        </h2>
        <p>
          {p.interest} I’m based in {p.location} and open to relocation.
        </p>
        <div className="pair">
          {[p.education, p.awards].map((items, i) => (
            <div key={i}>
              <h3>{i ? "Achievements and certifications" : "Education"}</h3>
              {items.map((t) => (
                <p key={t} className="mt-4">
                  {t}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>
      <section id="hire">
        <span className="tag">Internships & SDE-1 · Open to relocation</span>
        <h2>Why Hire Me?</h2>
        <p>
          I build Java services and React interfaces. I like to start with the
          cases that can break an application, then make those cases easy to
          test and understand.
        </p>
        <div className="reasons">
          {p.hiring.map(([title, copy, label, href], i) => (
            <div className="panel" key={title}>
              <span className="tag">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
              <Link href={href}>{label} →</Link>
            </div>
          ))}
        </div>
        <div className="actions">
          <a
            className="primary"
            href={
              "mailto:" +
              p.email +
              "?subject=Software%20engineering%20opportunity"
            }
          >
            <Mail />
            Discuss a role
          </a>
          <a href={"tel:" + p.phone.replaceAll(" ", "")}>
            <Phone />
            {p.phone}
          </a>
        </div>
      </section>
      <section id="contact">
        <h2>Let’s talk about the problem you’re solving.</h2>
        <a href={"mailto:" + p.email}>{p.email}</a>
        <div className="actions my-6">
          <a href={"tel:" + p.phone.replaceAll(" ", "")}>
            <Phone />
            {p.phone}
          </a>
          <Clipboard label="Copy email" value={p.email} />
          <a href={"mailto:" + p.email}>
            <Mail />
            Email me
          </a>
          <a href={p.linkedin}>LinkedIn ↗</a>
          <a href={p.github}>GitHub ↗</a>
        </div>
        {process.env.CONTACT_WEBHOOK_URL && <ContactForm />}
      </section>
      <footer>
        Built with Next.js, React, TypeScript, Tailwind CSS and Motion · Node.js
        API routes
      </footer>
    </>
  );
}
