import { useEffect, useState } from "react";
import "./CanadaPR.css";

/* ---------- DATA ---------- */
const PHONE = "+91 9160449000";
const LOGO = "/images/logoimagefinally1.png";

const NAV = [["home", "Home"], ["pathways", "PR Pathways"], ["eligibility", "Eligibility"], ["process", "PR Process"], ["documents", "Documents"], ["cost", "Cost"], ["faq", "FAQs"]];

const PATHWAYS = [
  ["fa-bolt", "Express Entry – Federal Skilled Worker", "For eligible skilled workers who may qualify based on foreign or Canadian work experience and other selection factors. Eligible candidates can create an Express Entry profile and, if accepted into the pool, receive a CRS ranking.", "#f47b20"],
  ["fa-map-location-dot", "Provincial Nominee Program (PNP)", "Provinces and territories run nomination streams based on their economic and labour-market priorities. Each stream has its own criteria, occupation needs and process. Some are aligned with Express Entry.", "#1b4f9c"],
  ["fa-screwdriver-wrench", "Federal Skilled Trades Program", "For eligible skilled trades professionals who meet the program's work experience, language and qualification or job-offer requirements.", "#2eaa4a"],
  ["fa-building-flag", "Canadian Experience Class", "For eligible applicants with qualifying skilled work experience in Canada who meet the program's other requirements.", "#e63946"],
];

const ELIGIBLE = [
  "Have a recognised educational qualification.",
  "Have relevant paid work experience that may meet a skilled immigration program's requirements.",
  "Can demonstrate English or French proficiency through an accepted language test, where required.",
  "Can obtain an Educational Credential Assessment (ECA), if required for your pathway.",
  "Meet the eligibility criteria of an available federal or provincial immigration stream.",
  "Can provide supporting documents and settlement funds, where applicable.",
  "Meet medical, security and other admissibility requirements.",
];

const FACTORS = [
  ["fa-hourglass-half", "Age", "Can affect points under certain selection systems. There is no single age cut-off for every pathway."],
  ["fa-graduation-cap", "Education", "Your qualification and its Canadian equivalency may be relevant. An ECA from a designated organisation is required in certain situations."],
  ["fa-briefcase", "Work experience", "Type, duration and duties matter. FSWP generally requires at least one year of continuous paid skilled work within the relevant 10-year period."],
  ["fa-language", "Language proficiency", "Accepted tests and minimum CLB or NCLC levels vary by program."],
  ["fa-wallet", "Settlement funds", "Some applicants must show sufficient settlement funds. Exemptions apply in certain circumstances."],
  ["fa-shield-halved", "Admissibility", "Medical, criminality, security and other checks may apply to you and your family members."],
];

const PHASES = [
  ["Assessment Phase", "fa-user-check", [
    ["Profile Assessment", "Review age, education, occupation, work history, language ability and family details."],
    ["Pathway Evaluation", "Identify relevant federal or provincial programs and check their current criteria."],
  ]],
  ["Preparation Phase", "fa-tools", [
    ["Language Test", "Take an approved English or French test if your program requires it."],
    ["Educational Assessment", "Obtain an ECA from a designated organisation when required."],
    ["Profile Creation", "Enter personal, education, language and employment details accurately."],
  ]],
  ["Application Phase", "fa-paper-plane", [
    ["Enter Express Entry", "If eligible, your profile enters the pool and receives a CRS ranking."],
    ["Invitation to Apply", "If selected in an applicable round, you may receive an ITA."],
    ["Submit Application", "Complete the online application, upload documents and pay fees within the deadline."],
  ]],
  ["Decision Phase", "fa-flag-checkered", [
    ["Biometrics & Checks", "Complete biometrics, medicals and other checks as instructed by IRCC."],
    ["Final Decision", "IRCC reviews and decides. If approved, follow instructions to complete PR."],
  ]],
];

