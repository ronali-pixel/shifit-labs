import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './AboutPage.css';

const APPROACH_STEPS = [
  {
    id: '01',
    label: 'DISCOVER',
    title: 'Discover',
    desc: 'We start by understanding the client’s challenges, requirements and objectives, so the solution fits the real problem.',
    svg: (
      <svg viewBox="0 0 240 170">
        <circle cx="100" cy="85" r="30" />
        <circle cx="100" cy="85" r="55" />
        <path d="m148 133 44 28M100 55v60M70 85h60" />
      </svg>
    ),
  },
  {
    id: '02',
    label: 'DESIGN',
    title: 'Design',
    desc: 'We research, plan and shape user-focused concepts, structures and experiences before any code is written.',
    svg: (
      <svg viewBox="0 0 240 170">
        <rect x="30" y="20" width="180" height="130" rx="6" />
        <path d="M30 55h180M80 55v95" />
        <rect x="100" y="72" width="90" height="26" rx="3" />
        <rect x="100" y="110" width="50" height="26" rx="3" />
      </svg>
    ),
  },
  {
    id: '03',
    label: 'DEVELOP',
    title: 'Develop',
    desc: 'We turn the concept into a functional solution, then test and refine it for quality, functionality and performance.',
    svg: (
      <svg viewBox="0 0 240 170">
        <path d="m80 50-40 35 40 35M160 50l40 35-40 35M135 30l-30 110" />
      </svg>
    ),
  },
  {
    id: '04',
    label: 'DELIVER',
    title: 'Deliver',
    desc: 'We launch the solution and support its continued improvement as your needs evolve.',
    svg: (
      <svg viewBox="0 0 240 170">
        <path d="M30 140c40 0 40-90 90-90s40 60 90 20" />
        <path d="M190 52l22 18-28 10" />
        <circle cx="30" cy="140" r="5" />
      </svg>
    ),
  },
];

const PHILOSOPHY_TEXT = 'Technology is not the destination. It’s the tool to create something greater.';
const PHILOSOPHY_WORDS = PHILOSOPHY_TEXT.split(' ');

