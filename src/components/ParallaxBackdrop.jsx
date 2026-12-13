import { useEffect, useRef } from 'react';

export default function ParallaxBackdrop() {
  const orb1Ref = useRef(null);
  const orb2Ref = useRef(null);
  const orb3Ref = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const ring3Ref = useRef(null);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const slow = y * 0.08;
      const med = y * 0.14;
      const rev = y * -0.06;

      if (orb1Ref.current) orb1Ref.current.style.transform = `translate3d(0, ${slow.toFixed(1)}px, 0)`;
      if (orb2Ref.current) orb2Ref.current.style.transform = `translate3d(0, ${rev.toFixed(1)}px, 0)`;
      if (orb3Ref.current) orb3Ref.current.style.transform = `translate3d(0, ${(-slow * 0.7).toFixed(1)}px, 0)`;

      if (ring1Ref.current) {
        ring1Ref.current.style.transform = `translate3d(${(slow * 0.3).toFixed(1)}px, ${(slow * 0.45).toFixed(1)}px, 0) rotateX(62deg)`;
      }
      if (ring2Ref.current) {
        ring2Ref.current.style.transform = `translate3d(${(-med * 0.22).toFixed(1)}px, ${(rev * 0.4).toFixed(1)}px, 0) rotateX(58deg)`;
      }
      if (ring3Ref.current) {
        ring3Ref.current.style.transform = `translate3d(${(slow * 0.18).toFixed(1)}px, ${(-slow * 0.3).toFixed(1)}px, 0) rotateX(65deg)`;
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="parallax-layer" aria-hidden="true">
      <div ref={orb1Ref} className="ambient-orb ambient-orb--blue" />
      <div ref={orb2Ref} className="ambient-orb ambient-orb--pink" />
      <div ref={orb3Ref} className="ambient-orb ambient-orb--blue-deep" />

      <div ref={ring1Ref} className="neon-ring neon-ring--1" />
      <div ref={ring2Ref} className="neon-ring neon-ring--2" />
      <div ref={ring3Ref} className="neon-ring neon-ring--3" />
    </div>
  );
}
