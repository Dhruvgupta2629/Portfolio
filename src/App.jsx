import React, { useEffect, useRef, useState } from "react";

const skills = {
  Languages: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript"],
  Web: ["HTML", "CSS", "React.js", "Redux", "Tailwind CSS", "Node.js", "Express.js", "EJS"],
  "Data & APIs": ["MongoDB", "MySQL", "REST APIs", "Socket.IO", "JWT Auth"],
  "AI / ML": ["TensorFlow", "Keras", "scikit-learn", "Pandas", "NumPy", "PCA", "Flask"],
  "Core CS": ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  Tools: ["Git", "GitHub", "VS Code", "Power BI"],
};

const projects = [
  {
    title: "Real-Time Chat Application",
    date: "Personal",
    image: "project-media-css",
    label: "CHAT / LIVE",
    description: "A full-stack chat platform with instant messaging and live presence.",
    stack: ["MERN", "Socket.IO", "JWT", "MongoDB"],
    details: ["Built bidirectional messaging and live status updates.", "Implemented JWT security and persistent message storage."],
  },
  {
    title: "Real-Time Chess Game",
    date: "Personal",
    image: "chess",
    label: "♞ / LIVE GAME",
    description: "A multiplayer chess platform with synchronized moves and rule validation.",
    stack: ["Node.js", "Express", "Socket.IO", "EJS"],
    details: ["Designed real-time move synchronization and game-state management.", "Built a custom server-side rule-validation engine."],
  },
  {
    title: "E-Commerce Platform",
    date: "Personal",
    image: "shop",
    label: "CART / ORDERS",
    description: "A MERN storefront with cart, orders and an administration dashboard.",
    stack: ["MERN", "EJS", "REST APIs"],
    details: ["Built product browsing, cart management and order placement.", "Created session-authenticated admin management APIs."],
  },
  {
    title: "AI Cataract Classification",
    date: "Capstone",
    image: "medical",
    label: "AI / MEDICAL",
    description: "Deep-learning cataract severity classification with a Flask interface.",
    stack: ["Python", "TensorFlow", "Flask", "PCA"],
    details: ["Fused InceptionV3 and Xception features for four-class classification.", "Benchmarked MLP, ANN and CNN with a config-driven pipeline."],
    featured: true,
  },
];

const terminalHelp = [
  ["about", "who I am"],
  ["skills", "languages, frameworks and tools"],
  ["projects", "what I have built"],
  ["experience", "internships and roles"],
  ["education", "degree and academics"],
  ["contact", "email and profiles"],
  ["resume", "open the PDF resume"],
  ["clear", "clear the terminal"],
];

function SectionTitle({ children }) {
  return <h2><span className="path">~/{children}</span></h2>;
}

function Header({ theme, onToggleTheme }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="bar">
        <a className="brand" href="#top">dhruv@portfolio</a>
        <div className="bar-right">
          <nav aria-label="Sections">
            {["about", "experience", "projects", "skills", "education", "contact"].map((item) => (
              <a href={`#${item}`} key={item}>{item}</a>
            ))}
          </nav>
          <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>
            <span>{theme === "light" ? "☾" : "☀"}</span><b>{theme === "light" ? "Dark" : "Light"}</b>
          </button>
        </div>
      </header>
    </>
  );
}

function Terminal({ theme, setTheme }) {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState([]);
  const terminalRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleSlash = (event) => {
      if (event.key === "/" && document.activeElement !== inputRef.current) {
        event.preventDefault();
        terminalRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleSlash);
    return () => document.removeEventListener("keydown", handleSlash);
  }, []);

  function runCommand(raw) {
    const command = raw.trim();
    if (!command) return;
    const [base, ...rest] = command.toLowerCase().split(" ");
    if (base === "clear") {
      setEntries([]);
      setInput("");
      return;
    }

    let response = "";
    let responseType = "text";
    if (["about", "skills", "projects", "experience", "education", "contact"].includes(base)) {
      document.getElementById(base)?.scrollIntoView({ behavior: "smooth" });
    } else if (base === "resume") {
      response = "Opening resume...";
      responseType = "resume";
    } else if (base === "theme" && rest.length) {
      const nextTheme = ["mint", "light"].includes(rest[0]) ? "light" : "dark";
      setTheme(nextTheme);
      response = `theme set to ${nextTheme}`;
    } else if (base === "leetcode") {
      response = "Open LeetCode profile";
      responseType = "leetcode";
    } else if (base === "help") {
      response = "Try: about, experience, projects, skills, education, contact, resume, leetcode, theme light, clear";
    } else if (base === "ask") {
      response = rest.join(" ").includes("built")
        ? "Dhruv built real-time chat, multiplayer chess, e-commerce, and AI cataract classification projects."
        : "Dhruv is a MERN and AI/ML developer with 100+ LeetCode problems.";
    } else {
      response = `command not found: ${command}. Type help.`;
    }
    setEntries((previous) => [...previous, { command, response, responseType }]);
    setInput("");
  }

  return (
    <div className="term" id="terminal" ref={terminalRef}>
      <div className="term-title">dhruv@portfolio: ~</div>
      <div className="term-body" aria-live="polite">
        <div className="line out">Last login: {new Date().toString().slice(0, 24)}</div>
        <div className="line cmd"><span className="prompt">$</span> whoami</div>
        <div className="line out"><strong>Dhruv Gupta</strong><br />Software Developer focused on MERN and AI/ML. I build full-stack products and solve DSA problems.</div>
        <div className="line cmd"><span className="prompt">$</span> help</div>
        <div className="line out row-list">
          {terminalHelp.map(([command, description]) => (
            <div key={command}><span className="k">{command}</span><span>{description}</span></div>
          ))}
        </div>
        {entries.map(({ command, response, responseType }, index) => (
          <div key={`${command}-${index}`}>
            <div className="line cmd"><span className="prompt">$</span> {command}</div>
            {response && (
              <div className="line out">
                {responseType === "resume"
                  ? <a href="/Dhruv_Gupta_Resume.pdf" target="_blank" rel="noreferrer">{response}</a>
                  : responseType === "leetcode"
                    ? <a href="https://leetcode.com/u/Dhruvgupta2629/" target="_blank" rel="noreferrer">{response}</a>
                    : response}
              </div>
            )}
          </div>
        ))}
        <form className="input-line" onSubmit={(event) => { event.preventDefault(); runCommand(input); }}>
          <span className="prompt">$</span>
          <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} aria-label="Terminal command" autoComplete="off" placeholder="type a command" />
        </form>
      </div>
      <div className="chips">
        {["projects", "skills", "experience", "ask what have you built?"].map((command) => (
          <button type="button" key={command} onClick={() => runCommand(command)}>{command === "ask what have you built?" ? "ask about my work" : command}</button>
        ))}
      </div>
    </div>
  );
}

