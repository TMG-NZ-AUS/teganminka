import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EDUCATION_AND_HONORS, RESUME_POSITIONS } from '../data/minkaData';

export const ResumeSection: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const activeJob = RESUME_POSITIONS[selectedIdx];

  return (
    <section
      id="resume"
      className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 py-28 sm:py-36 border-t"
      style={{ borderColor: 'var(--majorelle-hairline)' }}
    >
      <h2 className="sr-only">Resume and Experience</h2>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Section Label */}
        <div className="lg:col-span-3 flex flex-col gap-2 pt-2">
          <div className="text-xs uppercase tracking-[0.22em] opacity-65">
            03 / Resume
          </div>
          <div className="text-xs font-light opacity-60">
            Experience &amp; Education
          </div>
        </div>

        {/* Right Interactive Split Resume Stage */}
        <div className="lg:col-span-9 flex flex-col gap-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start min-h-[300px]">
            {/* Vertical Role Index Stacked Down the Left (Solid Majorelle Blue Active Fill) */}
            <div className="md:col-span-4 flex flex-col gap-2">
              {RESUME_POSITIONS.map((pos, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={pos.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedIdx(idx)}
                    className="relative w-full text-left py-4 px-5 border cursor-pointer transition-all duration-200 flex flex-col gap-1 group"
                    style={{
                      borderColor: active
                        ? 'var(--majorelle)'
                        : 'var(--majorelle-hairline)',
                      color: active ? '#FFFFFF' : 'var(--majorelle)',
                      backgroundColor: 'transparent',
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="resume-role-active-bg"
                        className="absolute inset-0 -z-0"
                        style={{ backgroundColor: 'var(--majorelle)' }}
                        transition={{
                          type: 'spring',
                          stiffness: 400,
                          damping: 32,
                        }}
                      />
                    )}
                    <span
                      className="relative z-10 text-[11px] tracking-[0.18em] transition-opacity"
                      style={{ opacity: active ? 0.85 : 0.55 }}
                    >
                      {pos.indexLabel}
                    </span>
                    <span
                      className={`relative z-10 text-sm leading-snug ${
                        active ? 'font-medium' : 'font-normal group-hover:opacity-75'
                      }`}
                    >
                      {pos.shortNavLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Role Details on the Right */}
            <div className="md:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeJob.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col gap-7 pt-1"
                >
                  <div className="flex flex-col gap-3">
                    <div className="text-[11px] uppercase tracking-[0.18em] opacity-60">
                      {activeJob.sectorContext}
                    </div>
                    <h3
                      className="font-minka-display font-normal leading-[1.22]"
                      style={{ fontSize: 'clamp(1.45rem, 2.4vw, 2.05rem)' }}
                    >
                      {activeJob.roleTitle}
                    </h3>
                    <div className="text-xs uppercase tracking-[0.16em] opacity-55 pt-0.5">
                      {activeJob.period} · {activeJob.location}
                    </div>
                  </div>

                  <p className="text-sm sm:text-[15px] font-light leading-[1.85] opacity-90">
                    {activeJob.summary}
                  </p>

                  {activeJob.accomplishments.length > 0 && (
                    <ul className="flex flex-col gap-3.5 text-xs sm:text-[13.5px] font-light leading-[1.8] opacity-85 list-none p-0">
                      {activeJob.accomplishments.map((acc) => (
                        <li
                          key={acc}
                          className="pl-4 border-l"
                          style={{ borderColor: 'var(--majorelle-hairline)' }}
                        >
                          {acc}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="pt-3 flex items-center justify-between text-xs uppercase tracking-[0.18em] opacity-65">
                    <span>
                      Role {activeJob.indexLabel} of 0{RESUME_POSITIONS.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIdx(
                          (selectedIdx + 1) % RESUME_POSITIONS.length
                        )
                      }
                      className="underline underline-offset-4 bg-transparent border-0 p-0 cursor-pointer hover:opacity-100"
                      style={{ color: 'var(--majorelle)' }}
                    >
                      Next Role →
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Education & Academic Distinctions */}
          <div
            className="flex flex-col gap-6 pt-12 border-t"
            style={{ borderColor: 'var(--majorelle-hairline)' }}
          >
            <div className="text-xs uppercase tracking-[0.2em] opacity-60">
              Education &amp; Academic Distinctions
            </div>
            <div
              className="divide-y border-t border-b"
              style={{ borderColor: 'var(--majorelle-hairline)' }}
            >
              {EDUCATION_AND_HONORS.map((ed) => (
                <div
                  key={ed.title}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                  style={{ borderColor: 'var(--majorelle-hairline)' }}
                >
                  <div className="sm:col-span-3 text-xs uppercase tracking-[0.15em] opacity-60">
                    {ed.year}
                  </div>
                  <div className="sm:col-span-9 flex flex-col gap-1.5">
                    <div className="text-sm sm:text-base font-medium">
                      {ed.title} · <span className="font-light">{ed.institution}</span>
                    </div>
                    {ed.note && (
                      <div className="text-xs font-light leading-[1.7] opacity-75">
                        {ed.note}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