const STEPS = [
  ["Initial profile assessment", "Review age, education, occupation, work history, language ability and family details."],
  ["Pathway evaluation", "Identify relevant federal or provincial programs and check their current criteria."],
  ["Language test", "Take an approved English or French test if required by the program."],
  ["Educational Credential Assessment", "Obtain an ECA from a designated organisation when required."],
  ["Prepare the Express Entry profile", "Enter personal, education, language and employment details accurately."],
  ["Enter the Express Entry pool", "If eligible, your profile enters the pool and receives a CRS ranking."],
  ["Invitation to Apply", "If selected in an applicable round, you may receive an ITA."],
  ["Submit the PR application", "Complete the online application, upload documents and pay fees within the deadline."],
  ["Biometrics and checks", "Complete biometrics, medicals and other checks as instructed by IRCC."],
  ["Decision", "IRCC reviews and decides. If approved, follow instructions to complete PR."],
];

const DOCS = [
  ["fa-passport", "Valid passport and travel documents"],
  ["fa-scroll", "Educational certificates and transcripts"],
  ["fa-award", "ECA, where applicable"],
  ["fa-language", "English or French test results"],
  ["fa-file-signature", "Employment reference letters with duties"],
  ["fa-money-check", "Work experience and salary evidence"],
  ["fa-id-card", "Updated CV or resume"],
  ["fa-piggy-bank", "Proof of funds, where applicable"],
  ["fa-baby", "Birth certificate and family records"],
  ["fa-ring", "Marriage certificate, if applicable"],
  ["fa-children", "Dependent children's documents"],
  ["fa-user-shield", "Police certificates, as required"],
  ["fa-stethoscope", "Medical examination, as instructed by IRCC"],
  ["fa-folder-plus", "Additional program-specific forms"],
];

const FEES = [
  ["Principal applicant, incl. Right of PR Fee", "1,590", "Economic immigration category; verify before payment."],
  ["Spouse or partner, incl. Right of PR Fee", "1,590", "If accompanying and included."],
  ["Dependent child", "270 / child", "Verify current amount."],
  ["Biometrics – individual", "85", "Where required."],
  ["Biometrics – family application", "Up to 170", "Family cap may apply."],
];

const FUNDS = [["1 person", "15,263"], ["2 people", "19,001"], ["3 people", "23,360"], ["4 people", "28,362"], ["5 people", "32,168"], ["6 people", "36,280"], ["7 people", "40,392"], ["Each additional member", "+4,112"]];

const OTHER = [
  ["fa-language", "Language test", "Test provider, type and location"],
  ["fa-graduation-cap", "ECA", "Designated organisation and services"],
  ["fa-stethoscope", "Medical exam", "Panel physician, location, family members"],
  ["fa-user-shield", "Police clearance", "Issuing authority and residence history"],
  ["fa-file-lines", "Translation", "Number, language and type of documents"],
  ["fa-handshake", "Professional services", "Provider and agreed scope"],
  ["fa-plane-departure", "Travel & settlement", "Destination, family size and plans"],
];

const WHY = [
  "Profile-based guidance on education, work experience and language",
  "Information on Express Entry and relevant PNP pathways",
  "Guidance on CRS factors and program eligibility",
  "Document organisation and application preparation support",
  "Clear explanation of government fees and likely expenses",
  "Consultation access in Hyderabad, Bangalore and other locations",
];

const HERO_FEATURES = [
  ["fa-award", "17+ years", "Experience"],
  ["fa-users", "Express Entry & PNP", "All pathways"],
];

const CITIES = [
  ["Canada PR consultants in Hyderabad", "Are you a working professional, graduate or skilled applicant in Hyderabad planning to move to Canada? Get guidance on Express Entry, PNPs, CRS factors, language tests, ECA, proof of funds and your documents. Whether you are researching or ready for the next step, a profile discussion helps you understand the requirements before investing in the process."],
  ["Canada PR guidance in Bangalore", "Looking for Canada immigration consultants in Bangalore? We support applicants with guidance on eligibility, Express Entry, PNP options, CRS considerations, language requirements, ECA, proof of funds and documentation. Connect with us to discuss your qualifications, experience and options."],
];

