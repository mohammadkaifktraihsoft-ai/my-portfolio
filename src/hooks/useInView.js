import { useEffect, useState } from "react";

export default function useInView(ref) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.15 }
    );

    if (ref.current) obs.observe(ref.current);

    return () => obs.disconnect();
  }, [ref]);

  return inView;
}