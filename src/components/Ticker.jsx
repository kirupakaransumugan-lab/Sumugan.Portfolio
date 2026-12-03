import { useEffect, useRef } from 'react';
import { tickerItems } from '../data.js';

// Two crossed tapes: a solid white one in front, a ghost (outlined) one behind,
// running in opposite directions. Scrolling the page speeds them up, flips
// their direction when you scroll back up, and leans the letters with the
// scroll speed. Hovering slows them almost to a stop.

const BASE_SPEED = 55;   // px per second while the page is still
const BOOST = 0.35;      // extra speed per px/s of page scroll
const MAX_BOOST = 900;
const REPEAT = 4;        // copies of the list per half of the track

function Band({ variant, trackRef, hidden }) {
    // The track holds two identical halves; looping by exactly half its
    // width makes the seam invisible.
    const half = Array.from({ length: REPEAT }, () => tickerItems).flat();
    const items = [...half, ...half];

    return (
        <div className={`ticker-band ticker-band--${variant}`} aria-hidden={hidden || undefined}>
            <div className="ticker-track" ref={trackRef}>
                {items.map((item, i) => (
                    <span className="ticker-item" key={i} aria-hidden={i >= tickerItems.length || undefined}>
                        <i className={item.icon}></i>
                        {item.label}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default function Ticker() {
    const rootRef = useRef(null);
    const frontRef = useRef(null);
    const backRef = useRef(null);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const root = rootRef.current;
        const tracks = [frontRef.current, backRef.current];
        const offsets = [0, 0];
        let raf = 0;
        let last = 0;
        let lastY = window.scrollY;
        let velocity = 0;      // smoothed page scroll speed, px/s
        let dir = 1;           // last scroll direction
        let hover = 0;         // 0 → full speed, ~1 → nearly stopped
        let hoverTarget = 0;

        const tick = now => {
            const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
            last = now;

            // Ease toward the current scroll speed so bursts feel springy, not jumpy
            const y = window.scrollY;
            const target = dt > 0 ? (y - lastY) / dt : 0;
            lastY = y;
            velocity += (target - velocity) * Math.min(1, dt * 7);
            if (Math.abs(velocity) > 30) dir = Math.sign(velocity);

            hover += (hoverTarget - hover) * Math.min(1, dt * 5);

            const speed = (BASE_SPEED + Math.min(Math.abs(velocity) * BOOST, MAX_BOOST)) * (1 - hover);
            const skew = Math.max(-12, Math.min(12, velocity * 0.008));

            tracks.forEach((el, i) => {
                const half = el.scrollWidth / 2;
                if (!half) return;
                const sign = i === 0 ? dir : -dir; // tapes run opposite ways
                offsets[i] = (((offsets[i] + sign * speed * dt) % half) + half) % half;
                el.style.transform = `translate3d(${-offsets[i]}px,0,0)`;
                el.style.setProperty('--skew', `${i === 0 ? -skew : skew}deg`);
            });

            raf = requestAnimationFrame(tick);
        };

        // Only animate while the tapes are on screen
        const io = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(raf);
            if (entry.isIntersecting) {
                last = 0;
                lastY = window.scrollY;
                raf = requestAnimationFrame(tick);
            }
        });
        io.observe(root);

        const slow = () => { hoverTarget = 0.85; };
        const resume = () => { hoverTarget = 0; };
        root.addEventListener('mouseenter', slow);
        root.addEventListener('mouseleave', resume);

        return () => {
            cancelAnimationFrame(raf);
            io.disconnect();
            root.removeEventListener('mouseenter', slow);
            root.removeEventListener('mouseleave', resume);
        };
    }, []);

    return (
        <section className="ticker" ref={rootRef} aria-label="What I do">
            <Band variant="ghost" trackRef={backRef} hidden />
            <Band variant="solid" trackRef={frontRef} />
        </section>
    );
}
