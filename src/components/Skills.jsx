import { useEffect, useRef, useState } from 'react';
import { skillStats, skillGroups } from '../data.js';

// Skills as an orbit system: pick a category on the left and its tools circle
// a glowing core on the right. Until the visitor picks one, the categories
// cycle on their own while the section is on screen.

const AUTO_CYCLE_MS = 5000;

// A tool logo: Font Awesome icon, or a short text mark for brands FA doesn't have
function ToolLogo({ tool }) {
    if (tool.icon) {
        return <i className={`tool-logo ${tool.icon}`} style={{ color: tool.color }}></i>;
    }

    return (
        <span
            className={`tool-logo tool-mark${tool.round ? ' is-round' : ''}${tool.bg ? ' has-bg' : ''}`}
            style={{ color: tool.color, background: tool.bg }}
        >
            {tool.mark}
        </span>
    );
}

export default function Skills() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [userPicked, setUserPicked] = useState(false);
    const [paused, setPaused] = useState(false);
    const orbitRef = useRef(null);
    const active = skillGroups[activeIndex];

    // Auto-cycle only while visible, not hovered, and until the user chooses
    useEffect(() => {
        if (userPicked || paused) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        let timer = 0;
        const io = new IntersectionObserver(([entry]) => {
            clearInterval(timer);
            if (entry.isIntersecting) {
                timer = setInterval(() => setActiveIndex(i => (i + 1) % skillGroups.length), AUTO_CYCLE_MS);
            }
        }, { threshold: 0.4 });
        io.observe(orbitRef.current);

        return () => {
            clearInterval(timer);
            io.disconnect();
        };
    }, [userPicked, paused]);

    const pick = i => {
        setUserPicked(true);
        setActiveIndex(i);
    };

    // ↑ / ↓ (or ← / →) move between categories like a proper tab list
    const handleTabsKey = e => {
        const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        const next = (activeIndex + step + skillGroups.length) % skillGroups.length;
        pick(next);
        e.currentTarget.querySelectorAll('[role="tab"]')[next]?.focus();
    };

    return (
        <section className="skills-section" id="skills">
            <div className="container">
                {/* Heading + stat chips */}
                <div className="skills-head">
                    <div className="skills-intro">
                        <div className="hero-tag">
                            <span></span>
                            <p>MY SKILLS &amp; TOOLS</p>
                        </div>

                        <h2 className="skills-title">
                            Tools I Use<br />
                            <span>to Create</span>
                        </h2>

                        <p className="skills-text">
                            A combination of design tools, development technologies, and AI tools
                            that help me turn ideas into real products.
                        </p>
                    </div>

                    <div className="skill-stats">
                        {skillStats.map(stat => (
                            <div className="skill-stat" key={stat.label} style={{ '--c': stat.color }}>
                                <span className="skill-stat-icon"><i className={stat.icon}></i></span>
                                <div>
                                    <strong>{stat.value}</strong>
                                    <small>{stat.label}</small>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div
                    className="skill-deck"
                    style={{ '--c': active.color }}
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                >
                    {/* Category list */}
                    <div className="skill-tabs" role="tablist" aria-label="Skill categories" onKeyDown={handleTabsKey}>
                        {skillGroups.map((group, i) => {
                            const selected = i === activeIndex;
                            return (
                                <button
                                    key={group.title}
                                    type="button"
                                    role="tab"
                                    id={`skill-tab-${i}`}
                                    aria-selected={selected}
                                    aria-controls="skill-orbit-panel"
                                    tabIndex={selected ? 0 : -1}
                                    className={`skill-tab${selected ? ' is-active' : ''}`}
                                    style={{ '--tc': group.color }}
                                    onClick={() => pick(i)}
                                >
                                    <span className="skill-tab-icon"><i className={group.icon}></i></span>
                                    <span className="skill-tab-text">
                                        <strong>{group.title}</strong>
                                        <small>{group.subtitle}</small>
                                    </span>
                                    <span className="skill-tab-count">{String(group.tools.length).padStart(2, '0')}</span>
                                    {/* progress line while auto-cycling */}
                                    {selected && !userPicked && !paused && (
                                        <span className="skill-tab-progress" style={{ animationDuration: `${AUTO_CYCLE_MS}ms` }}></span>
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {/* Orbit */}
                    <div
                        className="skill-orbit"
                        ref={orbitRef}
                        role="tabpanel"
                        id="skill-orbit-panel"
                        aria-labelledby={`skill-tab-${activeIndex}`}
                    >
                        <span className="orbit-track orbit-track--outer" aria-hidden="true"></span>
                        <span className="orbit-track orbit-track--inner" aria-hidden="true">
                            <span className="orbit-spark"></span>
                        </span>

                        {/* key → remount, so the core pops and tools burst out again */}
                        <div className="orbit-core" key={`core-${active.title}`}>
                            <i className={active.icon}></i>
                            <strong>{active.title}</strong>
                            <small>{active.tools.length} tools</small>
                        </div>

                        <ul className="orbit-ring" key={`ring-${active.title}`}>
                            {active.tools.map((tool, i) => (
                                <li
                                    className="orbit-tool"
                                    key={tool.name}
                                    style={{
                                        '--a': `${(360 / active.tools.length) * i - 90}deg`,
                                        '--i': i,
                                        '--tool': tool.color,
                                    }}
                                >
                                    <span className="orbit-chip">
                                        <span className="orbit-bubble"><ToolLogo tool={tool} /></span>
                                        <span className="orbit-name">{tool.name}</span>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
