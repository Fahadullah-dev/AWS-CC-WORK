import { Link } from 'react-router-dom'
import BlockStack from '../components/sbg/BlockStack'
import { Label, Tile, Checker, Arrow } from '../components/sbg/ui'
import { useReveal } from '../hooks/useReveal'

const PILLARS = [
  { name: 'Compute', aws: 'EC2 / Lambda', url: 'https://aws.amazon.com/ec2/', icon: 'nodes', color: 'orange' },
  { name: 'Storage', aws: 'S3 / EBS', url: 'https://aws.amazon.com/s3/', icon: 'trio', color: 'blue' },
  { name: 'Databases', aws: 'RDS / DynamoDB', url: 'https://aws.amazon.com/rds/', icon: 'loops', color: 'purple' },
  { name: 'Networking', aws: 'VPC / Route 53', url: 'https://aws.amazon.com/vpc/', icon: 'connect', color: 'green' },
  { name: 'Security', aws: 'IAM / GuardDuty', url: 'https://aws.amazon.com/iam/', icon: 'prism', color: 'pink' },
  { name: 'AI / ML', aws: 'SageMaker / Rekognition', url: 'https://aws.amazon.com/machine-learning/', icon: 'spark', color: 'orange' },
  { name: 'DevOps', aws: 'CodePipeline / CloudFormation', url: 'https://aws.amazon.com/devops/', icon: 'link', color: 'blue' },
  { name: 'Containers', aws: 'ECS / EKS', url: 'https://aws.amazon.com/containers/', icon: 'ring', color: 'purple' },
]

const CERTS = [
  { level: 'Associate', title: 'Solutions Architect', code: 'SAA-C03', icon: 'nodes', color: 'blue', pos: 'back' },
  { level: 'Foundational', title: 'Cloud Practitioner', code: 'CLF-C02', icon: 'spark', color: 'orange', pos: 'front' },
]

const ROADMAP = [
  { stage: 'Stage 1', level: 'Beginner', color: 'var(--green)', certs: [
    ['AWS Cloud Practitioner (CLF-C02)', 'https://aws.amazon.com/certification/certified-cloud-practitioner/'],
    ['AWS Solutions Architect – Associate', 'https://aws.amazon.com/certification/certified-solutions-architect-associate/'],
  ] },
  { stage: 'Stage 2', level: 'Intermediate', color: 'var(--blue)', certs: [
    ['AWS SysOps Administrator – Associate', 'https://aws.amazon.com/certification/certified-sysops-admin-associate/'],
    ['AWS Developer – Associate', 'https://aws.amazon.com/certification/certified-developer-associate/'],
  ] },
  { stage: 'Stage 3', level: 'Advanced', color: 'var(--purple)', certs: [
    ['AWS Solutions Architect – Professional', 'https://aws.amazon.com/certification/certified-solutions-architect-professional/'],
    ['Specialty certifications', 'https://aws.amazon.com/certification/specialty/'],
  ] },
]