const FAQS = [
  ["Who is eligible for Canada PR from India?", "Eligibility depends on the immigration program. Age, education, skilled work experience, language ability, funds and admissibility may be considered. A profile review can identify which pathways may be relevant."],
  ["What is the minimum CRS score for Canada PR?", "There is no fixed CRS score that guarantees an invitation. Cut-offs vary by invitation round and category."],
  ["Is 67 points mandatory for Canada PR?", "The 67-point selection grid applies to the Federal Skilled Worker Program. It is separate from the CRS ranking system used in Express Entry."],
  ["Can I apply for Canada PR without IELTS?", "You must meet the language requirements of the selected program using an accepted test. IELTS is one option, but other approved tests may be accepted depending on current IRCC rules."],
  ["Is a job offer mandatory for Canada PR?", "A job offer is not required for every Express Entry program. Requirements differ by program; the Federal Skilled Trades Program has specific job-offer or qualification conditions."],
  ["How much does Canada PR cost from India?", "Costs vary with family size and circumstances. They may include IRCC fees, biometrics, language testing, ECA, medicals, police certificates and document expenses. Settlement funds are a separate requirement where applicable."],
  ["Can I include my spouse and children?", "Eligible applicants can include their spouse or common-law partner and dependent children, subject to IRCC definitions and requirements. Family members must be declared as required, even in some cases when they are not accompanying."],
  ["What is an ECA?", "An Educational Credential Assessment evaluates a foreign educational qualification against Canadian standards for immigration purposes. It is required in relevant cases."],
  ["How long does Canada PR processing take?", "Processing time varies by program, application completeness, verification and IRCC workload. Check IRCC's current processing-time information; no provider can guarantee a decision date."],
  ["Can I apply without Canadian work experience?", "Some pathways, including the Federal Skilled Worker Program, may accept eligible foreign skilled work experience. All other program criteria must also be met."],
  ["What is the difference between Express Entry and PNP?", "Express Entry is a federal application management system for selected economic immigration programs. PNP streams are operated by provinces and territories; some are aligned with Express Entry."],
  ["Can I apply if I am over 35?", "Being over 35 does not automatically make someone ineligible. Age may affect points, while education, work experience, language ability and other factors also matter."],
  ["Do I need proof of funds?", "Proof of funds applies to certain programs, including Federal Skilled Worker and Federal Skilled Trades, unless an exemption applies. Canadian Experience Class applicants are generally exempt."],
  ["Does an Express Entry profile guarantee Canada PR?", "No. A profile may enter the pool if eligible, but the applicant must receive an invitation and submit a complete application that meets IRCC requirements."],
];

const OFFICES = [
  ["Hyderabad Office", "62/A, Ground Floor, Sundari Reddy Bhavan, Vengalrao Nagar, Hyderabad - 500038", "https://www.google.com/maps?q=VJC+Overseas+Immigration+Visa+Consultants&output=embed"],
  ["Texas Office - USA", "7200 Preston Rd, Plano, TX 75024, United States", "https://maps.google.com/maps?q=7200%20Preston%20Rd%20Plano%20TX%2075024&z=15&output=embed"],
  ["Bangalore Office", "Raheja Arcade, 5th Block, Koramangala, Bengaluru - 560095", "https://maps.google.com/maps?q=Raheja%20Arcade%205th%20Block%20Koramangala%20Bengaluru&z=15&output=embed"],
];

const SCHEMA = [
  { "@context": "https://schema.org", "@type": "LocalBusiness", name: "VJC Overseas", url: "https://www.vjcoverseas.com/", telephone: PHONE, areaServed: [{ "@type": "City", name: "Hyderabad" }, { "@type": "City", name: "Bengaluru" }], description: "VJC Overseas provides Canada PR consultation and application guidance for individuals and families in Hyderabad, Bengaluru and other parts of India." },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
];

/* ---------- HOOKS ---------- */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useScrollState() {
  const [active, setActive] = useState("home");
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      let cur = "home";
      NAV.forEach(([id]) => { const s = document.getElementById(id); if (s && window.scrollY >= s.offsetTop - 120) cur = id; });
      setActive(cur);
      setShowTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return { active, showTop };
}