function Hero({ theme, setTheme }) {
  return (
    <section className="hero" id="top">
      <p className="hero-kicker"><span className="status-dot" />AVAILABLE FOR INTERNSHIPS & COLLABORATIONS</p>
      <h1>Dhruv Gupta<span className="hero-period">.</span></h1>
      <p className="hero-role">Software Developer | MERN & AI/ML</p>
      <p className="lede">I build scalable full-stack applications and intelligent systems that turn complex ideas into practical, reliable experiences.</p>
      <div className="hero-actions">
        <a className="hero-cta primary" href="#projects">Explore projects <span>↘</span></a>
        <a className="hero-cta secondary" href="mailto:dhruvgupta6871@gmail.com">Get in touch ↗</a>
      </div>
      <div className="hero-meta"><span>Ghaziabad, Uttar Pradesh, India</span><span>React · Node.js · Python · AI/ML</span></div>
      <div className="hero-tech" aria-label="Core technologies">
        <a href="#skills"><span className="tech-mark react-mark">⚛</span> React</a>
        <a href="#skills"><span className="tech-mark python-mark">Py</span> Python</a>
        <a href="#skills"><span className="tech-mark js-mark">JS</span> JavaScript</a>
        <a href="#skills"><span className="tech-mark ai-mark">✳</span> AI / ML</a>
        <a href="#skills"><span className="tech-mark cyber-mark">⌘</span> MERN</a>
      </div>
      <div className="hero-proof" aria-label="Profile highlights">
        <div><strong>04</strong><span>Projects</span></div>
        <div><strong>100+</strong><span>LeetCode problems</span></div>
        <div><strong>01</strong><span>Internship</span></div>
      </div>
      <Terminal theme={theme} setTheme={setTheme} />
      <p className="hint">Tip: press <kbd>/</kbd> to jump to the terminal. Try <code>theme mint</code> or <code>clear</code>.</p>
    </section>
  );
}

