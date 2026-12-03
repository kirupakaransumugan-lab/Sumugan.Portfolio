// A folder standing on the bookshelf. Shelved it shows only its spine; the
// active one (there is always exactly one) is slid out, widened and turned to
// show the glass folder face with the project covers peeking out.
// Clicking the active folder plays the open animation (see CSS).

// Fanned-out offsets for the peeking papers: x, y, rotation
const PAPER_POSES = [
    { x: '-14%', y: '6%', r: '-8deg' },
    { x: '14%', y: '4%', r: '7deg' },
    { x: '0%', y: '0%', r: '-1deg' },
    { x: '6%', y: '-3%', r: '3deg' },
    { x: '-6%', y: '-2%', r: '-4deg' },
    { x: '10%', y: '2%', r: '5deg' },
];

// One accent per shelf slot so each spine reads as its own binder
const ACCENTS = ['#3b8bff', '#b98cff', '#3fd3a6', '#ffb547'];

export default function ProjectFolder({ title, projects, index, active, opening, onHover, onActivate, onOpen, onLeaving, onOpened }) {
    const count = String(projects.length).padStart(2, '0');

    // The folder's own exit animation (not a paper's) drives the sequence:
    // start → hand "active" to a neighbour so both slots resize together,
    // end   → the folder is gone, show its cards.
    const isOwnExit = e => e.target === e.currentTarget && e.animationName === 'folderOut';
    const handleAnimationStart = e => { if (isOwnExit(e)) onLeaving(); };
    const handleAnimationEnd = e => { if (isOwnExit(e)) onOpened(); };

    // Shelved → pull it out first; already out → open it.
    // (On touch, focus activates right before this click, but `active` here is
    // still the pre-tap value, so the first tap only slides it out.)
    const handleClick = () => {
        if (active) onOpen();
        else onActivate();
    };

    return (
        <button
            type="button"
            className={`folder${active ? ' is-active' : ''}${opening ? ' is-opening' : ''}`}
            style={{ '--n': index, '--accent': ACCENTS[index % ACCENTS.length] }}
            onClick={handleClick}
            onMouseEnter={onHover}
            onFocus={onActivate}
            onAnimationStart={handleAnimationStart}
            onAnimationEnd={handleAnimationEnd}
            aria-label={active ? `Open ${title} folder` : `Show ${title} folder`}
            aria-expanded={opening}
            disabled={opening}
        >
            {/* What you see while it's standing on the shelf */}
            <span className="folder-spine" aria-hidden="true">
                <span className="spine-ring"></span>
                <span className="spine-label">
                    <span className="spine-title">{title}</span>
                </span>
                <span className="spine-count">{count}</span>
            </span>

            {/* What turns into view when it's pulled out */}
            <span className="folder-face">
                <span className="folder-back"></span>

                <span className="folder-papers">
                    {projects.map((project, i) => {
                        const pose = PAPER_POSES[i % PAPER_POSES.length];
                        return (
                            <span
                                key={project.title}
                                className="folder-paper"
                                style={{ '--x': pose.x, '--y': pose.y, '--r': pose.r, '--i': i }}
                            >
                                <img src={project.images[0]} alt="" />
                            </span>
                        );
                    })}
                </span>

                <span className="folder-front">
                    <span className="folder-count">{count}</span>
                    <span className="folder-title">{title}</span>
                    <span className="folder-hint">
                        Click to open <i className="fa-solid fa-arrow-up-right"></i>
                    </span>
                </span>
            </span>

            {/* Soft glow on the plank under the pulled-out folder */}
            <span className="folder-glow" aria-hidden="true"></span>
        </button>
    );
}