/* ---------- COMPONENTS ---------- */
function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  return (
    <nav className="navbar">
      <a href="/"><img src={LOGO} alt="VJC Overseas Immigration & Visa Consultants" className="logo-img" /></a>
      <button className="menu-toggle" aria-label="Menu" onClick={() => setOpen(!open)}><i className={`fas fa-${open ? "times" : "bars"}`} /></button>
      <div className={`nav-wrapper ${open ? "active" : ""}`}>
        <div className="nav-links">
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setOpen(false)}>{label}</a>)}
        </div>
        <a href="tel:+919160449000" className="call-btn"><i className="fas fa-phone-alt" /> {PHONE}</a>
      </div>
    </nav>
  );
}

function LeadForm({ onSuccess }) {
  const [f, setF] = useState({ name: "", phone: "", email: "", age: "", qual: "", exp: "", desig: "", resume: null });
  const [error, setError] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim() || !f.phone.trim() || !f.email.trim() || !f.qual || !f.exp) return setError("Please fill in all required fields.");
    if (!/^\S+@\S+\.\S{2,}$/.test(f.email)) return setError("Enter a valid email address.");
    if (!/^\d{10,13}$/.test(f.phone.replace(/\D/g, ""))) return setError("Enter a valid phone number.");
    if (!f.resume) return setError("Please upload your resume.");
    // TODO: send `f` (+ f.resume file) to your backend / CRM / Google Sheet here
    setError(""); setF({ name: "", phone: "", email: "", age: "", qual: "", exp: "", desig: "", resume: null }); e.target.reset(); onSuccess();
  };

  return (
    <form className="vjc-hero__card rv" id="formfill" onSubmit={submit} noValidate>
      <div className="vjc-hero__card-head">
        <h2 className="vjc-hero__card-title">Canada PR profile assessment</h2>
        <p className="vjc-hero__card-subtitle">Our team will call you within 24 hours</p>
      </div>
      <div className="vjc-hero__card-body">
        <div className="vjc-hero__field vjc-hero__field--full"><i className="fas fa-user vjc-hero__field-icon"></i>
          <input name="name" placeholder="Full name" value={f.name} onChange={set("name")} required /></div>

        <div className="vjc-hero__field"><i className="fas fa-phone-alt vjc-hero__field-icon"></i>
          <input name="phone" type="tel" placeholder="Phone" value={f.phone} onChange={set("phone")} required /></div>
        <div className="vjc-hero__field"><i className="fas fa-envelope vjc-hero__field-icon"></i>
          <input name="email" type="email" placeholder="Email" value={f.email} onChange={set("email")} /></div>

        <div className="vjc-hero__field"><i className="fas fa-hourglass-half vjc-hero__field-icon"></i>
          <input name="age" type="number" min="18" max="60" placeholder="Age" value={f.age} onChange={set("age")} inputMode="numeric" style={{ MozAppearance: 'textfield', WebkitAppearance: 'none' }} /></div>
        <div className="vjc-hero__field"><i className="fas fa-user-tie vjc-hero__field-icon"></i>
          <input name="designation" placeholder="Designation" value={f.desig} onChange={set("desig")} /></div>

        <div className="vjc-hero__field"><i className="fas fa-graduation-cap vjc-hero__field-icon"></i>
          <select name="qualification" value={f.qual} onChange={set("qual")}>
            <option value="" disabled>Qualification</option>
            <option>12th / Diploma</option><option>Bachelor's</option>
            <option>Master's</option><option>PhD</option>
          </select></div>
        <div className="vjc-hero__field"><i className="fas fa-briefcase vjc-hero__field-icon"></i>
          <select name="experience" value={f.exp} onChange={set("exp")}>
            <option value="" disabled>Experience</option>
            <option>0–1 years</option><option>1–3 years</option><option>3–5 years</option><option>5+ years</option>
          </select></div>

        <label className="vjc-hero__upload vjc-hero__field--full">
          <i className="fas fa-cloud-upload-alt vjc-hero__upload-icon"></i>
          <span className="vjc-hero__upload-text"><strong className="vjc-hero__upload-strong">Upload resume</strong><small className="vjc-hero__upload-small">{f.resume ? f.resume.name : "PDF or DOC, required"}</small></span>
          <input type="file" name="resume" accept=".pdf,.doc,.docx" hidden onChange={(e) => setF({ ...f, resume: e.target.files[0] || null })} />
        </label>

        <button type="submit" className="vjc-hero__btn vjc-hero__btn--primary vjc-hero__btn--block vjc-hero__field--full">Check My Eligibility <i className="fas fa-arrow-right"></i></button>
        <p className="vjc-hero__note vjc-hero__field--full"><i className="fas fa-lock vjc-hero__note-icon"></i> 100% confidential · No spam</p>
      </div>
    </form>
  );
}

