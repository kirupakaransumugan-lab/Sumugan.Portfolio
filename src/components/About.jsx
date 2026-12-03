import { useEffect, useRef, useState } from 'react';
import { aboutInfo } from '../data.js';

// The left card is a Design ⟷ Code slider: the workspace photo on one side,
// a code-editor "version" of me on the other. A transparent range input sits
// over the card, so dragging, touch and arrow keys all work natively.

// Code shown in the editor side — [text, token class] pairs per line
const CODE_LINES = [
    [['const ', 'kw'], ['sumugan', 'var'], [' = {', 'pn']],
    [['  role: ', 'key'], ["'Designer × Full-Stack Dev'", 'str'], [',', 'pn']],
    [['  based: ', 'key'], ["'Jaffna, Sri Lanka'", 'str'], [',', 'pn']],
    [['  builds: ', 'key'], ['[', 'pn'], ["'React'", 'str'], [', ', 'pn'], ["'Next.js'", 'str'], [', ', 'pn'], ["'FastAPI'", 'str'], ['],', 'pn']],
    [['  designs: ', 'key'], ['[', 'pn'], ["'Photoshop'", 'str'], [', ', 'pn'], ["'Illustrator'", 'str'], ['],', 'pn']],
    [['  deploys: ', 'key'], ['[', 'pn'], ["'Docker'", 'str'], [', ', 'pn'], ["'AWS'", 'str'], ['],', 'pn']],
    [['  available: ', 'key'], ['true', 'bool'], [',', 'pn']],
    [['};', 'pn']],
    [['', 'pn']],
    [['sumugan', 'var'], ['.', 'pn'], ['bridge', 'fn'], ['(', 'pn'], ['design', 'var'], [', ', 'pn'], ['code', 'var'], [');', 'pn']],
];

export default function About() {
    const gridRef = useRef(null);
    const splitRef = useRef(null);
    const [pos, setPos] = useState(50);          // handle position, % from the left
    const [hinting, setHinting] = useState(false); // one-time "peek" animation
    const [touched, setTouched] = useState(false);

    // Reveal the info cards with a staggered fade when they scroll into view
    useEffect(() => {
        const cards = gridRef.current.querySelectorAll('.about-info-card');
        const observer = new IntersectionObserver(entries => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    setTimeout(() => entry.target.classList.add('visible'), i * 120);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        cards.forEach(card => observer.observe(card));
        return () => observer.disconnect();
    }, []);

    // First time the card is on screen, sweep the handle once to show it moves
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setHinting(true);
                observer.disconnect();
            }
        }, { threshold: 0.6 });
        observer.observe(splitRef.current);
        return () => observer.disconnect();
    }, []);

    const handleSlide = e => {
        setTouched(true);
        setHinting(false);
        setPos(Number(e.target.value));
    };

    return (
        <section className="about" id="about">
            <div className="container">
                <div className="row align-items-center g-5">

                    {/* LEFT — Design ⟷ Code card */}
                    <div className="col-lg-5">
                        <div className="about-card-wrap">
                            <div className="about-orb" aria-hidden="true"></div>
                            <span className="about-float about-float--ps" aria-hidden="true">Ps</span>
                            <span className="about-float about-float--code" aria-hidden="true">&lt;/&gt;</span>

                            <div
                                ref={splitRef}
                                className={`about-split${hinting ? ' is-hinting' : ''}`}
                                style={{ '--pos': `${pos}%` }}
                                onAnimationEnd={e => { if (e.animationName === 'splitPeek') setHinting(false); }}
                            >
                                {/* Design side (base layer) */}
                                <div className="about-layer about-layer--design">
                                    <img
                                        src="/Assets/Dual-Monitor-Setup-Ideas-Boost-Productivity-Efficiency9.webp"
                                        alt="My workspace"
                                    />
                                    <div className="about-quote">
                                        <p>“Everything is designed. Few things are designed well.”</p>
                                        <span>Brian Reed</span>
                                    </div>
                                </div>

                                {/* Code side (clipped to the right of the handle) */}
                                <div className="about-layer about-layer--code" aria-hidden="true">
                                    <div className="code-bar">
                                        <span></span><span></span><span></span>
                                        <em>sumugan.js</em>
                                    </div>
                                    <pre className="code-body">
                                        {CODE_LINES.map((line, i) => (
                                            <div className="code-line" key={i} style={{ '--l': i }}>
                                                <b>{String(i + 1).padStart(2, '0')}</b>
                                                {line.map(([text, cls], j) => <span key={j} className={`tk-${cls}`}>{text}</span>)}
                                                {i === CODE_LINES.length - 1 && <span className="code-caret"></span>}
                                            </div>
                                        ))}
                                    </pre>
                                </div>

                                <span className="split-tag split-tag--design">DESIGN</span>
                                <span className="split-tag split-tag--code">CODE</span>

                                <div className="split-handle" aria-hidden="true">
                                    <span><i className="fa-solid fa-left-right"></i></span>
                                </div>

                                {!touched && <span className="split-hint">Drag to switch</span>}

                                <input
                                    type="range"
                                    className="split-range"
                                    min="0"
                                    max="100"
                                    value={pos}
                                    onChange={handleSlide}
                                    aria-label="Slide between design and code views"
                                />
                            </div>
                        </div>
                    </div>

                    {/* RIGHT — Content */}
                    <div className="col-lg-7">
                        <div className="about-top">
                            <div className="hero-tag">
                                <span></span>
                                <p>ABOUT ME</p>
                            </div>
                        </div>

                        <h2 className="about-heading">
                            Crafting Visual Language<br />
                            <span className="about-heading-muted">&amp; Digital Experiences</span>
                        </h2>

                        <p className="about-text">
                            I'm Sumugan, a graphic designer and full-stack developer based in Jaffna.
                            With over 6 months of experience, I bridge the gap between pixel-perfect
                            design and production-ready code.
                        </p>

                        <p className="about-text">
                            My work spans brand identity, digital product design, and web development —
                            always with an emphasis on systems thinking, typographic craft, and
                            meaningful interaction.
                        </p>

                        <div className="about-info-grid" ref={gridRef}>
                            {aboutInfo.map(info => (
                                <div className="about-info-card" key={info.label}>
                                    <span className="info-icon"><i className={info.icon}></i></span>
                                    <span className="info-body">
                                        <span className="info-label">{info.label}</span>
                                        <strong>{info.value}</strong>
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="about-actions">
                            <a href="/Assets/cv.pdf" download="Kirupakaran_Sumugan_Resume.pdf" className="btn-work d-inline-flex align-items-center gap-2">
                                Download CV <i className="fa-solid fa-arrow-down"></i>
                            </a>
                            <a href="#contact" className="btn-contact d-inline-flex align-items-center gap-2">
                                Let's Talk <i className="fa-solid fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
