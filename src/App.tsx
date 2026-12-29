import { useEffect, useRef, useState } from 'react'

const email = 'azeemushanali@gmail.com'
const linkedin = 'https://www.linkedin.com/in/azeemushan-ali'
const github = 'https://github.com/azeemushanali'
const nav = [['Work', '#projects'], ['Experience', '#experience'], ['Stack', '#skills'], ['About', '#about']]
const filters = ['All projects', 'AWS', 'Azure', 'Terraform', 'CI/CD'] as const
type Filter = typeof filters[number]
type Glyph = 'arrow' | 'up' | 'down' | 'cloud' | 'branch' | 'shield' | 'layers' | 'network' | 'code' | 'pin' | 'mail' | 'close' | 'menu' | 'check'
type Project = { title: string; category: string; glyph: Glyph; filters: Filter[]; intro: string; detail: string; stats: string[]; stack: string[] }

const projects: Project[] = [
  { title: 'AWS Landing Zone', category: 'Cloud governance', glyph: 'cloud', filters: ['AWS', 'Terraform'], intro: 'A governed, multi-account AWS foundation with automated account provisioning.', detail: 'Implemented AWS Control Tower to centralize governance and used Terraform to automate account vending, so teams could provision AWS accounts within a consistent environment.', stats: ['50+ accounts', '30% cost savings'], stack: ['AWS Control Tower', 'Terraform', 'AWS Organizations'] },
  { title: 'Multi-Stage CI/CD Pipeline', category: 'Delivery automation', glyph: 'branch', filters: ['CI/CD', 'Terraform'], intro: 'A GitLab delivery pipeline from automated tests to Kubernetes deployments.', detail: 'Built a multi-stage GitLab pipeline to run tests and security scans, build Docker images, and deploy to Kubernetes across multiple environments.', stats: ['70% faster delivery', '200+ deploys / month'], stack: ['GitLab CI', 'Docker', 'Kubernetes', 'Helm'] },
  { title: 'CloudEndure Disaster Recovery', category: 'Cloud resilience', glyph: 'shield', filters: ['AWS'], intro: 'Disaster recovery on AWS for physical and virtual servers.', detail: 'Set up CloudEndure replication to AWS for physical and virtual servers, with a recovery point objective under one minute and a recovery time objective under one hour.', stats: ['100+ servers', '<1 hour RTO'], stack: ['AWS CloudEndure', 'EC2', 'S3', 'VPC'] },
  { title: 'Azure SSO Integration', category: 'Identity & access', glyph: 'network', filters: ['Azure', 'CI/CD'], intro: 'Centralized sign-in across more than 50 AWS accounts.', detail: 'Connected AWS Single Sign-On to Azure AD, Okta, and Microsoft AD, giving users a consistent way to access AWS accounts with multi-factor authentication.', stats: ['500+ users', '50+ AWS accounts'], stack: ['AWS SSO', 'Azure AD', 'Okta', 'SAML'] },
  { title: 'Terraform Module Library', category: 'Infrastructure as code', glyph: 'layers', filters: ['Terraform', 'AWS'], intro: 'Reusable infrastructure modules for common AWS workloads.', detail: 'Created modules for VPC, ECS, RDS, and S3 with security defaults built in, reducing the time teams spent setting up infrastructure.', stats: ['20+ modules', '60% less provisioning time'], stack: ['Terraform', 'AWS', 'IaC'] },
  { title: 'Hybrid Cloud Networking', category: 'Cloud networking', glyph: 'network', filters: ['AWS'], intro: 'Redundant connectivity between on-premises environments and AWS.', detail: 'Designed and implemented VPN and Direct Connect links for highly available hybrid connectivity across five regions.', stats: ['10 Gbps', '5 regions'], stack: ['AWS VPN', 'Direct Connect', 'Transit Gateway', 'Route 53'] },
]

