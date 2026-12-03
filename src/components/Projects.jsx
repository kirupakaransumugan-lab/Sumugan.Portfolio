import { useEffect, useRef, useState } from 'react';
import { designProjects, devProjects, assistTools } from '../data.js';
import ProjectFolder from './ProjectFolder.jsx';

// Each group is packed in its own folder until clicked. Empty groups are skipped.
const GROUPS = [
    { id: 'design', title: 'GRAPHIC DESIGN', projects: designProjects },
    { id: 'dev', title: 'DEVELOPMENT', projects: devProjects },
    { id: 'assist', title: 'PLUGINS', projects: assistTools },
].filter(g => g.projects.length > 0);

function ProjectBody({ project, icon, children }) {
    return (
        <>
            <div className="project-img">
                <span className="project-tag">{project.tag}</span>
                <span className="project-link" aria-hidden="true"><i className={icon}></i></span>
                <img src={project.images[0]} alt={project.title} />
            </div>
            <div className="project-info">
                <h3>{project.title}</h3>
                {project.builtWith && (
                    <span className="built-with">
                        <img src={project.builtWith.logo} alt="" />
                        Built with {project.builtWith.name}
                    </span>
                )}
                <p>{project.description}</p>
                <div className="project-tools">
                    {project.tools.map(tool => <span key={tool}>{tool}</span>)}
                </div>
                {children}
            </div>
        </>
    );
}

// Dev cards hold two links, and <a> can't nest, so the card is an <article> whose
// first link "stretches" over the whole card (see .stretched-link in CSS). That link
// is the live demo when there is one, otherwise the GitHub repo.
function DevCard({ project, style }) {
    const { title, demo, href } = project;

    return (
        <article className="project-card project-card-dev" style={style}>
            <ProjectBody project={project} icon={demo ? 'fa-solid fa-arrow-up-right-from-square' : 'fa-brands fa-github'}>
                <div className="project-actions">
                    {demo && (
                        <a href={demo} target="_blank" rel="noreferrer" className="project-action is-primary stretched-link"
                           aria-label={`${title} live demo`}>
                            Live Demo <i className="fa-solid fa-arrow-up-right-from-square"></i>
                        </a>
                    )}
                    <a href={href} target="_blank" rel="noreferrer" className={`project-action${demo ? '' : ' stretched-link'}`}
                       aria-label={`${title} source code on GitHub`}>
                        <i className="fa-brands fa-github"></i> Code
                    </a>
                </div>
            </ProjectBody>
        </article>
    );
}

// Dev projects (with an href) link out; design projects open the gallery modal.
function ProjectCard({ project, index, onOpenDesign }) {
    const style = { '--i': index };

    if (project.href) return <DevCard project={project} style={style} />;

    return (
        <div className="project-card" style={style} onClick={() => onOpenDesign(project)}>
            <ProjectBody project={project} icon="fa-solid fa-expand" />
        </div>
    );
}