const LEVELS = [
  { label: 'Foundational', price: '$100', text: 'Cloud Practitioner. No experience required: core services, billing and security basics.', url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/' },
  { label: 'Associate', price: '$150', text: 'Solutions Architect, Developer, SysOps. Practical knowledge of designing and running on AWS.', url: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/' },
  { label: 'Professional', price: '$300', text: 'SA Pro, DevOps Pro. Advanced architecture and complex deployments; 2+ years recommended.', url: 'https://aws.amazon.com/certification/certified-solutions-architect-professional/' },
  { label: 'Specialty', price: 'varies', text: 'Security, ML, data analytics, networking. Deep expertise in one domain.', url: 'https://aws.amazon.com/certification/specialty/' },
]

export default function Hub() {
  const ref = useReveal()

  return (
    <div ref={ref}>
      <section className="sbg-hero sbg-hero--page sbg-gridbg">
        <div className="sbg-wrap">
          <div className="sbg-hero__copy">
            <Label>Learning Hub · Structured learning</Label>
            <h1 className="sbg-h1">From zero<br /><span className="sbg-accent">to certified.</span></h1>
            <p className="sbg-lead">Not sure where to start with AWS? The Learning Hub takes you step by step, from your first cloud concepts to your first certification.</p>
            <div className="sbg-btns">
              <a href="https://aws.amazon.com/getting-started/" target="_blank" rel="noreferrer" className="sbg-btn sbg-btn--primary">AWS getting started ↗</a>
            </div>
          </div>
          <div className="sbg-hero__stage sbg-certs" aria-label="Example certificates you can work towards">
            {CERTS.map((c) => (
              <div key={c.title} className={`sbg-cert sbg-cert--${c.pos}`}>
                <div className="sbg-cert__top">
                  <span className="sbg-cert__level" style={{ background: `var(--t-${c.color})` }}>{c.level}</span>
                  <Checker size={34} />
                </div>
                <p className="sbg-cert__kicker">Certificate of achievement</p>
                <h3 className="sbg-cert__title">{c.title}</h3>
                <div className="sbg-cert__name">
                  <span>Awarded to</span>
                  <b>You, soon</b>
                </div>
                <div className="sbg-cert__foot">
                  <span>{c.code}</span>
                  <Tile icon={c.icon} color={c.color} size={46} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sbg-section">
        <div className="sbg-wrap">
          <div className="sbg-head sbg-reveal">
            <div>
              <Label>The basics</Label>
              <h2 className="sbg-h2">What is cloud<br />computing?</h2>
            </div>
            <p className="sbg-lead">Using someone else's computers over the internet. Instead of buying servers, you rent compute, storage and databases and pay only for what you use.</p>
          </div>
          <div className="sbg-grid sbg-grid--2">
            <div className="sbg-card sbg-reveal">
              <span className="sbg-card__num">The old way</span>
              <h3 className="sbg-h3">Buy hardware, wait months, pay for idle machines.</h3>
            </div>
            <div className="sbg-card sbg-reveal">
              <span className="sbg-card__num" style={{ color: 'var(--orange)' }}>The cloud way</span>
              <h3 className="sbg-h3">Spin up what you need, pay per second and scale worldwide in minutes.</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="sbg-section">
        <div className="sbg-wrap">
          <div className="sbg-head sbg-reveal">
            <div>
              <Label>What is AWS?</Label>
              <h2 className="sbg-h2">200+ building blocks.</h2>
            </div>
            <p className="sbg-lead">Amazon Web Services is the most widely used cloud platform, with fully featured services from data centres around the world.</p>
          </div>
          <div className="sbg-grid sbg-grid--4">
            {[['33+', 'Regions'], ['200+', 'Services'], ['Millions', 'of customers'], ['#1', 'Cloud platform']].map(([v, l]) => (
              <div key={l} className="sbg-stat sbg-reveal"><span className="sbg-stat__value">{v}</span><span className="sbg-stat__label">{l}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sbg-section">
        <div className="sbg-wrap">
          <div className="sbg-head sbg-reveal">
            <div>
              <Label>What you can learn</Label>
              <h2 className="sbg-h2">The core pillars.</h2>
            </div>
            <p className="sbg-lead">The areas we explore in our workshops. Each links to the AWS docs.</p>
          </div>
          <div className="sbg-grid sbg-grid--4">
            {PILLARS.map((p) => (
              <a key={p.name} href={p.url} target="_blank" rel="noreferrer" className="sbg-card sbg-reveal">
                <Tile icon={p.icon} color={p.color} size={48} />
                <h3 className="sbg-h3" style={{ marginTop: 20 }}>{p.name}</h3>
                <p className="sbg-muted sbg-small">{p.aws}</p>
                <span className="sbg-link">AWS docs ↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="sbg-section">
        <div className="sbg-wrap">
          <div className="sbg-head sbg-reveal">
            <div>
              <Label>Roadmap</Label>
              <h2 className="sbg-h2">Stack your<br />certifications.</h2>
            </div>
          </div>
          <div className="sbg-grid sbg-grid--3">
            {ROADMAP.map((r, i) => (
              <div key={r.stage} className="sbg-step sbg-reveal">
                <div className="sbg-step__bar" style={{ background: r.color, width: `${33.3 * (i + 1)}%` }} />
                <span className="sbg-card__num">{r.stage}</span>
                <h3 className="sbg-h3">{r.level}</h3>
                <ul className="sbg-list">
                  {r.certs.map(([n, u]) => (
                    <li key={n}><a href={u} target="_blank" rel="noreferrer" className="sbg-small">{n}</a><span className="sbg-accent">↗</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sbg-section">
        <div className="sbg-wrap">
          <div className="sbg-head sbg-reveal">
            <div>
              <Label>Certifications</Label>
              <h2 className="sbg-h2">Levels and costs.</h2>
            </div>
            <p className="sbg-lead">Exams are taken through Pearson VUE, online with a webcam or at a test centre. Scores run from 100 to 1000 and most exams need 700 to pass. Free AWS Skill Builder courses also earn you shareable training badges.</p>
          </div>
          <div className="sbg-grid sbg-grid--4">
            {LEVELS.map((l) => (
              <a key={l.label} href={l.url} target="_blank" rel="noreferrer" className="sbg-card sbg-reveal">
                <span className="sbg-card__num">{l.label}</span>
                <span className="sbg-stat__value" style={{ fontSize: 40 }}>{l.price}</span>
                <p className="sbg-muted sbg-small">{l.text}</p>
                <span className="sbg-link">View exam ↗</span>
              </a>
            ))}
          </div>
          <p className="sbg-muted sbg-small sbg-reveal" style={{ marginTop: 20 }}>Prices are in USD. Tip: build projects while you study and it sticks much faster.</p>
        </div>
      </section>

      <section className="sbg-band">
        <div className="sbg-wrap">
          <div className="sbg-band__copy">
            <span className="sbg-label">Learn together</span>
            <h2 className="sbg-h2">Study with<br />other builders.</h2>
            <p style={{ maxWidth: 480 }}>Our workshops follow this roadmap. Come build alongside people working towards the same goal.</p>
            <div className="sbg-btns">
              <Link to="/events" className="sbg-btn sbg-btn--dark">See our workshops <Arrow /></Link>
              <Link to="/passport-gateway" className="sbg-btn">Join the group <Arrow /></Link>
            </div>
          </div>
          <div className="sbg-band__stage">
            <BlockStack count={9} maxSize={60} perRow={6} hint="" colors={['green', 'blue', 'purple', 'pink']} craneEvery={2200} />
          </div>
        </div>
      </section>
    </div>
  )
}