function Hero({ onSuccess }) {
  return (
    <section className="vjc-hero" id="home">
      <div className="vjc-hero__bg" aria-hidden="true">
        <div className="vjc-hero__block vjc-hero__block--navy"></div>
        <div className="vjc-hero__block vjc-hero__block--red"></div>
        <div className="vjc-hero__block vjc-hero__block--corner"></div>
        <img className="vjc-hero__skyline" src="/images/hero/toronto-skyline.webp" alt="" onError={(e) => { e.currentTarget.style.display = "none"; }} />
      </div>
      <div className="vjc-hero__inner">
        <div className="vjc-hero__content rv">
          <span className="vjc-hero__badge"><i className="fab fa-canadian-maple-leaf" style={{ color: "#e8232f" }}></i> Canada Permanent Residency</span>
          <h1 className="vjc-hero__title">
            <span className="vjc-hero__title-line">Canada PR Consultants</span>
            <span className="vjc-hero__title-sub">in <span className="vjc-hero__title--highlight">Hyderabad &amp; Bangalore</span></span>
          </h1>
          <p className="vjc-hero__subtitle">Understand which pathway suits your education, work experience and language ability before you invest.</p>
          <div className="vjc-hero__cta">
            <a href="#formfill" className="vjc-hero__btn vjc-hero__btn--primary"><i className="fas fa-calendar-check"></i> Get Profile Assessment</a>
            <a href="tel:+919160449000" className="vjc-hero__btn vjc-hero__btn--outline"><i className="fas fa-phone"></i> Talk to Consultant</a>
          </div>
          <div className="vjc-hero__stats">
            {HERO_FEATURES.map(([icon, strong, small], i) => (
              <div className={`vjc-hero__stat ${i > 0 ? "vjc-hero__stat--divider" : ""}`} key={strong}>
                <i className={`fas ${icon} vjc-hero__stat-icon`}></i>
                <div className="vjc-hero__stat-text"><strong className="vjc-hero__stat-strong">{strong}</strong><small className="vjc-hero__stat-small">{small}</small></div>
              </div>
            ))}
          </div>
        </div>
        <img className="vjc-hero__girl-img" src="/images/hero/hero-girl.png" alt="Woman holding Canadian passport, books and backpack" />
        <LeadForm onSuccess={onSuccess} />
      </div>
    </section>
  );
}

function Pathways() {
  return (
    <>
      <div className="wrap paths" id="pathways">
        {PATHWAYS.map(([i, h, p, c]) => (
          <div className="path rv" key={h} style={{ "--c": c }}>
            <i className={`fas ${i}`} /><h3>{h}</h3><p>{p}</p>
          </div>
        ))}
      </div>
      <p className="wrap fine rv">Not every pathway is suitable for every applicant. Program availability, eligibility criteria and selection priorities can change. Review the current official IRCC requirements before applying.</p>
    </>
  );
}