export default function Projects({ onOpenDesign }) {
    // Per folder: 'closed' → 'opening' (folder leaves the shelf) → 'open' (cards dealt out)
    //            → 'closing' (cards fade away) → back to 'closed' on the shelf
    const [stages, setStages] = useState(() => Object.fromEntries(GROUPS.map(g => [g.id, 'closed'])));
    const setStage = (id, stage) => setStages(prev => ({ ...prev, [id]: stage }));
    const onShelf = id => stages[id] === 'closed' || stages[id] === 'opening';
    // Which closed folder is pulled off the shelf. There is always one: if the
    // chosen folder gets opened, the first folder still on the shelf takes over.
    const [activeId, setActiveId] = useState(GROUPS[0]?.id);
    const closedGroups = GROUPS.filter(g => onShelf(g.id));
    const shownId = closedGroups.some(g => g.id === activeId) ? activeId : closedGroups[0]?.id;

    // Hover intent: sweeping the mouse across spines shouldn't make every
    // folder flick out — only the one the pointer rests on for a moment.
    const hoverTimer = useRef(null);
    const activateNow = id => {
        clearTimeout(hoverTimer.current);
        setActiveId(id);
    };
    const activateSoon = id => {
        clearTimeout(hoverTimer.current);
        hoverTimer.current = setTimeout(() => setActiveId(id), 140);
    };
    useEffect(() => () => clearTimeout(hoverTimer.current), []);

    // ← / → walk along the shelf like a carousel
    const handleShelfKey = e => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const i = closedGroups.findIndex(g => g.id === shownId);
        const next = closedGroups[(i + (e.key === 'ArrowRight' ? 1 : -1) + closedGroups.length) % closedGroups.length];
        activateNow(next.id);
        e.currentTarget.querySelectorAll('.folder')[closedGroups.indexOf(next)]?.focus();
    };

    const openGroups = GROUPS.filter(g => !onShelf(g.id));

    // While a folder plays its exit, slide its neighbour out at the same time
    // so the shelf swaps smoothly instead of jumping when the folder unmounts.
    const handOff = id => {
        const i = closedGroups.findIndex(g => g.id === id);
        const next = closedGroups[i + 1] ?? closedGroups[i - 1];
        if (next) activateNow(next.id);
    };

    // After React has rendered the new layout, glide to what just changed:
    // the opened folder's cards, or the shelf when a folder is put back.
    const shelfRef = useRef(null);
    const groupRefs = useRef({});
    const pendingScroll = useRef(null);
    useEffect(() => {
        const target = pendingScroll.current;
        if (!target) return;
        pendingScroll.current = null;
        const el = target === 'shelf' ? shelfRef.current : groupRefs.current[target];
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        // next frame so the cards' entrance has started and the layout is final
        requestAnimationFrame(() => el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }));
    }, [stages]);

    const finishOpen = id => {
        pendingScroll.current = id;
        setStage(id, 'open');
    };

    const finishClose = id => {
        pendingScroll.current = 'shelf';
        setStage(id, 'closed');
        activateNow(id); // the returned folder comes back slid out
    };

    return (
        <section className="projects" id="projects">
            <div className="container">
                <div className="projects-header">
                    <div>
                        <div className="hero-tag mb-3">
                            <span></span>
                            <p>PORTFOLIO</p>
                        </div>
                        <h2 className="projects-title">Selected Work</h2>
                    </div>

                    <a href="https://github.com/kirupakaransumugan-lab" target="_blank" rel="noreferrer" className="all-projects-link">
                        ALL PROJECTS <i className="fa-solid fa-arrow-up-right"></i>
                    </a>
                </div>

                {/* Closed folders stand on a bookshelf; the active one is pulled out */}
                {closedGroups.length > 0 && (
                    <div className="bookshelf" ref={shelfRef}>
                        <div
                            className="folder-stage"
                            onMouseLeave={() => clearTimeout(hoverTimer.current)}
                            onKeyDown={handleShelfKey}
                        >
                            {closedGroups.map(group => (
                                <ProjectFolder
                                    key={group.id}
                                    index={GROUPS.indexOf(group)}
                                    title={group.title}
                                    projects={group.projects}
                                    active={shownId === group.id}
                                    opening={stages[group.id] === 'opening'}
                                    onHover={() => activateSoon(group.id)}
                                    onActivate={() => activateNow(group.id)}
                                    onOpen={() => setStage(group.id, 'opening')}
                                    onLeaving={() => handOff(group.id)}
                                    onOpened={() => finishOpen(group.id)}
                                />
                            ))}
                        </div>
                        <div className="shelf-plank" aria-hidden="true"></div>

                        {/* Carousel dots */}
                        {closedGroups.length > 1 && (
                            <div className="shelf-dots">
                                {closedGroups.map(group => (
                                    <button
                                        key={group.id}
                                        type="button"
                                        className={`shelf-dot${shownId === group.id ? ' is-active' : ''}`}
                                        onClick={() => activateNow(group.id)}
                                        aria-label={`Show ${group.title}`}
                                    ></button>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Opened folders deal their cards out below */}
                {openGroups.map(group => (
                    <div
                        key={group.id}
                        ref={el => { groupRefs.current[group.id] = el; }}
                        className={`folder-group${stages[group.id] === 'closing' ? ' is-closing' : ''}`}
                        onAnimationEnd={e => {
                            if (e.target === e.currentTarget && e.animationName === 'groupOut') finishClose(group.id);
                        }}
                    >
                        <h3 className="folder-group-title">
                            <i className="fa-solid fa-folder-open"></i> {group.title}
                        </h3>

                        <div className="projects-grid folder-cards">
                            {group.projects.map((project, i) => (
                                <ProjectCard key={project.title} project={project} index={i} onOpenDesign={onOpenDesign} />
                            ))}
                        </div>

                        <button
                            type="button"
                            className="folder-close"
                            onClick={() => setStage(group.id, 'closing')}
                            disabled={stages[group.id] === 'closing'}
                        >
                            <i className="fa-solid fa-folder-closed"></i> Close folder
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}
