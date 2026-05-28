'use client';

import { useEffect, useRef } from 'react';
import katex from 'katex';

interface Props {
  text: string;
  className?: string;
  block?: boolean;
}

export default function LatexRenderer({ text, className = '', block = false }: Props) {
  const containerRef = useRef<HTMLSpanElement | HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;

    const parts = text.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g);
    el.innerHTML = '';

    parts.forEach(part => {
      if (part.startsWith('$$') && part.endsWith('$$')) {
        const math = part.slice(2, -2);
        const div = document.createElement('div');
        div.className = 'my-2';
        try {
          div.innerHTML = katex.renderToString(math, { displayMode: true, throwOnError: false });
        } catch {
          div.textContent = part;
        }
        el.appendChild(div);
      } else if (part.startsWith('$') && part.endsWith('$')) {
        const math = part.slice(1, -1);
        const span = document.createElement('span');
        try {
          span.innerHTML = katex.renderToString(math, { displayMode: false, throwOnError: false });
        } catch {
          span.textContent = part;
        }
        el.appendChild(span);
      } else {
        const lines = part.split('\n');
        lines.forEach((line, i) => {
          if (line) el.appendChild(document.createTextNode(line));
          if (i < lines.length - 1) el.appendChild(document.createElement('br'));
        });
      }
    });
  }, [text]);

  if (block) {
    return <div ref={containerRef as React.RefObject<HTMLDivElement>} className={className} />;
  }
  return <span ref={containerRef as React.RefObject<HTMLSpanElement>} className={className} />;
}