function Eligibility() {
  return (
    <section id="eligibility"><div className="wrap">
      <div className="head rv"><span className="tag">Eligibility</span><h2>Who can apply for Canada PR from India?</h2><p>Canada has several PR pathways for skilled workers and other eligible applicants. People applying from India may be considered based on the requirements of the specific program.</p></div>
      <div className="elig">
        <div className="checkcard rv">
          <h3>You may be suitable for an assessment if you:</h3>
          <ul className="ticks">
            {ELIGIBLE.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <div className="factors">
          {FACTORS.map(([i, h, p]) => <div className="fc rv" key={h}><i className={`fas ${i}`} /><h3>{h}</h3><p>{p}</p></div>)}
        </div>
      </div>
    </div></section>
  );
}

function CrsCompare() {
  return (
    <section style={{ background: "var(--bg)" }}><div className="wrap">
      <div className="head rv"><span className="tag">Points explained</span><h2>CRS score vs. the 67-point grid</h2><p>Two different systems that are often confused.</p></div>
      <div className="vsgrid">
        <div className="vc rv"><div className="num">67<small>/100</small></div><h3>FSW selection grid</h3><p>Assesses whether you meet the Federal Skilled Worker minimum threshold, considering age, education, work experience, language ability, arranged employment and adaptability. The pass mark is 67 out of 100.</p></div>
        <div className="vsb">VS</div>
        <div className="vc dark rv"><div className="num">CRS</div><h3>Comprehensive Ranking System</h3><p>Ranks eligible Express Entry candidates in the pool using age, education, language ability, work experience and other criteria. A higher score may improve ranking, but an invitation depends on the relevant draw.</p></div>
      </div>
      <p className="fine rv">VJC Overseas can help you understand the factors in your profile and possible next steps. No CRS score or invitation can be guaranteed.</p>
    </div></section>
  );
}

function Process() {
  const [view, setView] = useState("tree");
  return (
    <section className="process" id="process"><div className="wrap">
      <div className="head rv"><span className="tag">Process</span><h2>Canada PR application process from India</h2><p>The typical journey through Express Entry, step by step.</p></div>
      <div style={{ textAlign: "center", marginBottom: 30 }}>
        <button className="btn" onClick={() => setView(view === "tree" ? "timeline" : "tree")}><i className={`fas fa-${view === "tree" ? "list" : "sitemap"}`} /> {view === "tree" ? "View as Timeline" : "View as Tree"}</button>
      </div>
      {view === "tree" ? (
        <div className="process-tree-modern">
          <div className="tree-center"><div className="tree-main-card"><div className="tree-main-icon"><i className="fas fa-flag-checkered" /></div><h3>Canada PR Application</h3><p>Complete Immigration Journey</p></div></div>
          <div className="tree-phases">
            {PHASES.map(([name, icon, steps], pi) => (
              <div className="phase-column" key={name}>
                <div className={`phase-card phase-${pi + 1}`}>
                  <div className="phase-header"><div className="phase-number">{pi + 1}</div><h4>{name}</h4></div>
                  <div className="phase-steps">
                    {steps.map(([h, p], si) => (
                      <div className="step-card" key={h}><div className="step-icon"><i className={`fas ${["fa-user-check","fa-route","fa-language","fa-certificate","fa-file-alt","fa-layer-group","fa-envelope-open-text","fa-paper-plane","fa-fingerprint","fa-check-circle"][pi === 0 ? si : pi === 1 ? si + 2 : pi === 2 ? si + 5 : si + 8] || "fa-circle"}`} /></div><div className="step-content"><h5>{h}</h5><p>{p}</p></div></div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="tl"><div className="wrap" style={{ maxWidth: 900, margin: "auto" }}>
          {STEPS.map(([h, p], i) => <div className="step" key={h}><b>{i + 1}</b><h3 style={{ color: "#fff", fontSize: ".95rem" }}>{h}</h3><p>{p}</p></div>)}
        </div></div>
      )}
      <p className="fine light rv">An Express Entry profile is not a permanent residence application and does not guarantee an invitation. A complete PR application can generally be submitted through this route only after receiving an ITA.</p>
    </div></section>
  );
}

function Documents() {
  return (
    <section id="documents"><div className="wrap docs">
      <div className="rv"><span className="tag">Documents</span><h2>Canada PR documents checklist</h2><p className="muted">The final checklist depends on the immigration program and your circumstances. All information must be accurate, complete and consistent.</p><a href="#formfill" className="btn">Get My Personal Checklist</a></div>
      <ul className="doclist rv">
        {DOCS.map(([i, t]) => <li key={t}><i className={`fas ${i}`} />{t}</li>)}
      </ul>
    </div></section>
  );
}

function Cost() {
  const [tab, setTab] = useState("p1");
  return (
    <section id="cost" style={{ background: "var(--bg)" }}><div className="wrap">
      <div className="head rv"><span className="tag">Cost</span><h2>Canada PR cost from India</h2><p>Total cost depends on pathway, family size, tests, ECA, medicals, police certificates, translations and any professional service. Keep government fees separate from third-party expenses and settlement funds.</p></div>
      <div className="tabs">
        <button className={tab === "p1" ? "on" : ""} onClick={() => setTab("p1")}>Government fees</button>
        <button className={tab === "p2" ? "on" : ""} onClick={() => setTab("p2")}>Other expenses</button>
        <button className={tab === "p3" ? "on" : ""} onClick={() => setTab("p3")}>Proof of funds</button>
      </div>
      <div className="panel" hidden={tab !== "p1"}>
        <div className="tbl"><table><thead><tr><th>Fee category</th><th>CAD</th><th>Notes</th></tr></thead><tbody>
          {FEES.map(([a, b, n]) => <tr key={a}><td>{a}</td><td>{b}</td><td>{n}</td></tr>)}
        </tbody></table></div>
        <div className="examples">
          <div className="pc"><b>CAD 1,675</b><small>Single applicant: fee + biometrics</small></div>
          <div className="pc"><b>CAD 3,350</b><small>Couple: two fees + family biometrics cap</small></div>
        </div>
        <p className="fine">Illustrative only. Excludes all third-party costs and is not a quote.</p>
      </div>
      <div className="panel" hidden={tab !== "p2"}>
        <div className="price">
          {OTHER.map(([i, h, p]) => <div className="pc" key={h}><i className={`fas ${i}`} /><b>{h}</b><small>{p}</small></div>)}
        </div>
      </div>
      <div className="panel" hidden={tab !== "p3"}>
        <p className="fine" style={{ margin: "0 auto 20px", maxWidth: 760 }}>Proof of funds is not a fee paid to the Canadian government or VJC Overseas. It is money you must show to support yourself and your family after arriving. It generally applies to Federal Skilled Worker and Federal Skilled Trades applicants unless exempt; Canadian Experience Class applicants are generally exempt.</p>
        <div className="price">
          {FUNDS.map(([size, amt]) => <div className="pc" key={size}><b>{amt}</b><small>{size}</small></div>)}
        </div>
        <p className="fine">IRCC minimums in CAD, table updated July 7, 2025. Figures can change; check the live IRCC table. Family size may include certain non-accompanying members.</p>
      </div>
    </div></section>
  );
}

function WhyLocal() {
  return (
    <section><div className="wrap why">
      <div className="rv">
        <span className="tag">Why VJC Overseas</span>
        <h2>Why consider VJC Overseas?</h2>
        <p className="muted">Choosing an immigration service provider is an important decision. Understand the service scope, responsibilities, costs and official requirements before proceeding.</p>
        <ul>
          {WHY.map((t) => <li key={t}><i className="fas fa-circle-check" />{t}</li>)}
        </ul>
        <a href="#formfill" className="btn">Talk to a Canada PR Consultant</a>
      </div>
      <div className="cities rv">
        {CITIES.map(([h, p], i) => (
          <div className="city" key={h}><h3><i className="fas fa-location-dot" /> {h}</h3><p>{p}</p></div>
        ))}
      </div>
    </div></section>
  );
}

function Faq() {
  const [open, setOpen] = useState(null);
  const [showAll, setShowAll] = useState(false);
  return (
    <section className="bg" id="faq" style={{ background: "var(--bg)" }}><div className="wrap">
      <div className="head rv"><span className="tag">FAQs</span><h2>Got questions?</h2></div>
      <div className="faq">
        {FAQS.map(([q, a], i) => (
          <div className={`fi ${open === i ? "open" : ""} ${i > 5 && !showAll ? "hide" : ""}`} key={q}>
            <button className="fq" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>{q}<i className="fas fa-plus" /></button>
            <div className="faq-answer"><p>{a}</p></div>
          </div>
        ))}
        <button className="btn more" onClick={() => setShowAll(!showAll)}>{showAll ? "Show fewer" : `View all ${FAQS.length} questions`}</button>
      </div>
    </div></section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-row">
        <div>
          <div className="footer-logo-text">VJC <span>OVERSEAS</span></div>
          <p>Trusted Canada &amp; Australia PR and Visa Consultants helping students, professionals and families achieve their migration dreams with transparency and expert guidance.</p>
          <div className="social-icons">
            {[["facebook-f", "Facebook", "https://www.facebook.com/VJCOVERSEAS/"], ["instagram", "Instagram", "https://www.instagram.com/vjcoverseas_/"], ["linkedin-in", "LinkedIn", "https://www.linkedin.com/company/vjc-overseas/"], ["youtube", "YouTube", "https://www.youtube.com/@Vjcoverseas"]].map(([i, l, u]) => <a href={u} target="_blank" rel="noopener noreferrer" aria-label={l} key={l}><i className={`fab fa-${i}`} /></a>)}
          </div>
        </div>
        {OFFICES.map(([h, addr, map]) => (
          <div className="location-card" key={h}>
            <h4><i className="fas fa-map-marker-alt" />{h}</h4><p>{addr}</p>
            <div className="location-map"><iframe src={map} loading="lazy" title={`${h} map`} /></div>
          </div>
        ))}
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} VJC Overseas Immigration &amp; Visa Consultants. All Rights Reserved.</div>
    </footer>
  );
}

/* ---------- PAGE ---------- */
export default function CanadaPR() {
  const { active, showTop } = useScrollState();
  const [popup, setPopup] = useState(false);
  useReveal();

  useEffect(() => {
    document.title = "Canada PR Consultants in Hyderabad & Bangalore | VJC Overseas";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', "Planning to apply for Canada PR from India? Explore Express Entry, PNP, CRS score, eligibility, application process and costs with guidance from VJC Overseas in Hyderabad and Bangalore.");
    }
  }, []);

  return (
    <>
      {SCHEMA.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <Navbar active={active} />
      <Hero onSuccess={() => setPopup(true)} />
      <Pathways />
      <Eligibility />
      <CrsCompare />
      <Process />
      <Documents />
      <Cost />
      <WhyLocal />
      <Faq />
      <section><div className="wrap"><div className="cta rv" style={{ position: "relative", overflow: "hidden" }}>
        <div style={{ position: "relative", zIndex: 1 }}><h2>Ready to move to Canada?</h2><p>Get your profile assessment today.</p></div>
        <div style={{ position: "relative", zIndex: 1 }}><a href="#formfill" className="btn cta-btn">Check My Eligibility</a></div>
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "50%", overflow: "hidden", borderRadius: "0 20px 20px 0" }}><img src="/images/canada-team.jpg" alt="Canada Team" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.25 }} /></div>
      </div></div></section>
      <Footer />

      <a href="https://wa.me/919160449000?text=Hi%20VJC%20Overseas%2C%20I%27d%20like%20a%20Canada%20PR%20assessment" className="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><i className="fab fa-whatsapp" /></a>
      <a href="#home" className={`scroll-top ${showTop ? "show" : ""}`} aria-label="Back to top"><i className="fas fa-arrow-up" /></a>
      <div className={`popup ${popup ? "show" : ""}`}>
        <div><i className="fas fa-circle-check" /><h3>Thank you!</h3><p>Our Canada PR team will call you within 24 hours.</p><br /><button className="btn" onClick={() => setPopup(false)}>OK</button></div>
      </div>
    </>
  );
}
