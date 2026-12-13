import { useEffect, useRef, useState } from 'react';

function getLocalCenter(el, root) {
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  let cur = el;

  while (cur && cur !== root) {
    x += cur.offsetLeft;
    y += cur.offsetTop;
    cur = cur.offsetParent;
  }

  if (cur === root) {
    return { x, y };
  }

  const rootRect = root.getBoundingClientRect();
  const rect = el.getBoundingClientRect();
  return {
    x: rect.left - rootRect.left + rect.width / 2,
    y: rect.top - rootRect.top + rect.height / 2,
  };
}

/**
 * Computes a smooth winding cubic-Bezier SVG path connecting every milestone pin,
 * renders a multi-layered 3D extruded neon highway with isometric waypoint pedestals,
 * and drives the 3D roadster smoothly via refs without React scroll re-renders.
 */
export default function JourneyRoad({ containerRef, pinRefs, stopIds, expandedIds }) {
  const pathRef = useRef(null);
  const progressPathRef = useRef(null);
  const vehicleElRef = useRef(null);
  const totalLengthRef = useRef(0);

  const [roadGeometry, setRoadGeometry] = useState({
    width: 1160,
    height: 2400,
    d: '',
    points: [],
  });

  // Recompute 3D road path whenever layout resizes or milestone cards expand/collapse
  useEffect(() => {
    const computePath = () => {
      const container = containerRef.current;
      if (!container) return;

      const width = container.clientWidth;
      const height = container.scrollHeight;

      const points = stopIds
        .map((id) => {
          const el = pinRefs.current[id];
          if (!el) return null;
          return getLocalCenter(el, container);
        })
        .filter(Boolean);

      if (points.length < 2) return;

      const startPt = { x: points[0].x, y: Math.max(0, points[0].y - 68) };
      const endPt = {
        x: points[points.length - 1].x,
        y: Math.min(height, points[points.length - 1].y + 84),
      };

      const allPoints = [startPt, ...points, endPt];
      const isDesktop = width >= 980;
      const curveSwing = isDesktop ? Math.min(155, width * 0.13) : 30;

      let d = `M ${allPoints[0].x.toFixed(1)} ${allPoints[0].y.toFixed(1)}`;
      for (let i = 0; i < allPoints.length - 1; i += 1) {
        const p0 = allPoints[i];
        const p1 = allPoints[i + 1];
        const dy = p1.y - p0.y;
        const direction = i % 2 === 0 ? 1 : -1;
        const sway = i === 0 || i === allPoints.length - 2 ? curveSwing * 0.45 : curveSwing;

        const c1x = p0.x + direction * sway;
        const c1y = p0.y + dy * 0.36;
        const c2x = p1.x - direction * sway;
        const c2y = p1.y - dy * 0.36;

        d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
      }

      setRoadGeometry((prev) => {
        if (prev.width === width && prev.height === height && prev.d === d) {
          return prev;
        }
        return { width, height, d, points };
      });
    };

    const raf = requestAnimationFrame(computePath);
    const timer = setTimeout(computePath, 260);

    const observer = new ResizeObserver(() => {
      requestAnimationFrame(computePath);
    });
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    window.addEventListener('resize', computePath);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener('resize', computePath);
    };
  }, [containerRef, pinRefs, stopIds, expandedIds]);

  // Measure path length and drive vehicle position directly via DOM refs on rAF
  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl || !roadGeometry.d) return;

    const totalLength = pathEl.getTotalLength();
    totalLengthRef.current = totalLength;

    let ticking = false;

    const updateVehicle = () => {
      ticking = false;
      const container = containerRef.current;
      const activePath = pathRef.current;
      const vehicleEl = vehicleElRef.current;
      const len = totalLengthRef.current;
      if (!container || !activePath || !vehicleEl || !len) return;

      const rect = container.getBoundingClientRect();
      const viewportFocus = window.innerHeight * 0.46;
      const rawProgress = (viewportFocus - rect.top) / Math.max(1, rect.height - 140);
      const clamped = Math.min(1, Math.max(0, rawProgress));

      const dist = clamped * len;
      const pt = activePath.getPointAtLength(dist);
      const ahead = activePath.getPointAtLength(Math.min(len, dist + 6));
      const behind = activePath.getPointAtLength(Math.max(0, dist - 6));
      const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;

      vehicleEl.style.opacity = '1';
      vehicleEl.style.transform = `translate3d(${(pt.x - 32).toFixed(1)}px, ${(pt.y - 21).toFixed(1)}px, 0) rotate(${angle.toFixed(1)}deg)`;

      if (progressPathRef.current) {
        progressPathRef.current.style.strokeDasharray = `${dist.toFixed(1)} ${len.toFixed(1)}`;
      }
    };

    const scheduleUpdate = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateVehicle);
    };

    updateVehicle();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [containerRef, roadGeometry.d]);

  const { width, height, d, points } = roadGeometry;

  return (
    <>
      {d && (
        <svg
          className="journey-road-svg"
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="roadNeonCurb" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
            <linearGradient id="roadExtrudeWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="50%" stopColor="#311042" />
              <stop offset="100%" stopColor="#831843" />
            </linearGradient>
            <linearGradient id="roadDeckGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#090d1a" />
              <stop offset="50%" stopColor="#0e1326" />
              <stop offset="100%" stopColor="#080a14" />
            </linearGradient>
            <linearGradient id="roadProgressBeam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
            <radialGradient id="pedestalGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ec4899" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#3b82f6" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Deep 3D Floating Highway Cast Shadow (lightweight layered strokes) */}
          <path
            d={d}
            transform="translate(8, 26)"
            fill="none"
            stroke="rgba(0, 0, 0, 0.55)"
            strokeWidth="84"
            strokeLinecap="round"
          />
          <path
            d={d}
            transform="translate(6, 22)"
            fill="none"
            stroke="rgba(0, 0, 0, 0.72)"
            strokeWidth="70"
            strokeLinecap="round"
          />

          {/* Soft Outer Neon Halo (replaces expensive SVG blur filter) */}
          <path
            d={d}
            fill="none"
            stroke="url(#roadNeonCurb)"
            strokeWidth="76"
            strokeOpacity="0.18"
            strokeLinecap="round"
          />

          {/* 3D Extruded Highway Thickness / Side-Wall Stack */}
          <path
            d={d}
            transform="translate(0, 15)"
            fill="none"
            stroke="#060914"
            strokeWidth="66"
            strokeLinecap="round"
          />
          <path
            d={d}
            transform="translate(0, 10)"
            fill="none"
            stroke="url(#roadExtrudeWall)"
            strokeWidth="66"
            strokeOpacity="0.78"
            strokeLinecap="round"
          />
          <path
            d={d}
            transform="translate(0, 5)"
            fill="none"
            stroke="#0d1428"
            strokeWidth="66"
            strokeLinecap="round"
          />

          {/* Neon Blue & Pink 3D Outer Guardrail */}
          <path
            d={d}
            fill="none"
            stroke="url(#roadNeonCurb)"
            strokeWidth="64"
            strokeLinecap="round"
          />

          {/* Elevated Black Asphalt Top Deck */}
          <path
            ref={pathRef}
            d={d}
            fill="none"
            stroke="url(#roadDeckGrad)"
            strokeWidth="52"
            strokeLinecap="round"
          />

          {/* Inner Cyber Shoulder Markers */}
          <path
            d={d}
            fill="none"
            stroke="rgba(56, 189, 248, 0.25)"
            strokeWidth="44"
            strokeLinecap="round"
            strokeDasharray="2 20"
          />

          {/* Traversed Neon Energy Progress Beam */}
          <path
            ref={progressPathRef}
            d={d}
            fill="none"
            stroke="url(#roadProgressBeam)"
            strokeWidth="48"
            strokeOpacity="0.32"
            strokeLinecap="round"
            strokeDasharray="0 99999"
          />

          {/* Glowing Center Dashed Highway Line */}
          <path
            d={d}
            fill="none"
            stroke="rgba(244, 114, 182, 0.9)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="16 16"
          />

          {/* 3D Isometric Waypoint Pedestals Under Every Stop Pin */}
          {points.map((pt, idx) => {
            const isPink = idx % 2 === 1;
            const ringColor = isPink ? '#ec4899' : '#3b82f6';
            return (
              <g key={stopIds[idx] || idx} transform={`translate(${pt.x}, ${pt.y + 18})`}>
                <ellipse cx="0" cy="14" rx="56" ry="22" fill="url(#pedestalGlow)" />
                <ellipse
                  cx="0"
                  cy="10"
                  rx="48"
                  ry="18"
                  fill="#05070e"
                  stroke={ringColor}
                  strokeWidth="2.5"
                />
                <ellipse
                  cx="0"
                  cy="4"
                  rx="36"
                  ry="13"
                  fill="rgba(15, 23, 42, 0.92)"
                  stroke={isPink ? '#38bdf8' : '#f472b6'}
                  strokeWidth="1.8"
                  strokeDasharray="6 4"
                />
              </g>
            );
          })}
        </svg>
      )}

      <div className="road-vehicle-layer" aria-hidden="true">
        <div ref={vehicleElRef} className="road-vehicle" style={{ opacity: 0 }}>
          <svg viewBox="0 0 68 44" width="64" height="42">
            <defs>
              <linearGradient id="carBody" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="45%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
              <linearGradient id="carRoof" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </linearGradient>
            </defs>
            <polygon points="56,14 68,8 68,36 56,30" fill="rgba(56, 189, 248, 0.48)" />
            <polygon points="0,14 9,15 9,29 0,30" fill="rgba(236, 72, 153, 0.45)" />
            <rect x="14" y="3" width="12" height="6" rx="3" fill="#020617" stroke="#38bdf8" strokeWidth="1" />
            <rect x="40" y="3" width="12" height="6" rx="3" fill="#020617" stroke="#ec4899" strokeWidth="1" />
            <rect x="14" y="35" width="12" height="6" rx="3" fill="#020617" stroke="#38bdf8" strokeWidth="1" />
            <rect x="40" y="35" width="12" height="6" rx="3" fill="#020617" stroke="#ec4899" strokeWidth="1" />
            <rect x="8" y="8" width="50" height="28" rx="12" fill="url(#carBody)" stroke="#f472b6" strokeWidth="1.8" />
            <rect x="19" y="12" width="25" height="20" rx="7" fill="url(#carRoof)" stroke="#38bdf8" strokeWidth="1.2" />
            <path d="M 37 13 Q 46 14 46 22 Q 46 30 37 31 Z" fill="#38bdf8" opacity="0.78" />
            <circle cx="55" cy="15" r="2.5" fill="#bae6fd" />
            <circle cx="55" cy="29" r="2.5" fill="#bae6fd" />
            <rect x="8.5" y="13" width="3" height="5" rx="1" fill="#f472b6" />
            <rect x="8.5" y="26" width="3" height="5" rx="1" fill="#f472b6" />
          </svg>
        </div>
      </div>
    </>
  );
}
