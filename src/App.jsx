import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, HomeIcon, Phone, Award, GraduationCap, Briefcase, FileCode2, Users, ArrowDown, ArrowRight, Sun, Moon, ArrowUp } from 'lucide-react'

const btnPrimary = "inline-flex items-center gap-2 text-sm px-4 py-2 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 active:scale-[.98] transition"
const btnGhost = "inline-flex items-center gap-2 text-sm px-4 py-2 rounded-2xl border border-slate-200 hover:bg-slate-50 active:scale-[.98] transition dark:border-slate-700 dark:hover:bg-slate-800"

function chipClass(kind) {
  const base = "px-2 py-1 rounded-full text-[12px] font-medium"
  const map = {
    ml: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200",
    rag: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-200",
    data: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200",
    cloud: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/40 dark:text-cyan-200",
    cv: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200",
    iot: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200",
    misc: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200",
  }
  return `${base} ${map[kind] ?? map.misc}`
}

function tagKind(tag) {
  const t = tag.toLowerCase()
  if (/(rag|llm|vector)/.test(t)) return "rag"
  if (/(tensorflow|keras|sklearn|mlflow|cnn|model|classification)/.test(t)) return "ml"
  if (/(sql|pandas|data|pipeline|feature|etl|recommenders)/.test(t)) return "data"
  if (/(aws|azure|cloud|api|server|sagemaker)/.test(t)) return "cloud"
  if (/(opencv|vision|resnet)/.test(t)) return "cv"
  if (/(iot|raspberry)/.test(t)) return "iot"
  return "misc"
}

