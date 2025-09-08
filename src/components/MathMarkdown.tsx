'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

type Props = {
  children: string;
  className?: string;
};

export default function MathMarkdown({ children, className }: Props) {
  return (
    <div className={className}>
      <ReactMarkdown
        // Support inline $...$ and block $$...$$ math
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeKatex]}
        // Allow basic formatting; we're rendering trusted text from our API
        // If you ever allow user-generated markdown, add sanitization.
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