const roles = [
  { title: 'Lead Engineer', company: 'Presidio', dates: 'Nov 2025 — Present', copy: 'Lead cloud infrastructure projects and design solutions for clients across multiple industries.', tags: ['Leadership', 'AWS', 'Azure'] },
  { title: 'Senior Engineer', company: 'Presidio', dates: 'Nov 2023 — Nov 2025', copy: 'Implemented AWS landing zones and account provisioning, built deployment pipelines for container workloads, and delivered hybrid networking and single sign-on.', tags: ['Control Tower', 'Terraform', 'Kubernetes', 'GitLab CI'] },
  { title: 'Cloud Engineer', company: 'Presidio', dates: 'Mar 2021 — Nov 2023', copy: 'Designed AWS environments, automated provisioning and delivery, and led migrations with an emphasis on continuity, security, and cost.', tags: ['AWS', 'Terraform', 'Cloud Migration'] },
  { title: 'Trainee', company: 'LinuxWorld Informatics', dates: 'May 2020 — Jun 2021', copy: 'Built a foundation in Linux, cloud infrastructure, and DevOps.', tags: ['Linux', 'Cloud'] },
  { title: 'Freelance Developer', company: 'Self-employed', dates: 'Jul 2018 — May 2020', copy: 'Built web applications and began working with cloud technologies.', tags: ['Web Development'] },
]

const stack = [
  { name: 'Cloud platforms', icon: 'cloud', tools: ['AWS', 'Microsoft Azure', 'Control Tower', 'CloudFormation'] },
  { name: 'Infrastructure & delivery', icon: 'branch', tools: ['Terraform', 'GitLab CI/CD', 'Jenkins', 'AWS CodePipeline'] },
  { name: 'Containers & operations', icon: 'layers', tools: ['Docker', 'Kubernetes', 'Linux', 'Prometheus', 'Grafana'] },
  { name: 'Networking & identity', icon: 'shield', tools: ['VPC', 'VPN', 'Direct Connect', 'IAM', 'SSO'] },
] as const

const credentials = [
  ['AWS Certified Solutions Architect – Associate', 'Amazon Web Services'],
  ['AWS Certified Cloud Practitioner', 'Amazon Web Services'],
  ['AWS Certified Advanced Networking – Specialty (ANS-C01)', 'Amazon Web Services'],
  ['Azure Certified', 'Microsoft'],
  ['Terraform Certified', 'HashiCorp'],
]

