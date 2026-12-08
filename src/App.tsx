
import { useEffect, useState } from "react";
import "./App.css";

const chapters = [
  ["intro", "Overview"],
  ["why", "Domain"],
  ["research", "Research"],
  ["evidence", "Validation"],
  ["system", "The system"],
  ["opportunity", "Opportunity"],
  ["direction", "Design direction"],
  ["commons", "Individual project"],
  ["reflection", "Reflection"],
];

const metrics = [
  { value: "2.52", unit: "/5", label: "Perceived curriculum relevance to industry" },
  { value: "2.48", unit: "/5", label: "Projects reflecting professional challenges" },
  { value: "2.17", unit: "/5", label: "Curriculum keeping pace with AI and emerging technology" },
  { value: "57%", unit: "", label: "Rarely or never interact with professionals" },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  );
}

function App() {
  const [active, setActive] = useState("intro");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.4] }
    );

    chapters.forEach(([id]) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#intro" onClick={() => setActive("intro")}>
          <span className="brand-mark">T</span>
          <span>TECHNO-CENTRIC SOLUTIONS</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "CLOSE" : "MENU"}{" "}
          <span>{menuOpen ? "−" : "+"}</span>
        </button>

        <nav
          className={menuOpen ? "nav-links open" : "nav-links"}
          aria-label="Presentation chapters"
        >
          {chapters.map(([id, label]) => (
            <button
              key={id}
              className={active === id ? "nav-link active" : "nav-link"}
              onClick={() => goTo(id)}
            >
              {label}
            </button>
          ))}
        </nav>

        <span className="topbar-index">RESEARCH / 2026</span>
      </header>

      <main>
        {/* 01 — OPENING SLIDE */}

        <section id="intro" className="hero dark-section">
          <div className="hero-meta">
            <span>INDIAN DESIGN EDUCATION</span>
            <span>GROUP DOMAIN EXPLORATION · 2026</span>
          </div>

          <div className="hero-content">
            <p className="eyebrow">TECHNO-CENTRIC SOLUTIONS</p>

            <h1>
              Rethinking the relationship between <em>design education</em> and an
              AI-shaped world.
            </h1>

            <p className="hero-deck">
              A systems-led investigation into how design learning can stay connected to
              changing technologies, professional practice and the people shaping both.
            </p>

            <div className="hero-team">
              <span className="hero-team-label">GROUP MEMBERS</span>
              <span>Haris Khan</span>
              <i>·</i>
              <span>Rishi</span>
              <i>·</i>
              <span>Raghav</span>
            </div>

            <button className="text-link light-link" onClick={() => goTo("why")}>
              EXPLORE THE RESEARCH <Arrow />
            </button>
          </div>

          <div className="hero-bottom">
            <span>01 — A SYSTEM IN TRANSITION</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>

          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
        </section>

        {/* 02 — DOMAIN */}

        <section id="why" className="section light-section">
          <div className="section-grid">
            <SectionLabel number="01">HOW WE ARRIVED HERE</SectionLabel>

            <div className="section-main">
              <p className="eyebrow">FROM OBSERVATION TO DOMAIN</p>

              <h2>
                We began with a broader question:{" "}
                <em>
                  is design education evolving at the same pace as the world it prepares
                  students for?
                </em>
              </h2>

              <div className="three-steps">
                <article>
                  <span className="step-number">A / OBSERVE</span>
                  <h3>A changing context</h3>
                  <p>
                    AI and emerging technologies are changing design tools, workflows and
                    expectations across professional practice.
                  </p>
                </article>

                <article>
                  <span className="step-number">B / INVESTIGATE</span>
                  <h3>Look beyond the classroom</h3>
                  <p>
                    We explored the relationships between students, educators,
                    institutions, industry, technology and access to opportunity.
                  </p>
                </article>

                <article>
                  <span className="step-number">C / FOCUS</span>
                  <h3>Define a useful lens</h3>
                  <p>
                    We selected AI in Design Education as a way to investigate how
                    learning and practice can adapt together—not as a technology problem
                    in isolation.
                  </p>
                </article>
              </div>

              <div className="pull-quote">
                <span>THE DOMAIN</span>
                <p>AI in Design Education</p>
                <small>
                  A lens for exploring the future of design learning and professional
                  practice.
                </small>
              </div>
            </div>
          </div>
        </section>

        {/* 03 — RESEARCH APPROACH */}

        <section id="research" className="section dark-section">
          <div className="section-grid">
            <SectionLabel number="02">RESEARCH APPROACH</SectionLabel>

            <div className="section-main">
              <p className="eyebrow">UNDERSTANDING THE LANDSCAPE</p>

              <h2>
                We approached the domain as a <em>connected system</em>, not a single
                classroom issue.
              </h2>

              <div className="research-layout">
                <div className="research-copy">
                  <p>
                    Our investigation brought together student perspectives, wider
                    system mapping and exploration of the relationship between education
                    and professional practice.
                  </p>

                  <ul className="clean-list">
                    <li><span>01</span> Student survey and open-ended responses</li>
                    <li><span>02</span> Faculty conversations and interview material</li>
                    <li><span>03</span> Secondary research and contextual evidence</li>
                    <li><span>04</span> Stakeholder and relationship mapping</li>
                  </ul>

                  <p className="note">
                    The purpose was to identify patterns and tensions worth investigating
                    further—not to claim that one source represents the entire design
                    education ecosystem.
                  </p>
                </div>

                <div className="research-visual">
                  <div className="signal signal-a">EDUCATION</div>
                  <div className="signal signal-b">INDUSTRY</div>
                  <div className="signal signal-c">TECHNOLOGY</div>
                  <div className="signal signal-d">STUDENTS</div>
                  <div className="signal-core">
                    CONNECTED<br />SYSTEM
                  </div>
                  <span className="signal-line line-a" />
                  <span className="signal-line line-b" />
                  <span className="signal-line line-c" />
                  <span className="signal-line line-d" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 — STUDENT VALIDATION */}

        <section id="evidence" className="section light-section">
          <div className="section-grid">
            <SectionLabel number="03">STUDENT VOICE</SectionLabel>

            <div className="section-main">
              <p className="eyebrow">GOOGLE FORM · 23 RESPONSES</p>

              <h2>
                The early signal points to a perceived{" "}
                <em>gap between learning and professional realities.</em>
              </h2>

              <div className="metric-grid">
                {metrics.map((metric) => (
                  <article className="metric" key={metric.label}>
                    <div className="metric-value">
                      {metric.value}
                      <small>{metric.unit}</small>
                    </div>
                    <p>{metric.label}</p>
                  </article>
                ))}
              </div>

              <div className="evidence-bottom">
                <div>
                  <span className="eyebrow">WHAT STUDENTS ASKED FOR</span>
                  <p className="evidence-statement">
                    More real-world projects. More professional feedback. Better exposure
                    to tools, workflows and emerging technologies.
                  </p>
                </div>

                <div className="evidence-caveat">
                  <strong>READ THE DATA CAREFULLY</strong>
                  <p>
                    These are exploratory findings from 23 respondents, not a
                    representative sample of all design students. Averages use the
                    reported 1–5 responses; verify the original scale labels before
                    final publication.
                  </p>
                </div>
              </div>

              <a
                className="text-link dark-link"
                href="https://docs.google.com/spreadsheets/d/19lQQxG6OFkPhWJiEfQJtCjH5F-re3UOjQjASL3G3Uxk/edit?usp=sharing"
                target="_blank"
                rel="noreferrer"
              >
                VIEW SURVEY RESPONSES <Arrow />
              </a>
            </div>
          </div>
        </section>

        {/* 05 — FACULTY CONVERSATIONS */}

        <section id="faculty" className="media-section dark-section">
          <div className="section-grid">
            <SectionLabel number="04">PRIMARY RESEARCH</SectionLabel>

            <div className="section-main">
              <p className="eyebrow">TWO FACULTY CONVERSATIONS</p>

              <h2>
                Different perspectives. One shared challenge: keeping education{" "}
                <em>
                  responsive without losing what makes it valuable.
                </em>
              </h2>

              <p className="section-intro">
                Semi-structured conversations with two design educators helped us
                understand curriculum planning, emerging technologies, creative
                development and the relationship between education and professional
                practice.
              </p>

              <div className="faculty-grid">
                <article className="faculty-card">
                  <span className="faculty-index">01 / FACULTY PERSPECTIVE</span>
                  <h3>Lokesh Sir</h3>
                  <p className="faculty-role">
                    Curriculum, teaching and professional practice
                  </p>

                  <div className="faculty-insight">
                    <span>CURRICULUM REALITY</span>
                    <p>
                      Semester planning makes it difficult to continuously incorporate
                      every change in professional practice once a course is underway.
                    </p>
                  </div>

                  <div className="faculty-insight">
                    <span>AI IN EDUCATION</span>
                    <p>
                      AI can support planning and exploration, but students still need
                      to understand the brief and engage critically with the work
                      themselves.
                    </p>
                  </div>

                  <div className="faculty-insight">
                    <span>THE IMPORTANT TENSION</span>
                    <p>
                      Education should stay connected to industry without becoming
                      dictated by industry expectations. Students need room to develop
                      independent approaches.
                    </p>
                  </div>
                </article>

                <article className="faculty-card">
                  <span className="faculty-index">02 / FACULTY PERSPECTIVE</span>
                  <h3>Sanjeetha Ma’am</h3>
                  <p className="faculty-role">
                    Making, technology and creative development
                  </p>

                  <div className="faculty-insight">
                    <span>LEARNING THROUGH MAKING</span>
                    <p>
                      Students benefit from experiencing both physical and digital
                      design processes, understanding what each enables and where each
                      has limitations.
                    </p>
                  </div>

                  <div className="faculty-insight">
                    <span>AI AND CREATIVITY</span>
                    <p>
                      Overdependence on AI can affect imagination, questioning and
                      independent thinking if students stop exploring ideas themselves.
                    </p>
                  </div>

                  <div className="faculty-insight">
                    <span>INSTITUTIONAL SUPPORT</span>
                    <p>
                      Educators need opportunities to develop their technology
                      capabilities. Collaborative making spaces can support
                      experimentation across disciplines.
                    </p>
                  </div>
                </article>
              </div>

              <div className="faculty-synthesis">
                <span className="eyebrow">WHAT WE TOOK FORWARD</span>
                <h3>
                  Technology should expand the learning environment, not narrow it.
                </h3>
                <p>
                  The conversations point towards a balance: education needs to respond
                  to changing professional practice while protecting creative autonomy,
                  critical thinking and experimentation. This became an important
                  consideration in our wider system investigation.
                </p>
              </div>

              <p className="note">
                Research limitation: these insights reflect two faculty conversations.
                They are qualitative perspectives, not a representative account of all
                educators or institutions. The text is a synthesis, not a verbatim
                transcript or direct quotation.
              </p>
            </div>
          </div>
        </section>

        {/* 06 — THE GIGAMAP */}

        <section id="system" className="section light-section">
          <div className="section-grid">
            <SectionLabel number="05">SYSTEMS VIEW</SectionLabel>

            <div className="section-main">
              <p className="eyebrow">THE GIGAMAP · INDIA</p>

              <h2>
                Design education is not an isolated system.{" "}
                <em>It is shaped by six interconnected forces.</em>
              </h2>

              <p className="section-intro">
                Our Gigamap brings together the actors, conditions and relationships
                influencing how design is taught, learned and practised in India.
              </p>

              <div className="map-summary">
                <div>
                  <strong>57</strong>
                  <span>VARIABLES</span>
                </div>
                <div>
                  <strong>06</strong>
                  <span>SYSTEM CLUSTERS</span>
                </div>
                <div>
                  <strong>36</strong>
                  <span>PROPOSED RELATIONSHIPS</span>
                </div>
                <div>
                  <strong>06</strong>
                  <span>CANDIDATE FEEDBACK LOOPS</span>
                </div>
              </div>

              <div className="system-structure">
                <div className="system-structure-heading">
                  <span>01 / THE SIX SYSTEM CLUSTERS</span>
                  <span>HOW THE ECOSYSTEM IS ORGANISED</span>
                </div>

                <div className="cluster-grid">
                  <article className="cluster-card">
                    <span>01</span>
                    <h3>Education</h3>
                    <p>
                      Design learners, institutions, academic structures, faculty,
                      curriculum, teaching and assessment.
                    </p>
                  </article>

                  <article className="cluster-card">
                    <span>02</span>
                    <h3>Professional Practice</h3>
                    <p>
                      Practising designers, agencies, studios, employers, recruitment,
                      clients and professional workflows.
                    </p>
                  </article>

                  <article className="cluster-card">
                    <span>03</span>
                    <h3>Technology & Infrastructure</h3>
                    <p>
                      AI, design software, digital tools, infrastructure, access,
                      adoption and responsible technology use.
                    </p>
                  </article>

                  <article className="cluster-card">
                    <span>04</span>
                    <h3>Knowledge & Professional Development</h3>
                    <p>
                      Research, mentorship, professional knowledge, peer learning,
                      communities and continuing education.
                    </p>
                  </article>

                  <article className="cluster-card">
                    <span>05</span>
                    <h3>Opportunity & Support</h3>
                    <p>
                      Internships, live projects, employment opportunities,
                      scholarships, financial assistance and career support.
                    </p>
                  </article>

                  <article className="cluster-card">
                    <span>06</span>
                    <h3>Governance & Wider Society</h3>
                    <p>
                      Policy, regulation, institutional autonomy, quality assurance,
                      regional disparities, inclusion and societal participation.
                    </p>
                  </article>
                </div>

                <div className="system-relationship">
                  <div className="relationship-heading">
                    <span>02 / HOW THE CLUSTERS INTERACT</span>
                    <span>ILLUSTRATIVE SYSTEM PATHWAY</span>
                  </div>

                  <div className="relationship-flow">
                    <div className="relationship-node">
                      <span>01</span>
                      <strong>Professional practice</strong>
                      <small>New tools, expectations and workflows</small>
                    </div>

                    <div className="relationship-arrow">→</div>

                    <div className="relationship-node">
                      <span>02</span>
                      <strong>Knowledge exchange</strong>
                      <small>Signals, mentorship and shared learning</small>
                    </div>

                    <div className="relationship-arrow">→</div>

                    <div className="relationship-node">
                      <span>03</span>
                      <strong>Education</strong>
                      <small>Curriculum, teaching and assessment</small>
                    </div>

                    <div className="relationship-arrow">→</div>

                    <div className="relationship-node">
                      <span>04</span>
                      <strong>Student practice</strong>
                      <small>Capabilities and professional readiness</small>
                    </div>
                  </div>

                  <p className="relationship-note">
                    This is an interpretive pathway through selected parts of the
                    Gigamap, not a claim that the system operates in one direction.
                    Influence can move in multiple directions and is shaped by
                    opportunity, technology, governance and access.
                  </p>
                </div>

                <div className="system-opportunities">
                  <div className="relationship-heading">
                    <span>03 / WHAT THE MAP HELPED US NOTICE</span>
                    <span>CANDIDATE LEVERAGE AREAS</span>
                  </div>

                  <div className="leverage-grid">
                    <article>
                      <span>LEVERAGE AREA 01</span>
                      <h3>Industry-to-curriculum feedback</h3>
                      <p>
                        Explore how changing professional knowledge can inform teaching
                        and curriculum decisions more consistently.
                      </p>
                    </article>

                    <article>
                      <span>LEVERAGE AREA 02</span>
                      <h3>Access to authentic practice</h3>
                      <p>
                        Explore fairer access to live projects, professional critique,
                        mentorship and meaningful industry exposure.
                      </p>
                    </article>

                    <article>
                      <span>SUPPORTING AREA</span>
                      <h3>Faculty capability</h3>
                      <p>
                        Support educators in understanding and applying evolving tools,
                        technologies and professional practices.
                      </p>
                    </article>

                    <article>
                      <span>SUPPORTING AREA</span>
                      <h3>Knowledge and mentorship</h3>
                      <p>
                        Make professional knowledge easier to discover, exchange and
                        apply within learning environments.
                      </p>
                    </article>
                  </div>
                </div>
              </div>

              <div className="map-integrity">
                <strong>HOW TO READ THIS MAP</strong>
                <p>
                  The 36 relationships and six feedback loops are proposed relationships
                  and candidate loops. They are not validated causal findings. The map
                  distinguishes direct evidence, contextual mechanisms and conceptual
                  hypotheses.
                </p>
              </div>

              <a
                className="text-link dark-link"
                href="/GigamMap.html"
                target="_blank"
                rel="noreferrer"
              >
                EXPLORE THE FULL INTERACTIVE GIGAMAP <Arrow />
              </a>
            </div>
          </div>
        </section>

        {/* 07 — OPPORTUNITY */}

        <section id="opportunity" className="section dark-section">
          <div className="section-grid">
            <SectionLabel number="06">WHERE TO INTERVENE</SectionLabel>

            <div className="section-main">
              <p className="eyebrow">FROM SYSTEM INSIGHT TO OPPORTUNITY</p>

              <h2>
                The map helped us identify areas where{" "}
                <em>small shifts could influence wider outcomes.</em>
              </h2>

              <div className="opportunity-list">
                <article>
                  <span>01</span>
                  <div>
                    <h3>Curriculum feedback</h3>
                    <p>
                      How might signals from industry and emerging technology become
                      more consistently reflected in learning and assessment?
                    </p>
                  </div>
                  <b>EXPLORE</b>
                </article>

                <article>
                  <span>02</span>
                  <div>
                    <h3>Authentic professional practice</h3>
                    <p>
                      How might students gain fairer access to meaningful projects,
                      critique, mentorship and professional expectations?
                    </p>
                  </div>
                  <b>EXPLORE</b>
                </article>

                <article>
                  <span>03</span>
                  <div>
                    <h3>Faculty and knowledge exchange</h3>
                    <p>
                      How might educators and practitioners exchange knowledge in ways
                      that can be applied in teaching?
                    </p>
                  </div>
                  <b>SUPPORTING</b>
                </article>
              </div>

              <p className="note">
                These are candidate leverage areas derived from the system
                investigation. They should be presented as opportunities to test, not as
                proven causes or guaranteed solutions.
              </p>
            </div>
          </div>
        </section>

        {/* 08 — DESIGN DIRECTION */}

        <section id="direction" className="section light-section">
          <div className="section-grid">
            <SectionLabel number="07">DESIGN DIRECTION</SectionLabel>

            <div className="section-main">
              <p className="eyebrow">THE QUESTION WE CARRY FORWARD</p>

              <h2>
                How might design education prepare students to work alongside AI while
                strengthening{" "}
                <em>
                  human creativity, critical thinking and design judgement?
                </em>
              </h2>

              <div className="direction-footer">
                <span>FROM SYSTEM UNDERSTANDING</span>
                <span className="direction-arrow">→</span>
                <span>TOWARDS TESTABLE INTERVENTIONS</span>
              </div>
            </div>
          </div>
        </section>

        {/* 09 — INDIVIDUAL PROJECT */}

        <section id="commons" className="commons-section dark-section">
          <div className="section-grid">
            <SectionLabel number="08">INDIVIDUAL DESIGN RESPONSE</SectionLabel>

            <div className="section-main">
              <p className="eyebrow">A SEPARATE INDIVIDUAL PROJECT</p>

              <h2>
                One response emerging from the wider investigation:{" "}
                <em>Design Commons.</em>
              </h2>

              <p className="section-intro">
                The group investigation explored the wider domain. Design Commons is my
                individual project direction, developed from related questions around
                connected learning, knowledge exchange and professional development.
              </p>

              <div className="commons-panel">
                <div className="commons-symbol">
                  D<span>·</span>C
                </div>

                <div>
                  <span className="eyebrow">DESIGN COMMONS</span>
                  <h3>
                    A connected environment for design learning, knowledge exchange and
                    professional development.
                  </h3>

                  <a
                    className="text-link light-link"
                    href="https://design-commons.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    EXPLORE DESIGN COMMONS <Arrow />
                  </a>
                </div>
              </div>

              <p className="note">
                This is an individual design response, not the group's agreed solution
                to the entire system.
              </p>
            </div>
          </div>
        </section>

        {/* 10 — REFLECTION */}

        <section id="reflection" className="section closing-section light-section">
          <div className="section-grid">
            <SectionLabel number="09">REFLECTION</SectionLabel>

            <div className="section-main">
              <p className="eyebrow">A DIFFERENT WAY FORWARD</p>

              <h2>
                The future of design education is not about choosing between{" "}
                <em>human creativity</em> and technology.
              </h2>

              <p className="closing-copy">
                It is about creating the conditions in which both can move forward
                together—through critical inquiry, meaningful practice and continuous
                exchange between education and industry.
              </p>

              <div className="closing-bottom">
                <span>TECHNO-CENTRIC SOLUTIONS</span>
                <span>END OF PRESENTATION ↗</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>TECHNO-CENTRIC SOLUTIONS · 2026</span>
        <span>RESEARCH / SYSTEMS / DESIGN</span>
      </footer>
    </div>
  );
}

export default App;