export default function App() {
  const GITHUB_URL = "https://github.com/Jwalasri"
  const LINKEDIN_URL = "https://www.linkedin.com/in/jwalasri-yerramsetti-840593226/"
  const EMAIL = "jwalasriyerramsetti@gmail.com"

  // Inject Google Fonts
  useEffect(() => {
    const links = [
      ["link", { rel: "preconnect", href: "https://fonts.googleapis.com" }],
      ["link", { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" }],
      ["link", { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800;900&family=Libre+Baskerville:wght@700;900&display=swap" }],
    ]
    const created = []
    links.forEach(([tag, attrs]) => {
      const el = document.createElement(tag)
      Object.entries(attrs).forEach(([k,v]) => el.setAttribute(k, v))
      document.head.appendChild(el); created.push(el)
    })
    return () => { created.forEach(el => el.remove()) }
  }, [])

  // Dark mode
  const [dark, setDark] = useState(false)
  useEffect(() => {
    const saved = localStorage.getItem("theme_dark")
    const shouldDark = saved === "true"
    setDark(shouldDark)
    document.documentElement.classList.toggle("dark", shouldDark)
  }, [])
  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
    localStorage.setItem("theme_dark", String(next))
  }

  // Smooth scroll
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href').slice(1)
      const el = document.getElementById(id)
      if (el) {
        e.preventDefault()
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        history.replaceState(null, '', `#${id}`)
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  // Back-to-top
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100 text-slate-900 overflow-hidden dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 dark:text-slate-100">
      <a href="#intro" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 bg-blue-700 text-white px-3 py-2 rounded">Skip to content</a>

      {/* Background blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <motion.div className="absolute w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply blur-3xl opacity-30 animate-float dark:bg-blue-900" style={{ top: "10%", left: "15%" }} animate={{ y: [0, 30, 0] }} transition={{ duration: 8, repeat: Infinity }} />
        <motion.div className="absolute w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply blur-3xl opacity-30 animate-float dark:bg-purple-900" style={{ bottom: "15%", right: "10%" }} animate={{ y: [0, -40, 0] }} transition={{ duration: 10, repeat: Infinity }} />
      </div>

      <Header LINKEDIN_URL={LINKEDIN_URL} GITHUB_URL={GITHUB_URL} EMAIL={EMAIL} dark={dark} toggleDark={toggleDark} />

      <main className="mx-auto max-w-6xl px-4 relative z-10">
        <IntroSection />
        <EducationSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertificationsSection />
        <LeadershipSection />
        <ContactSection EMAIL={EMAIL} LINKEDIN_URL={LINKEDIN_URL} GITHUB_URL={GITHUB_URL} />
      </main>

      {showTop && (
        <a href="#intro" className="fixed bottom-6 right-6 rounded-full p-3 bg-blue-600 text-white shadow-lg hover:bg-blue-700" aria-label="Back to top">
          <ArrowUp className="w-5 h-5" />
        </a>
      )}

      <SiteFooter LINKEDIN_URL={LINKEDIN_URL} GITHUB_URL={GITHUB_URL} EMAIL={EMAIL} />
    </div>
  )
}

function Header({ LINKEDIN_URL, GITHUB_URL, EMAIL, dark, toggleDark }) {
  const items = [
    { id: 'intro', label: 'Home', icon: <HomeIcon className="w-4 h-4"/> },
    { id: 'education', label: 'Education', icon: <GraduationCap className="w-4 h-4"/> },
    { id: 'experience', label: 'Experience', icon: <Briefcase className="w-4 h-4"/> },
    { id: 'projects', label: 'Projects', icon: <FileCode2 className="w-4 h-4"/> },
    { id: 'certifications', label: 'Certifications', icon: <Award className="w-4 h-4"/> },
    { id: 'leadership', label: 'Leadership', icon: <Users className="w-4 h-4"/> },
    { id: 'contact', label: 'Contact', icon: <Phone className="w-4 h-4"/> },
  ]
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b dark:bg-slate-900/70 dark:border-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <a href="#intro" className="font-extrabold text-lg tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-purple-600 dark:from-blue-400 dark:to-purple-400">Jwala Sri Yerramsetti</a>
        <nav className="hidden lg:flex gap-5 text-sm">
          {items.map(item => (
            <a key={item.id} href={`#${item.id}`} className="inline-flex items-center gap-2 hover:text-blue-700 dark:hover:text-blue-400">
              {item.icon}
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={`mailto:${EMAIL}`} className={btnGhost}><Mail className="w-4 h-4"/> Email</a>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className={btnGhost}><Linkedin className="w-4 h-4"/> LinkedIn</a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className={btnGhost}><Github className="w-4 h-4"/> GitHub</a>
          <button onClick={toggleDark} aria-label="Toggle dark mode" className="ml-2 p-2 rounded-xl border border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
            {dark ? <Sun className="w-4 h-4"/> : <Moon className="w-4 h-4"/>}
          </button>
        </div>
      </div>
    </header>
  )
}

function SectionTitle({ icon, children }) {
  return (
    <motion.h2 className="section-title text-2xl md:text-3xl font-bold flex items-center gap-2" initial={{opacity:0}} whileInView={{opacity:1}} viewport={{ once: true }} transition={{duration:0.5}}>
      <span className="text-blue-600 dark:text-blue-400">{icon}</span>
      {children}
    </motion.h2>
  )
}

function SectionNav({ nextId, label }) {
  return (
    <div className="mt-10 flex justify-end">
      <a href={`#${nextId}`} className={btnPrimary}>
        Next: {label}
        <ArrowRight className="w-4 h-4"/>
      </a>
    </div>
  )
}

function IntroSection() {
  return (
    <section id="intro" className="py-28 flex flex-col items-center text-center">
      <motion.h1 initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} transition={{duration:0.6}} className="hero-serif text-5xl md:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-800 to-purple-700 mb-6 dark:from-blue-300 dark:to-purple-300">
        Jwala Sri Yerramsetti
      </motion.h1>
      <motion.p initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} transition={{duration:0.8, delay:0.1}} className="max-w-3xl text-lg md:text-xl text-slate-700 leading-relaxed bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-md dark:bg-slate-800/60 dark:text-slate-100">
        GenAI/ML engineer who ships. I turn data into products: <strong>RAG assistants</strong>, <strong>predictive models</strong>, and <strong>scalable ML systems</strong>. Balanced by strong academics, active co‑curricular leadership, and meaningful social service—so I bring both rigor and heart to every team.
      </motion.p>
      <motion.a href="#education" initial={{opacity:0}} animate={{opacity:[0,1,0]}} transition={{duration:2, repeat:Infinity}} className="mt-12 flex flex-col items-center text-blue-600 cursor-pointer dark:text-blue-300">
        <ArrowDown className="w-8 h-8 animate-bounce" />
        <span className="text-sm mt-2">Scroll Down</span>
      </motion.a>
      <SectionNav nextId="education" label="Education" />
    </section>
  )
}

function EducationSection() {
  return (
    <section id="education" className="py-16">
      <SectionTitle icon={<GraduationCap className="w-6 h-6"/>}>Education</SectionTitle>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 p-5 bg-white/80 hover:shadow-md transition dark:bg-slate-900/60 dark:border-slate-800">
          <h3 className="font-semibold">MS, Information Technology</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">University of Cincinnati • Aug 2023 – Dec 2024</p>
          <p className="text-sm mt-2">Data engineering • AI/ML • Analytics</p>
        </div>
        <div className="rounded-2xl border border-slate-200 p-5 bg-white/80 hover:shadow-md transition dark:bg-slate-900/60 dark:border-slate-800">
          <h3 className="font-semibold">B.Tech, Computer Science</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">MLRIT • Aug 2019 – May 2023</p>
          <p className="text-sm mt-2">CS foundations • Data structures • Applied ML</p>
        </div>
      </div>
      <SectionNav nextId="experience" label="Experience" />
    </section>
  )
}

function ExperienceSection() {
  const jobs = [
    { title: "Gen AI Engineer", org: "Shop Smart Retail Solutions", dates: "Jan 2025 – Present • Remote, US", bullets: [
      "Built a GenAI bot with RAG to analyze products & forecast behavior.",
      "Designed predictive models to find high‑potential segments.",
      "Automated pipelines to push insights into retail systems in real‑time.",
    ], skills: ["Apache Spark","Microsoft Azure"] },
    { title: "ML Engineer", org: "Secure Life Insurance Agency LLC", dates: "Jan 2024 – Dec 2024 • Remote, US", bullets: [
      "Churn models (LogReg, Trees, Ensembles) with production inference.",
      "Real‑time risk scoring integrated into customer platforms.",
      "Automated monitoring & retraining to sustain accuracy.",
    ], skills: ["Data Pipelines","Python","Apache Spark","SQL","Microsoft Azure","Data Engineering"] },
    { title: "Data Scientist (Intern)", org: "KOHLER India", dates: "Mar 2022 – Mar 2023 • Hyderabad, IN (Hybrid)", bullets: [
      "Recommendation systems for cross‑sell/upsell.",
      "Collaborative filtering & predictive analytics to lift LTV.",
      "eCommerce integration with dashboards & A/B testing.",
    ], skills: ["Azure Data Lake","ETL","Data Mining","GCP","Big Data","Apache Spark"] },
  ]
  return (
    <section id="experience" className="py-16">
      <SectionTitle icon={<Briefcase className="w-6 h-6"/>}>Professional Experience</SectionTitle>
      <div className="mt-6 grid gap-6">
        {jobs.map((job) => (
          <div key={job.title+job.org} className="rounded-2xl border border-slate-200 p-5 bg-white/80 hover:shadow-md transition dark:bg-slate-900/60 dark:border-slate-800">
            <h3 className="font-semibold leading-tight">{job.title} — {job.org}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{job.dates}</p>
            <ul className="list-disc pl-5 space-y-1 text-sm mt-2">
              {job.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
            <div className="flex flex-wrap gap-2 mt-3">
              {job.skills.map((s) => <span key={s} className={chipClass(tagKind(s))}>{s}</span>)}
            </div>
          </div>
        ))}
      </div>
      <SectionNav nextId="projects" label="Projects" />
    </section>
  )
}

function ProjectsSection() {
  const projects = [
    { title: "Retail Insight Genie (RAG + Predictive)", problem: "Instant, contextual retail insights.", approach: "Multi‑source data → RAG (retrieval + LLM) → predictive models → APIs & dashboards.", result: "Actionable insights; better targeting & forecasting.", tech: ["Python","RAG","Vector Search","APIs","Cloud"], repo: "https://github.com/Jwalasri/retail-insight-genie-rag" },
    { title: "Insurance Guardian (Churn Prediction)", problem: "Flag at‑risk customers early.", approach: "EDA + features; tuned ensembles; prod inference with monitoring.", result: "Real‑time churn signals in CRM.", tech: ["Python","scikit‑learn","MLflow","Evidently","Cloud"], repo: "https://github.com/Jwalasri/insurance-guardian-churn" },
    { title: "Growth Accelerator (Recommendations)", problem: "Lift cross‑sell/upsell.", approach: "Collaborative filtering + association rules; eComm integration; A/B tests.", result: "Measured conversion & LTV uplift.", tech: ["Python","SQL","Recommenders","Dashboards"], repo: "https://github.com/Jwalasri/growth-accelerator-recsys" },
    { title: "Energy Consumption Prediction", problem: "Forecast building usage.", approach: "GBR & RF with engineered features.", result: "~90% accuracy.", tech: ["Python","scikit‑learn","pandas"], repo: "#" },
    { title: "Fine‑Grained Weather Forecasting (ML)", problem: "Better short‑term forecasts.", approach: "SVM & Logistic Regression on historical windows.", result: "Accurate predictions for planning.", tech: ["Python","Classic ML"], repo: "https://github.com/Jwalasri/MACHINE-LEARNING-BASED-EFFECTIVE-FINE-GRAINED-WEATHER-FORECASTING-MODEL" },
    { title: "IoT Weather Reporting System", problem: "Real‑time sensor feeds.", approach: "Raspberry Pi + sensors; logging & reporting.", result: "Reliable streaming data for analytics.", tech: ["IoT","Raspberry Pi","Python"], repo: "https://github.com/Jwalasri/iot-weather-reporting" },
    { title: "Smart Parking (RFID + CV)", problem: "Automate access/recognition.", approach: "RFID flow + ResNet‑50 validation.", result: "Smoother entry & better utilization.", tech: ["RFID","Computer Vision","ResNet‑50"], repo: "https://github.com/Jwalasri/smart-parking-rfid" },
    { title: "CNN Image Classification (CIFAR‑10)", problem: "Benchmark classification.", approach: "TensorFlow/Keras CNNs + train/val pipeline.", result: "High CIFAR‑10 accuracy.", tech: ["TensorFlow","Keras","CNN"], repo: "https://github.com/Jwalasri/cnn-image-classification" },
  ]
  return (
    <section id="projects" className="py-16">
      <SectionTitle icon={<FileCode2 className="w-6 h-6"/>}>Projects</SectionTitle>
      <p className="mt-2 text-slate-600 dark:text-slate-300">Problem → Approach → Result</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <div key={p.title} className="rounded-2xl border border-slate-200 p-5 bg-white/80 hover:shadow-md transition dark:bg-slate-900/60 dark:border-slate-800">
            <h3 className="font-semibold leading-snug">{p.title}</h3>
            <div className="flex flex-wrap gap-2 mt-2">
              {p.tech.map((t) => <span key={t} className={chipClass(tagKind(t))}>{t}</span>)}
            </div>
            <div className="space-y-2 text-sm mt-3">
              <p><span className="font-semibold">Problem:</span> {p.problem}</p>
              <p><span className="font-semibold">Approach:</span> {p.approach}</p>
              <p><span className="font-semibold">Result:</span> {p.result}</p>
            </div>
            {p.repo && p.repo !== '#' && (
              <div className="pt-4">
                <a href={p.repo} target="_blank" rel="noreferrer" className={btnPrimary}>View Repo</a>
              </div>
            )}
          </div>
        ))}
      </div>
      <SectionNav nextId="certifications" label="Certifications" />
    </section>
  )
}

function CertificationsSection() {
  const certs = [
    { title: "Microsoft Certified: Azure Data Engineer Associate (DP-203)", provider: "Microsoft", logo: "https://img.icons8.com/color/48/000000/microsoft.png", url: "#" },
    { title: "Azure Synapse Analytics: Delta Lake — Microsoft Badge", provider: "Microsoft", logo: "https://img.icons8.com/color/48/000000/microsoft.png", url: "#" },
    { title: "Azure Synapse Analytics: Apache Spark Pools — Microsoft Trophy", provider: "Microsoft", logo: "https://img.icons8.com/color/48/000000/microsoft.png", url: "#" },
    { title: "VMware VCP-DCV Certification", provider: "VMware", logo: "https://img.icons8.com/color/48/000000/vmware.png", url: "#" },
    { title: "Power BI Data Dashboards — LinkedIn Learning", provider: "LinkedIn Learning", logo: "https://img.icons8.com/color/48/000000/linkedin.png", url: "https://www.linkedin.com/learning/certificates/40028d0c17b9d5eb904959cf074416faa9692b2448ec7f7a227713fd87654879?u=2133849" },
    { title: "Become a Data Analyst — LinkedIn Learning", provider: "LinkedIn Learning", logo: "https://img.icons8.com/color/48/000000/linkedin.png", url: "https://www.linkedin.com/learning/certificates/b920020c9829024c8d0e0fa844620c895bc747879865d958bcf286949844586a?u=2133849" },
    { title: "Data Literacy: Exploring and Describing Data — LinkedIn Learning", provider: "LinkedIn Learning", logo: "https://img.icons8.com/color/48/000000/linkedin.png", url: "https://www.linkedin.com/learning/certificates/c6918b2f70d453ed9b0d8b86402d55da365327d8033998b3c495ee4ca66d9e3d?u=2133849" },
    { title: "Learning Data Analytics Part 2 — LinkedIn Learning", provider: "LinkedIn Learning", logo: "https://img.icons8.com/color/48/000000/linkedin.png", url: "https://www.linkedin.com/learning/certificates/9058960f877915b4460693adbe41d4f8a3528b972eb842ef176889719b298386?u=2133849" },
    { title: "Learning Data Analytics: 1 Foundations — LinkedIn Learning", provider: "LinkedIn Learning", logo: "https://img.icons8.com/color/48/000000/linkedin.png", url: "https://www.linkedin.com/learning/certificates/44b3d5e42b9e08ad7faf527daf463eebd092d83d3c6bc8d12fea2f9cc3d5be6e?u=2133849" },
    { title: "Learning Data Visualization — LinkedIn Learning", provider: "LinkedIn Learning", logo: "https://img.icons8.com/color/48/000000/linkedin.png", url: "https://www.linkedin.com/learning/certificates/483547e22132f899f78d4963700a9ba0a9618af11cc648ce5dc0ca3c88d0aaf9?u=2133849" },
    { title: "Learning Excel: Data Analysis — LinkedIn Learning", provider: "LinkedIn Learning", logo: "https://img.icons8.com/color/48/000000/linkedin.png", url: "https://www.linkedin.com/learning/certificates/9e0e8d0a1fd260ecf83ed2d4d9bf1d12d52b232fd7584fc5fb7ee3053aa66509?u=2133849" },
  ]
  return (
    <section id="certifications" className="py-16">
      <SectionTitle icon={<Award className="w-6 h-6"/>}>Certifications & LinkedIn Learning</SectionTitle>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certs.map(c => (
          <a key={c.title} href={c.url} target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-200 p-5 bg-white/80 hover:shadow-lg hover:-translate-y-[2px] transition block text-center dark:bg-slate-900/60 dark:border-slate-800">
            <img src={c.logo} alt={c.provider} className="w-12 h-12 mx-auto mb-2" />
            <div className="text-base font-semibold">{c.title}</div>
            <div className="text-sm text-slate-500 dark:text-slate-300">{c.provider}</div>
          </a>
        ))}
      </div>
      <SectionNav nextId="leadership" label="Leadership & Volunteering" />
    </section>
  )
}

function LeadershipSection() {
  return (
    <section id="leadership" className="py-16">
      <SectionTitle icon={<Users className="w-6 h-6"/>}>Leadership & Volunteering</SectionTitle>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 p-5 bg-white/80 hover:shadow-md transition dark:bg-slate-900/60 dark:border-slate-800">
          <h3 className="font-semibold">Service to Mankind (STM) NGO</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">Board Treasurer • Exec Committee • Service Coordinator • Donations Lead (2019–2023)</p>
          <ul className="list-disc pl-5 space-y-1 text-sm mt-2">
            <li>Directed the official website (stmorg.in) and strengthened outreach.</li>
            <li>Managed finances, donor engagement, and fundraising campaigns.</li>
            <li>Coordinated multi‑team volunteer projects and community events.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 p-5 bg-white/80 hover:shadow-md transition dark:bg-slate-900/60 dark:border-slate-800">
          <h3 className="font-semibold">Graduate Student Association — CECH, Univ. of Cincinnati</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">Secretary • Oct 2023 – Oct 2024</p>
          <ul className="list-disc pl-5 space-y-1 text-sm mt-2">
            <li>Organized academic & social events for 500+ students.</li>
            <li>Facilitated cross‑department collaboration and student outreach.</li>
          </ul>
        </div>
      </div>
      <SectionNav nextId="contact" label="Contact" />
    </section>
  )
}

function ContactSection({ EMAIL, LINKEDIN_URL, GITHUB_URL }) {
  return (
    <section id="contact" className="py-16">
      <SectionTitle icon={<Phone className="w-6 h-6"/>}>Contact</SectionTitle>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <a className="rounded-2xl border border-slate-200 p-5 bg-white/80 hover:shadow-md transition dark:bg-slate-900/60 dark:border-slate-800" href={`mailto:${EMAIL}`}>
          <div className="font-semibold mb-1">Email</div>
          <div className="text-sm text-slate-600 dark:text-slate-300">Quickest way to reach me</div>
          <div className="mt-3"><span className={btnPrimary}><Mail className="w-4 h-4"/> {EMAIL}</span></div>
        </a>
        <a className="rounded-2xl border border-slate-200 p-5 bg-white/80 hover:shadow-md transition dark:bg-slate-900/60 dark:border-slate-800" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
          <div className="font-semibold mb-1">LinkedIn</div>
          <div className="text-sm text-slate-600 dark:text-slate-300">Connect professionally</div>
          <div className="mt-3"><span className={btnGhost}><Linkedin className="w-4 h-4"/> Open LinkedIn</span></div>
        </a>
        <a className="rounded-2xl border border-slate-200 p-5 bg-white/80 hover:shadow-md transition dark:bg-slate-900/60 dark:border-slate-800" href={GITHUB_URL} target="_blank" rel="noreferrer">
          <div className="font-semibold mb-1">GitHub</div>
          <div className="text-sm text-slate-600 dark:text-slate-300">Projects & code</div>
          <div className="mt-3"><span className={btnGhost}><Github className="w-4 h-4"/> Open GitHub</span></div>
        </a>
      </div>
    </section>
  )
}

function SiteFooter({ LINKEDIN_URL, GITHUB_URL, EMAIL }) {
  return (
    <footer className="border-t py-8 mt-8 dark:border-slate-800">
      <div className="mx-auto max-w-6xl px-4 text-sm text-slate-500 dark:text-slate-400 flex flex-col md:flex-row items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} Jwala Sri Yerramsetti • Built with React, Tailwind & Framer Motion</p>
        <div className="flex items-center gap-4">
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="hover:text-blue-700 dark:hover:text-blue-400">LinkedIn</a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="hover:text-blue-700 dark:hover:text-blue-400">GitHub</a>
          <a href={`mailto:${EMAIL}`} className="hover:text-blue-700 dark:hover:text-blue-400">Email</a>
        </div>
      </div>
    </footer>
  )
}

