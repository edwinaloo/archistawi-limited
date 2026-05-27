'use client';

import React, { useEffect, useRef, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  delay?: 0 | 1 | 2 | 3 | 4;
  className?: string;
  tag?: keyof React.JSX.IntrinsicElements;
}

export default function ScrollReveal({ children, delay = 0, className = '', tag: Tag = 'div' }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.14 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const delayClass = delay ? `d${delay}` : '';
  const cls = ['reveal', delayClass, className].filter(Boolean).join(' ');

  // @ts-expect-error dynamic tag
  return <Tag ref={ref} className={cls}>{children}</Tag>;
}