function About() {
  return (
    <section className="sec about-section" id="about">
      <SectionTitle>about</SectionTitle>
      <div className="about-layout">
        <div className="about-intro">
          <p className="about-eyebrow">A LITTLE ABOUT ME</p>
          <h3>Building useful products with <span>code and AI.</span></h3>
          <p>Final-year Computer Science student focused on MERN-stack development, AI/ML and dependable software engineering.</p>
        </div>
        <div className="about-details">
          <p>I enjoy turning ideas into working products—from responsive web interfaces and real-time systems to deep-learning pipelines.</p>
          <p>I have hands-on experience in REST APIs, JWT authentication, Socket.IO, transfer learning and data pipeline debugging. I value clean code, strong fundamentals and thoughtful problem-solving.</p>
          <div className="about-tags">{["Full-stack development", "AI / ML", "DSA", "Team leadership"].map((item) => <span key={item}>{item}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const [expanded, setExpanded] = useState(true);
  return (
    <section className="sec" id="experience">
      <SectionTitle>experience</SectionTitle>
      <button className="textbtn expand-all" type="button" onClick={() => setExpanded((value) => !value)}>{expanded ? "Collapse all" : "Expand all"}</button>
      <ul className="log">
        <li>
          <button className="log-head" type="button" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)}>
            <span className="caret">{expanded ? "▾" : "▸"}</span><h3>Frontend Development Intern</h3><span className="org">CodeAlpha</span><time>2025 · 1 Month</time>
          </button>
          {expanded && <div className="log-body"><p>Remote</p><ul><li>Contributed to frontend development using HTML, CSS and JavaScript/React.</li><li>Collaborated within a team environment to deliver responsive user interfaces.</li></ul></div>}
        </li>
      </ul>
    </section>
  );
}

function Projects() {
  return (
    <section className="sec" id="projects">
      <SectionTitle>projects</SectionTitle>
      <p className="muted" id="project-status" aria-live="polite">A selection of things I've built. Explore the source code or live demos.</p>
      <div className="project-grid">
        {projects.map((project) => (
          <article className={`project-card${project.featured ? " featured" : ""}`} key={project.title}>
            <div className={`project-image project-media-css ${project.image}`}><span>{project.label}</span></div>
            <div className="project-content">
              <div className="log-head project-title-row"><h3>{project.title}</h3><time>{project.date}</time></div>
              <p className="muted">{project.description}</p>
              <div className="stack">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
              <ul>{project.details.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  const [selected, setSelected] = useState([]);
  function toggleSkill(skill) {
    setSelected((previous) => previous.includes(skill) ? previous.filter((item) => item !== skill) : [...previous, skill]);
  }
  return (
    <section className="sec" id="skills">
      <SectionTitle>skills</SectionTitle>
      <p className="filter" aria-live="polite">{selected.length ? `Selected: ${selected.join(", ")}` : ""}</p>
      <dl className="skills">
        {Object.entries(skills).map(([group, list]) => (
          <div key={group}><dt>{group}</dt><dd>{list.map((skill) => (
            <button className={`chip${selected.includes(skill) ? " on" : ""}`} type="button" key={skill} onClick={() => toggleSkill(skill)} aria-pressed={selected.includes(skill)}>{skill}</button>
          ))}</dd></div>
        ))}
      </dl>
    </section>
  );
}

function Education() {
  return (
    <section className="sec" id="education">
      <SectionTitle>education</SectionTitle>
      <div className="two">
        <div><h3 className="sub">Education</h3><p><strong>B.Tech in Computer Science & Engineering</strong></p><p className="muted">Raj Kumar Goel Institute of Technology</p><p>Ghaziabad, Uttar Pradesh · Expected 2027</p><p className="muted">CGPA: 7.01 / 10</p></div>
        <div><h3 className="sub">Leadership & Coursework</h3><ul className="plain"><li>Team Leader, Robomania (2024)</li><li>DSA, Algorithms, DBMS, Operating Systems</li><li>OOP, Computer Networks</li></ul></div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState("");
  function submitContact(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`);
    setStatus("Opening your email client...");
    window.location.href = `mailto:dhruvgupta6871@gmail.com?subject=${subject}&body=${body}`;
  }
  return (
    <section className="sec" id="contact">
      <SectionTitle>contact</SectionTitle>
      <div className="two">
        <div><h3 className="sub">Let's build something</h3><p className="muted">Open to internships, collaborations and full-stack or AI/ML opportunities.</p>
          <ul className="plain"><li><a href="mailto:dhruvgupta6871@gmail.com">dhruvgupta6871@gmail.com</a></li><li><a href="tel:+919319366316">+91 9319366316</a></li><li><a href="https://leetcode.com/u/Dhruvgupta2629/" target="_blank" rel="noreferrer">LeetCode: Dhruvgupta2629</a></li></ul>
        </div>
        <form className="form" onSubmit={submitContact}>
          <label>Name<input name="name" required /></label>
          <label>Email<input name="email" type="email" required /></label>
          <label>Message<textarea name="message" rows="5" required /></label>
          <button type="submit">Send message</button>
          <p className="status ok" aria-live="polite">{status}</p>
        </form>
      </div>
    </section>
  );
}

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentTheme, setCurrentTheme] = useState(() => localStorage.getItem("dhruv-theme") || "dark");

  useEffect(() => {
    document.documentElement.dataset.theme = currentTheme;
    localStorage.setItem("dhruv-theme", currentTheme);
  }, [currentTheme]);

  useEffect(() => {
    const updateScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? window.scrollY / scrollable : 0);
      const sections = [...document.querySelectorAll("main section[id]")];
      let active = "";
      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 140) active = section.id;
      });
      document.querySelectorAll(".bar nav a").forEach((link) => {
        link.classList.toggle("on", link.getAttribute("href") === `#${active}`);
      });
    };
    window.addEventListener("scroll", updateScroll);
    updateScroll();
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  function toggleTheme() {
    setCurrentTheme((previous) => previous === "light" ? "dark" : "light");
  }

  return (
    <>
      <div className="progress" aria-hidden="true" style={{ transform: `scaleX(${scrollProgress})` }} />
      <Header theme={currentTheme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero theme={currentTheme} setTheme={setCurrentTheme} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer>
        <p>© {new Date().getFullYear()} Dhruv Gupta</p>
        <div><a href="mailto:dhruvgupta6871@gmail.com">Email</a><a href="https://leetcode.com/u/Dhruvgupta2629/" target="_blank" rel="noreferrer">LeetCode</a></div>
      </footer>
    </>
  );
}

export default App;
