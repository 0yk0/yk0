import { resume } from '../../lib/resume.ts'

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="resume-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="resume-section">
      <h3 className="resume-section__label">{label}</h3>
      <div className="resume-section__body">{children}</div>
    </section>
  )
}

export function ResumeSheet() {
  return (
    <article className="resume-sheet" aria-label="Resume of Yatheesh Konduru">
      <header className="resume-head">
        <h2 className="resume-name">{resume.name}</h2>
        <p className="resume-title">{resume.title}</p>
        <p className="resume-contact">
          <span>{resume.location}</span>
          <span aria-hidden="true"> · </span>
          <a href={`mailto:${resume.email}`}>{resume.email}</a>
          <span aria-hidden="true"> · </span>
          <span>{resume.phone}</span>
          <span aria-hidden="true"> · </span>
          <a href={`https://${resume.linkedin}`} target="_blank" rel="noopener noreferrer">
            {resume.linkedin}
          </a>
          <span aria-hidden="true"> · </span>
          <a href="/">{resume.website}</a>
        </p>
        <p className="resume-availability">{resume.availability}</p>
      </header>

      <Section label="Profile">
        {resume.profile.map((paragraph) => (
          <p key={paragraph} className="resume-text">
            {paragraph}
          </p>
        ))}
      </Section>

      <Section label="Core Skills">
        {resume.skillGroups.map((group) => (
          <p key={group.label} className="resume-skill-row">
            <span className="resume-skill-row__label">{group.label}</span>
            <span>{group.items.join(', ')}</span>
          </p>
        ))}
      </Section>

      <Section label="Experience">
        {resume.roles.map((role) => (
          <div key={role.company} className="resume-role">
            <div className="resume-role__head">
              <p className="resume-role__company">
                {role.company}
                <span className="resume-role__location"> · {role.location}</span>
              </p>
              <p className="resume-role__period">{role.period}</p>
            </div>
            <p className="resume-role__title">{role.title}</p>

            {role.context && <p className="resume-text">{role.context}</p>}

            {role.clusters?.map((cluster) => (
              <div key={cluster.label} className="resume-cluster">
                <p className="resume-cluster__label">{cluster.label}</p>
                <Bullets items={cluster.bullets} />
              </div>
            ))}

            {role.bullets && <Bullets items={role.bullets} />}
          </div>
        ))}
      </Section>

      <div className="resume-columns">
        <Section label="Certifications">
          <ul className="resume-list resume-list--plain">
            {resume.certifications.map((certification) => (
              <li key={certification.name}>
                <span className="resume-cert__name">{certification.name}</span>
                <span className="resume-cert__meta"> — {certification.meta}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section label="Awards">
          <Bullets items={resume.awards} />
        </Section>

        <Section label="Education">
          <Bullets items={resume.education} />
        </Section>

        <Section label="Open source">
          {resume.openSource.map((item) => (
            <p key={item.name} className="resume-text resume-open-source">
              <span className="resume-open-source__name">{item.name}</span>
              {' — '}
              {item.note}{' '}
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                {item.label}
              </a>
            </p>
          ))}
        </Section>
      </div>
    </article>
  )
}