export default function AboutPage() {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const tiltRef = useRef(null);
  const philRef = useRef(null);
  const [activeApproach, setActiveApproach] = useState(0);

  // 1. Particle network canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rm = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    let W = 0;
    let H = 0;
    let animId = 0;

    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      r: Math.random() * 1.3 + 0.4,
    }));

    function resize() {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.width = window.innerWidth * d;
      H = canvas.height = window.innerHeight * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      W /= d;
      H /= d;
    }

    resize();
    window.addEventListener('resize', resize);

    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!rm) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = W;
          if (p.x > W) p.x = 0;
          if (p.y < 0) p.y = H;
          if (p.y > H) p.y = 0;
        }
        ctx.fillStyle = 'rgba(146,157,220,.6)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = dx * dx + dy * dy;
          if (d < 14000) {
            ctx.strokeStyle = `rgba(120,140,230,${0.16 * (1 - d / 14000)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      if (!rm) {
        animId = requestAnimationFrame(draw);
      }
    }

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  // 2. Intersection Observer for .rv reveal animations & philosophy scroll words
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const rm = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    const cl = (v, a, b) => Math.max(a, Math.min(b, v));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    const rvNodes = root.querySelectorAll('.rv');
    rvNodes.forEach((el) => io.observe(el));

    // Philosophy words scroll opacity
    const ph = philRef.current;
    const wordSpans = ph ? ph.querySelectorAll('.wd') : [];
    const onScroll = () => {
      if (!ph || !wordSpans.length) return;
      const r = ph.getBoundingClientRect();
      const n =
        cl((window.innerHeight * 0.8 - r.top) / (window.innerHeight * 0.45), 0, 1) *
        wordSpans.length;
      for (let i = 0; i < wordSpans.length; i++) {
        wordSpans[i].style.opacity = cl(0.14 + (n - i), 0.14, 1);
      }
    };

    if (!rm) {
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    return () => {
      io.disconnect();
      if (!rm) {
        window.removeEventListener('scroll', onScroll);
      }
    };
  }, []);

  // 3. Stage 3D interactive pointer tilt
  useEffect(() => {
    const st = stageRef.current;
    const tt = tiltRef.current;
    const rm = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (!st || !tt || rm) return;

    const handleMove = (e) => {
      const r = st.getBoundingClientRect();
      tt.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 40}deg`);
      tt.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 30}deg`);
    };

    const handleLeave = () => {
      tt.style.setProperty('--ry', '0deg');
      tt.style.setProperty('--rx', '0deg');
    };

    st.addEventListener('pointermove', handleMove);
    st.addEventListener('pointerleave', handleLeave);

    return () => {
      st.removeEventListener('pointermove', handleMove);
      st.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <div ref={rootRef} className="about-page-root">
      <canvas ref={canvasRef} id="pt" aria-hidden="true" />

      <main>
        {/* 1. HERO SECTION */}
        <section className="hero">
          <div className="w">
            <div>
              <div className="lab">
                <span className="mono">About / 01</span>
                <span className="mono">The thinking behind SHIFIT LABS</span>
              </div>
              <h1>We create what moves the world forward.</h1>
              <p className="sub">Transforming ideas into meaningful digital solutions.</p>
              <a className="btn" href="#story">
                EXPLORE OUR STORY ↗
              </a>
            </div>

            <div ref={stageRef} className="stage free" aria-label="Floating 3D figures">
              <div ref={tiltRef} className="tilt">
                <div className="glow" />
                <span className="hring" />
                <span className="hring h2" />
                <div className="pool" />
                <img
                  className="fg f-c"
                  alt="Hooded figure with a glowing halo"
                  src="/assets/about/figure_center.webp"
                />
                <img
                  className="fg f-l"
                  alt="Blazer turning into holographic circuitry"
                  src="/assets/about/figure_left.webp"
                />
                <img
                  className="fg f-r"
                  alt="Figure in a veil with a circuit visor"
                  src="/assets/about/figure_right.webp"
                />
              </div>
              <span className="chip c1">Software</span>
              <span className="chip c2">Platforms</span>
              <span className="chip c3">Intelligent systems</span>
            </div>

            <div className="foot">
              <span className="mono">Innovation / Creativity / Technology</span>
              <span className="mono">Scroll ↓</span>
            </div>
          </div>
        </section>

        {/* 2. WHO WE ARE */}
        <section className="who">
          <div className="w">
            <div className="g">
              <div className="l">
                <span className="mono">01 / Who we are</span>
                <h2 className="rv">Not just technology. Meaningful transformation.</h2>
              </div>
              <div className="r">
                <p>
                  We are a technology-driven digital solutions company focused on turning ideas into
                  meaningful digital experiences.
                </p>
                <p>
                  We combine creative thinking, technical capabilities and strategic perspectives to
                  solve real-world challenges.
                </p>
                <span className="mono">Think. Create. Transform.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. OUR STORY */}
        <section id="story">
          <div className="w">
            <div className="head">
              <span className="mono">02 / Our story</span>
              <h2 className="rv">An origin, not a timeline.</h2>
            </div>
            <div className="tl rv" id="tl">
              <div className="st">
                <span className="mono">The idea</span>
                <h3>Technology should simplify.</h3>
                <p>It should make possibilities accessible instead of complicating life.</p>
              </div>
              <div className="st">
                <span className="mono">The inspiration</span>
                <h3>Tools without purpose.</h3>
                <p>
                  Too many businesses are held back by systems that are rigid, complex or built
                  without a clear goal.
                </p>
              </div>
              <div className="st">
                <span className="mono">The purpose</span>
                <h3>Build with intent.</h3>
                <p>
                  Create software and digital platforms that simplify how people and businesses work.
                </p>
              </div>
              <div className="st">
                <span className="mono">The future we want</span>
                <h3>Smarter and connected.</h3>
                <p>A future shaped by meaningful digital transformation.</p>
              </div>
            </div>
            <p className="note">
              SHIFIT LABS is a young company. What we bring is a clear idea and the discipline to
              build it well.
            </p>
          </div>
        </section>

        {/* 4. MISSION & VISION */}
        <section style={{ paddingTop: '20px' }}>
          <div className="w">
            <div className="mv">
              <div className="pn2">
                <div>
                  <span className="mono">Our mission</span>
                  <h2 className="rv">Make life simpler through technology.</h2>
                  <p>
                    Create valuable technological solutions that ease human challenges and improve
                    the way people and businesses operate.
                  </p>
                </div>
                <span className="mono">M / 01</span>
              </div>
              <div className="pn2 v">
                <div>
                  <span className="mono">Our vision</span>
                  <h2 className="rv">Shape a smarter digital future.</h2>
                  <p>
                    Become a globally recognized technology innovator, contributing to a connected
                    future through meaningful innovation.
                  </p>
                </div>
                <span className="mono">V / 02</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. CAPABILITIES BENTO */}
        <section>
          <div className="w">
            <div className="head">
              <span className="mono">Our capabilities / 05</span>
              <h2 className="rv">Technology built around real needs.</h2>
            </div>
            <div className="bento">
              <Link className="cd" to="/services/software-development">
                <div className="top">
                  <svg className="ic" viewBox="0 0 24 24">
                    <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
                  </svg>
                  <span className="mono">01 ↗</span>
                </div>
                <div>
                  <h3>Software Development</h3>
                  <p>
                    Custom software, applications and systems: business management, POS, ERP, CRM
                    and automation.
                  </p>
                </div>
              </Link>

              <Link className="cd" to="/services/web-development">
                <div className="top">
                  <svg className="ic" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
                  </svg>
                  <span className="mono">02 ↗</span>
                </div>
                <div>
                  <h3>Web Development</h3>
                  <p>Websites and digital platforms.</p>
                </div>
              </Link>

              <Link className="cd" to="/services/ui-ux-design">
                <div className="top">
                  <svg className="ic" viewBox="0 0 24 24">
                    <rect x="3" y="4" width="18" height="14" rx="2" />
                    <path d="M3 9h18M8 21h8M12 18v3" />
                  </svg>
                  <span className="mono">03 ↗</span>
                </div>
                <div>
                  <h3>UI/UX &amp; Product Design</h3>
                  <p>User-focused digital experiences.</p>
                </div>
              </Link>

              <Link className="cd" to="/services/it-consulting">
                <div className="top">
                  <svg className="ic" viewBox="0 0 24 24">
                    <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span className="mono">04 ↗</span>
                </div>
                <div>
                  <h3>Quality Assurance</h3>
                  <p>Testing, maintenance and reliability.</p>
                </div>
              </Link>

              <Link className="cd" to="/services/ai-automation">
                <div className="top">
                  <svg className="ic" viewBox="0 0 24 24">
                    <path d="M4 18 10 12l4 4 6-8" />
                    <path d="M15 8h5v5" />
                  </svg>
                  <span className="mono">05 ↗</span>
                </div>
                <div>
                  <h3>Digital Transformation</h3>
                  <p>Business process improvement and technology-driven solutions.</p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* 6. PHILOSOPHY */}
        <section className="phil">
          <div className="w">
            <span className="mono">Our philosophy</span>
            <h2 ref={philRef} id="ph">
              {PHILOSOPHY_WORDS.map((word, idx) => (
                <span key={idx} className="wd">
                  {word}{' '}
                </span>
              ))}
            </h2>
            <p className="lead">
              We believe meaningful innovation begins with understanding people, questioning
              limitations and designing solutions with purpose.
            </p>
            <div className="pr">
              <span>THINK BEYOND</span>
              <em>→</em>
              <span>SOLVE MEANINGFULLY</span>
              <em>→</em>
              <span>DESIGN INTENTIONALLY</span>
              <em>→</em>
              <span>EVOLVE CONTINUOUSLY</span>
            </div>
          </div>
        </section>

        {/* 7. CORE VALUES */}
        <section>
          <div className="w">
            <div className="head">
              <span className="mono">Core values</span>
              <h2 className="rv">The principles behind our work.</h2>
            </div>
            <div className="vals">
              <div className="vl">
                <svg className="ic" viewBox="0 0 24 24">
                  <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3Z" />
                </svg>
                <h3>Innovation</h3>
                <p>Exploring new ideas and possibilities.</p>
              </div>
              <div className="vl">
                <svg className="ic" viewBox="0 0 24 24">
                  <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />
                </svg>
                <h3>Integrity</h3>
                <p>Building trust through honesty and accountability.</p>
              </div>
              <div className="vl">
                <svg className="ic" viewBox="0 0 24 24">
                  <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />
                </svg>
                <h3>Excellence</h3>
                <p>Maintaining quality and attention to detail.</p>
              </div>
              <div className="vl">
                <svg className="ic" viewBox="0 0 24 24">
                  <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
                </svg>
                <h3>Creativity</h3>
                <p>Approaching challenges with fresh perspectives.</p>
              </div>
              <div className="vl">
                <svg className="ic" viewBox="0 0 24 24">
                  <circle cx="9" cy="12" r="5" />
                  <circle cx="15" cy="12" r="5" />
                </svg>
                <h3>Collaboration</h3>
                <p>Creating better outcomes through shared ideas.</p>
              </div>
              <div className="vl">
                <svg className="ic" viewBox="0 0 24 24">
                  <path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5" />
                </svg>
                <h3>Adaptability</h3>
                <p>Embracing change and continuous learning.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. OUR APPROACH */}
        <section style={{ paddingTop: '20px' }}>
          <div className="w">
            <div className="head">
              <span className="mono">Our approach</span>
              <h2 className="rv">From idea to working solution.</h2>
            </div>
            <div className="nds" id="nds">
              {APPROACH_STEPS.map((step, i) => (
                <button
                  key={step.id}
                  type="button"
                  className={`nd ${activeApproach === i ? 'on' : ''}`}
                  onClick={() => setActiveApproach(i)}
                  onMouseEnter={() => setActiveApproach(i)}
                >
                  <b>{step.id}</b>
                  <span>{step.label}</span>
                </button>
              ))}
            </div>
            <div className="dt" id="dt">
              {APPROACH_STEPS.map((step, i) => (
                <div key={step.id} className={`pnl ${activeApproach === i ? 'on' : ''}`}>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                  {step.svg}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. OUR COMMITMENT */}
        <section style={{ paddingTop: '20px' }}>
          <div className="w cm">
            <div>
              <span className="mono">Our commitment</span>
              <h2 className="rv" style={{ marginTop: '24px' }}>
                Every solution deserves thoughtful execution.
              </h2>
            </div>
            <div className="pm">
              <div>
                <h3>Thoughtful execution</h3>
                <p>Solutions aligned with your actual requirements.</p>
              </div>
              <div>
                <h3>Clear communication</h3>
                <p>You know where the project stands, throughout.</p>
              </div>
              <div>
                <h3>Long-term value</h3>
                <p>We build for what lasts, not for quick fixes.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 10. CTA SECTION */}
        <section className="cta">
          <div className="w">
            <span className="mono">The future is built by those who create it</span>
            <h2 className="rv">
              Ideas are only the beginning.
              <br />
              <i>Let’s create what’s next.</i>
            </h2>
            <p style={{ margin: '28px auto 0', maxWidth: '52ch' }}>
              Have a challenge to solve, an idea to explore or a vision to bring to life? Let’s
              move it forward together.
            </p>
            <Link className="btn" to="/quote">
              START A PROJECT ↗
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
