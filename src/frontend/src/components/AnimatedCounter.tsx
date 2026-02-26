import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export function AnimatedCounter({
  end,
  duration = 2000,
  prefix = "",
  suffix = "",
  decimals = 0,
  className = "",
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const startTimeRef = useRef<number | null>(null);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * end);

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(animate);
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isVisible, end, duration]);

  const formatted = count.toFixed(decimals);

  return (
    <span ref={ref} className={className}>
      {prefix}{formatted}{suffix}
    </span>
  );
}

interface LiveCounterProps {
  className?: string;
}

export function LiveCorruptionCounter({ className = "" }: LiveCounterProps) {
  const [amount, setAmount] = useState(0);
  const startRef = useRef<number>(Date.now());

  useEffect(() => {
    // ₹15 Lakh Crore per year = ₹1,500,000,000,000 / (365 * 24 * 3600)
    const perSecond = 1500000000000 / (365 * 24 * 3600);

    const interval = setInterval(() => {
      const elapsed = (Date.now() - startRef.current) / 1000;
      setAmount(elapsed * perSecond);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const formatAmount = (n: number) => {
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Crore`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(2)} Lakh`;
    return `₹${Math.floor(n).toLocaleString("en-IN")}`;
  };

  return (
    <span className={`font-mono ${className}`}>
      {formatAmount(amount)}
    </span>
  );
}