function Icon({ name, size = 20 }: { name: Glyph; size?: number }) {
  const paths: Record<Glyph, string> = {
    arrow: 'M4 12h15m-6-6 6 6-6 6', up: 'M6 18 18 6M8 6h10v10', down: 'M12 4v15m-6-6 6 6 6-6',
    cloud: 'M6.5 18a4.5 4.5 0 0 1-.6-9 6.2 6.2 0 0 1 12 1.2A4 4 0 1 1 18 18Z',
    branch: 'M6 3v12m12-8a6 6 0 0 1-6 6H6m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm12-14a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
    shield: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-3-10 2 2 4-4',
    layers: 'm12 2 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5m-18 5 9 5 9-5',
    network: 'M9 3h6v5H9zm-7 13h6v5H2zm14 0h6v5h-6zM12 8v4m-7 4v-4h14v4',
    code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18', pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
    mail: 'M3 5h18v14H3zm0 1 9 7 9-7', close: 'm6 6 12 12M6 18 18 6', menu: 'M3 6h18M3 12h18M3 18h18', check: 'm5 12 4 4L19 6',
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={paths[name]} /></svg>
}

const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-9 lg:px-14'
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-accent px-5 text-sm font-bold text-white transition-colors hover:bg-[#4425a7]'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-[#d6d0e6] bg-white px-5 text-sm font-bold transition-colors hover:border-accent hover:text-accent'
const mono = 'font-mono text-sm'

function SectionTitle({ index, title, intro }: { index: string; title: string; intro?: string }) {
  return <div>
    <p className={`${mono} mb-3 font-medium tracking-[0.09em] text-accent`}>{index}</p>
    <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.02] font-bold tracking-[-0.06em]">{title}</h2>
    {intro && <p className="mt-4 max-w-xl leading-relaxed text-muted">{intro}</p>}
  </div>
}

function Topology() {
  const nodes = [
    { x: 33, label: 'Terraform', sub: 'Provision', icon: 'layers' as const },
    { x: 176, label: 'CI/CD', sub: 'Deliver', icon: 'branch' as const },
    { x: 319, label: 'Kubernetes', sub: 'Run', icon: 'network' as const },
  ]
  return <figure aria-label="Illustrated engineering stack: AWS and Azure, with Terraform for provisioning, CI/CD for delivery, and Kubernetes for workloads." className="relative isolate overflow-hidden rounded-2xl border border-[#302949] bg-[#17132b] text-[#f5efff] shadow-[0_20px_52px_-23px_#2d1f65]">
    <div className="flex min-h-12 items-center justify-between gap-2 border-b border-[#39324e] bg-[#1e1933] px-4 sm:px-5">
      <div className="flex items-center gap-3"><span className="flex gap-1.5" aria-hidden="true"><i className="size-2 rounded-full bg-[#ab8eff]"/><i className="size-2 rounded-full bg-[#736097]"/><i className="size-2 rounded-full bg-[#53466f]"/></span><span className={`${mono} text-[#ddd4f6]`}>cloud-stack.svg</span></div>
      <Icon name="code" size={17} />
    </div>
    <div className="relative bg-[radial-gradient(ellipse_at_50%_42%,#2c2051,transparent_70%),radial-gradient(circle,#51426e_1px,transparent_1px)] [background-size:auto,18px_18px] px-2 py-3 sm:px-5">
      <svg aria-hidden="true" viewBox="0 0 462 264" className="block w-full">
        <defs><linearGradient id="node-fill" x2="0" y2="1"><stop stopColor="#37285b"/><stop offset="1" stopColor="#251b42"/></linearGradient></defs>
        <path d="M231 108v33m-143 30v-16q0-14 14-14h258q14 0 14 14v16m-143-30v30" fill="none" stroke="#9f7cf7" strokeWidth="1.5" strokeDasharray="4 5"/>
        <circle cx="231" cy="141" r="4" fill="#c3aaff"/>
        <circle cx="88" cy="171" r="3" fill="#c3aaff"/><circle cx="231" cy="171" r="3" fill="#c3aaff"/><circle cx="374" cy="171" r="3" fill="#c3aaff"/>
        <rect x="142" y="29" width="178" height="77" rx="13" fill="url(#node-fill)" stroke="#a985ff" />
        <path d="M219 65a5 5 0 0 1-.6-10 7 7 0 0 1 13.4 1.2 4.5 4.5 0 1 1 .2 8.8z" transform="translate(5 0)" fill="none" stroke="#d3bcff" strokeWidth="1.8"/>
        <text x="231" y="87" textAnchor="middle" fill="#f9f3ff" fontSize="16" fontWeight="600" className="font-mono">AWS / AZURE</text>
        {nodes.map(({ x, label, sub, icon }) => <g key={label}>
          <rect x={x} y="173" width="110" height="76" rx="10" fill="#211937" stroke="#6c539e" />
          <foreignObject x={x + 46} y="183" width="20" height="20"><div className="text-[#c6aaff]"><Icon name={icon} size={18}/></div></foreignObject>
          <text x={x + 55} y="221" textAnchor="middle" fill="#f9f3ff" fontSize="14" className="font-mono">{label}</text>
          <text x={x + 55} y="238" textAnchor="middle" fill="#c7b9e0" fontSize="12" className="font-mono">{sub}</text>
        </g>)}
      </svg>
    </div>
    <figcaption className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[#39324e] bg-[#1e1933] px-4 py-2 sm:px-5">
      <span className={`${mono} flex items-center gap-2 text-[#e0d6f7]`}><span className="size-2 rounded-full bg-[#a2edc0]"/> Infrastructure as code</span><span className={`${mono} text-[#c2b5da]`}>FIG. 01</span>
    </figcaption>
  </figure>
}

function ProjectDialog({ project, close }: { project: Project; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => { element?.close() }
  }, [])
  return <dialog ref={dialog} onCancel={(event) => { event.preventDefault(); close() }} onClick={(event) => { if (event.target === event.currentTarget) close() }} aria-labelledby="project-title" className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-xl overflow-auto rounded-2xl bg-white p-0 text-ink shadow-2xl backdrop:bg-[#171528]/65">
    <div className="p-6 sm:p-9">
      <div className="flex items-center justify-between gap-4"><p className={`${mono} text-accent`}>{project.category}</p><button autoFocus onClick={close} aria-label="Close project" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line hover:text-accent"><Icon name="close"/></button></div>
      <h2 id="project-title" className="mt-4 font-display text-4xl leading-tight font-bold tracking-[-0.05em]">{project.title}</h2>
      <p className="mt-4 leading-relaxed text-muted">{project.detail}</p>
      <ul className="mt-6 flex flex-wrap gap-2">{project.stats.map(stat => <li key={stat} className="rounded-md bg-[#eee8ff] px-3 py-2 text-sm font-bold text-accent">{stat}</li>)}</ul>
      <p className="mt-6 border-t border-line pt-4 text-sm text-muted">{project.stack.join(' · ')}</p>
    </div>
  </dialog>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState<Filter>('All projects')
  const [project, setProject] = useState<Project | null>(null)
  const projectTrigger = useRef<HTMLButtonElement | null>(null)
  const menuTrigger = useRef<HTMLButtonElement>(null)
  const visible = projects.map((item, index) => ({ item, index })).filter(({ item }) => filter === 'All projects' || item.filters.includes(filter))
  const today = new Date()
  const years = today.getFullYear() - 2021 - Number(today.getMonth() < 2)
  function closeProject() {
    setProject(null)
    requestAnimationFrame(() => projectTrigger.current?.focus())
  }

  return <>
    <a href="#main" className="sr-only rounded bg-white px-4 py-3 focus:not-sr-only focus:fixed focus:z-50">Skip to content</a>
    <header className="sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur-md">
      <div className={`${wrap} flex min-h-[72px] items-center justify-between gap-4`} onKeyDown={event => { if (event.key === 'Escape' && menuOpen) { setMenuOpen(false); menuTrigger.current?.focus() } }}>
        <a href="#home" aria-label="Azeemushan Ali, home" className="inline-flex min-h-11 shrink-0 items-center gap-2.5 font-display text-lg font-bold tracking-tight"><span className="grid size-9 place-items-center rounded-lg bg-accent text-white"><Icon name="code" size={19}/></span>Azeemushan<span className="-ml-2 text-accent">.</span></a>
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {nav.map(([label, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-bold text-muted hover:text-accent">{label}</a>)}
        </nav>
        <a href="#contact" className={`${secondary} hidden min-h-11 px-4 md:inline-flex`}>Get in touch <Icon name="up" size={16}/></a>
        <button ref={menuTrigger} type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-nav" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} className="grid size-11 place-items-center rounded-lg border border-line md:hidden"><Icon name={menuOpen ? 'close' : 'menu'}/></button>
        <nav id="mobile-nav" hidden={!menuOpen} aria-label="Mobile navigation" className="absolute inset-x-0 top-full border-b border-line bg-paper px-5 py-3 shadow-lg md:hidden">
          {[...nav, ['Contact', '#contact']].map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center font-bold text-muted hover:text-accent">{label}</a>)}
        </nav>
      </div>
    </header>

    <main id="main">
      <section id="home" className="scroll-mt-24 bg-[radial-gradient(ellipse_at_85%_35%,#ece5fc_0%,transparent_56%)]">
        <div className={wrap}>
          <div className="grid items-center gap-10 pt-12 pb-10 sm:pt-16 sm:pb-14 lg:grid-cols-[1.06fr_1fr] lg:gap-14 lg:pt-[76px]">
            <div>
              <p className={`${mono} inline-flex min-h-8 items-center gap-2 rounded-full border border-[#ded4fc] bg-[#efe9ff] px-3 font-medium text-[#4d2ba8]`}><span className="size-2 rounded-full bg-accent"/> LEAD ENGINEER AT PRESIDIO</p>
              <h1 className="mt-5 font-display text-[clamp(2.8rem,7.15vw,6.7rem)] leading-[0.91] font-bold tracking-[-0.085em]">Azeemushan<br/>Ali<span className="text-accent">.</span></h1>
              <p className="mt-5 font-display text-[clamp(1.3rem,2.45vw,2rem)] leading-tight font-bold tracking-[-0.04em]">Cloud <span className="text-accent">&amp;</span> DevOps Engineer</p>
              <p className="mt-4 max-w-[460px] text-[16px] leading-[1.7] text-muted">I build secure cloud foundations and automate the path from code to production, with AWS, Azure, Terraform, and CI/CD.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a className={primary} href="#projects">Explore my work <Icon name="down" size={17}/></a>
                <a className={secondary} href={linkedin} target="_blank" rel="noreferrer">LinkedIn <Icon name="up" size={16}/></a>
              </div>
            </div>
            <Topology />
          </div>
          <div className="grid grid-cols-2 gap-y-5 border-t border-line py-6 sm:grid-cols-4 sm:py-7">
            {[[`${years}+`, 'Years in cloud engineering'], ['50+', 'Projects completed'], [`0${credentials.length}`, 'Cloud & IaC certifications'], ['Bengaluru', 'Karnataka, India']].map(([value, label], index) => <div key={label} className={`min-w-0 ${index === 0 ? '' : index === 2 ? 'sm:border-l sm:border-line sm:pl-5 lg:pl-8' : 'border-l border-line pl-4 sm:pl-5 lg:pl-8'}`}>
              <p className="flex items-center gap-2 font-display text-[clamp(1.3rem,3vw,2rem)] leading-tight font-bold tracking-[-0.05em]">{index === 3 && <span className="text-accent"><Icon name="pin" size={17}/></span>}{value}</p><p className="mt-1 pr-2 text-sm leading-snug text-muted">{label}</p>
            </div>)}
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-[72px] border-y border-line bg-white/65 py-14 sm:py-18">
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle index="01 / PROJECTS" title="Selected work" intro="Cloud infrastructure and delivery projects, from landing zones to disaster recovery."/>
            <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1.5">
              {filters.map(label => <button type="button" aria-pressed={filter === label} key={label} onClick={() => setFilter(label)} className={`min-h-11 cursor-pointer rounded-lg border px-3 text-sm font-bold transition-colors ${filter === label ? 'border-accent bg-[#ece5ff] text-[#4425a7]' : 'border-line bg-white text-muted hover:border-accent hover:text-accent'}`}>{label}</button>)}
            </div>
          </div>
          <p role="status" className="sr-only">{visible.length} {visible.length === 1 ? 'project' : 'projects'} shown</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map(({ item, index }) => <article key={item.title} className="flex flex-col rounded-xl border border-line bg-white p-5 transition-colors hover:border-[#a68be9] sm:p-6">
              <div className="flex items-center justify-between gap-3"><span className="grid size-11 place-items-center rounded-lg bg-[#efe9ff] text-accent"><Icon name={item.glyph}/></span><span className={`${mono} text-muted`}>0{index + 1}</span></div>
              <p className={`${mono} mt-5 text-accent`}>{item.category}</p>
              <h3 className="mt-1 font-display text-[1.45rem] leading-tight font-bold tracking-[-0.045em]">{item.title}</h3>
              <p className="mt-2 grow text-sm leading-relaxed text-muted">{item.intro}</p>
              <div className="mt-5 flex flex-wrap gap-2">{item.stats.slice(0, 1).map(stat => <span key={stat} className="rounded-md bg-paper px-2.5 py-1 text-xs font-bold text-muted">{stat}</span>)}</div>
              <button type="button" onClick={event => { projectTrigger.current = event.currentTarget; setProject(item) }} aria-haspopup="dialog" aria-label={`View project: ${item.title}`} className="mt-3 flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 border-t border-line text-left text-sm font-bold text-accent hover:text-ink">View project <Icon name="up" size={17}/></button>
            </article>)}
          </div>
        </div>
      </section>

      <section id="experience" className={`${wrap} scroll-mt-[72px] py-14 sm:py-20`}>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.75fr] lg:gap-12">
          <SectionTitle index="02 / CAREER" title="Experience" intro="From cloud engineering to leading infrastructure projects at Presidio."/>
          <ol className="border-t border-line">
            {roles.map((role, index) => <li key={role.title} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[10rem_1fr] sm:gap-5">
              <p className={`${mono} text-muted`}>{role.dates}</p>
              <div><div className="flex flex-wrap items-center gap-2"><h3 className="font-display text-xl font-bold">{role.title}</h3>{index === 0 && <span className="rounded-full bg-[#e9e0ff] px-2 py-1 text-xs font-bold text-accent">Current</span>}</div><p className="mt-1 text-sm font-bold text-accent">{role.company}</p><p className="mt-2 text-sm leading-relaxed text-muted">{role.copy}</p><p className="mt-2 text-sm text-muted">{role.tags.join(' · ')}</p></div>
            </li>)}
          </ol>
        </div>
      </section>

      <section id="skills" className="scroll-mt-[72px] border-y border-line bg-[#eee9fa] py-14 sm:py-18">
        <div className={wrap}>
          <SectionTitle index="03 / TOOLKIT" title="Technical stack"/>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stack.map(group => <article key={group.name} className="rounded-xl border border-line bg-white p-5"><div className="text-accent"><Icon name={group.icon}/></div><h3 className="mt-4 font-display text-lg font-bold">{group.name}</h3><ul className="mt-3 flex flex-wrap gap-2">{group.tools.map(tool => <li key={tool} className="rounded-md bg-paper px-2 py-1 text-sm text-muted">{tool}</li>)}</ul></article>)}
          </div>
        </div>
      </section>

      <section id="about" className={`${wrap} grid scroll-mt-[72px] gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16`}>
        <div><SectionTitle index="04 / PROFILE" title="About me"/><p className="mt-5 leading-relaxed text-muted">I’m a Lead Cloud &amp; DevOps Engineer at Presidio, based in Bengaluru. I design and manage cloud infrastructure, automate deployments, and help teams migrate workloads with as little disruption as possible.</p><p className="mt-4 leading-relaxed text-muted">I earned a B.Tech in Computer Science from IMS Engineering College, Ghaziabad, in 2021. I enjoy working with teams to solve infrastructure problems and making what we build easier to operate.</p></div>
        <div id="certifications" className="scroll-mt-24 rounded-xl border border-line bg-white p-5 sm:p-7"><h3 className="font-display text-2xl font-bold">Certifications</h3><ul className="mt-3 divide-y divide-line">{credentials.map(([title, issuer]) => <li key={title} className="flex gap-3 py-3"><span className="mt-1 text-accent"><Icon name="check" size={16}/></span><div><p className="text-sm font-bold">{title}</p><p className="mt-0.5 text-sm text-muted">{issuer}</p></div></li>)}</ul></div>
      </section>

      <section id="contact" className="scroll-mt-[72px] bg-[#1c1633] py-14 text-white sm:py-18">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-7`}><div><p className={`${mono} mb-3 text-[#d4bfff]`}>05 / CONTACT</p><h2 className="font-display text-4xl font-bold tracking-[-0.055em] sm:text-5xl">Let’s talk cloud.</h2><p className="mt-3 max-w-md leading-relaxed text-[#ded2f6]">Have a project in mind or want to compare notes on infrastructure and DevOps? I’d like to hear from you.</p></div>
          <div className="flex flex-wrap gap-3"><a href={`mailto:${email}`} className="inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#d7c4ff] px-5 text-sm font-bold text-[#201339] hover:bg-white"><Icon name="mail" size={17}/> Email me</a><a href={github} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-3 rounded-lg border border-[#a895cc] px-5 text-sm font-bold hover:bg-[#362753]">GitHub <Icon name="up" size={17}/></a></div>
        </div>
      </section>
    </main>
    <footer className={`${wrap} flex flex-wrap items-center justify-between gap-2 py-4 text-sm text-muted`}><p>© {today.getFullYear()} Azeemushan Ali</p><a href="#home" className="inline-flex min-h-11 items-center gap-2 font-bold hover:text-accent">Back to top <Icon name="up" size={16}/></a></footer>
    {project && <ProjectDialog project={project} close={closeProject}/>}
  </>
}
