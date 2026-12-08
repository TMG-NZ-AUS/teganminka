import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { WorkflowVariationsCanvas } from './WorkflowVariationsCanvas';
import { ResumeSection } from './ResumeSection';
import {
  ETHICS_AND_APPROACH,
  GENEALOGY_TIERS,
  MERGED_CAPABILITY_WORKFLOWS,
  PROFESSIONAL_REFERENCES,
  PROJECT_FIT_PILLARS,
  SUBSTACK_ESSAYS,
} from '../data/minkaData';

export const EditorialBody: React.FC = () => {
  const [selectedCapIdx, setSelectedCapIdx] = useState<number>(0);
  const [openEssayId, setOpenEssayId] = useState<string>(SUBSTACK_ESSAYS[0].id);
  const [showGenealogyTiers, setShowGenealogyTiers] = useState<boolean>(false);
  const [contactSent, setContactSent] = useState<boolean>(false);

  const activeCapability = MERGED_CAPABILITY_WORKFLOWS[selectedCapIdx];

  return (
    <div className="bg-white" style={{ color: 'var(--majorelle)' }}>
      {/* =================================================================== */}
      {/* 01 / ABOUT & ETHICS (GENEROUS AIRY GALLERY SPACING)                 */}
      {/* =================================================================== */}
      <section
        id="about"
        className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 py-28 sm:py-36 border-t"
        style={{ borderColor: 'var(--majorelle-hairline)' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-3 flex flex-col gap-2 pt-2">
            <div className="text-xs uppercase tracking-[0.22em] opacity-65">
              01 / About
            </div>
            <div className="text-xs font-light opacity-60">
              Tegan Minka Gawron · Melbourne
            </div>
          </div>

          {/* Explicit flex gap guarantees generous breathing space below the large display heading! */}
          <div className="lg:col-span-9 flex flex-col gap-14 sm:gap-16 lg:gap-20">
            <h2
              className="font-minka-display font-normal leading-[1.28] max-w-4xl"
              style={{ fontSize: 'clamp(1.8rem, 3.35vw, 2.9rem)' }}
            >
              I like to jump in the deep end, untangle complex operations, and turn messy everyday processes into clear, intuitive systems.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 text-sm sm:text-[15px] font-light leading-[1.88] opacity-85">
              <p>
                My background brings together operations and finance, automation and AI workflow design, and creative branding and web design, a mix that lets me untangle the technical mechanics and still care about how the finished work feels for both the client and the team. I hold a Bachelor of Business in Economics and Finance from RMIT University.
              </p>
              <p>
                Today, my work through MINKA focuses on Digital Operations and Process Architecture: designing automated workflows, empirical research pipelines, and intuitive digital systems. Rather than bolting new tools onto broken processes, I redesign the underlying workflow first, pairing clear logic with measured automation and human oversight.
              </p>
            </div>

            <div
              className="flex flex-col gap-8 pt-10 border-t"
              style={{ borderColor: 'var(--majorelle-hairline)' }}
            >
              <div className="text-xs uppercase tracking-[0.18em] opacity-60">
                AI Ethics
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
                {ETHICS_AND_APPROACH.map((item) => (
                  <div key={item.title} className="flex flex-col gap-3">
                    <div className="text-sm font-medium leading-snug">
                      {item.title}
                    </div>
                    <p className="text-xs sm:text-[13.5px] font-light leading-[1.8] opacity-80">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 02 / CAPABILITIES & LIVE WORKFLOW ARCHITECTURES (MERGED & VISUAL)   */}
      {/* =================================================================== */}
      <section
        id="focus"
        className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 py-28 sm:py-36 border-t"
        style={{ borderColor: 'var(--majorelle-hairline)' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-3 flex flex-col gap-2 pt-2">
            <div className="text-xs uppercase tracking-[0.22em] opacity-65">
              02 / Focus
            </div>
          </div>

          <div className="lg:col-span-9 flex flex-col gap-16 lg:gap-20">
            <h2
              className="font-minka-display font-normal leading-[1.28] max-w-4xl"
              style={{ fontSize: 'clamp(1.8rem, 3.35vw, 2.9rem)' }}
            >
              Practical systems for businesses outgrowing manual workarounds, regulatory friction, and disconnected tools.
            </h2>

            {/* Engagement Fit Overview */}
            <div className="flex flex-col gap-8">
              <div className="text-xs uppercase tracking-[0.18em] opacity-60">
                Where I Do My Best Work
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {PROJECT_FIT_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="pt-5 border-t flex flex-col gap-2.5"
                    style={{ borderColor: 'var(--majorelle-hairline)' }}
                  >
                    <div className="text-sm font-medium leading-snug">
                      {pillar.title}
                    </div>
                    <p className="text-xs sm:text-[13px] font-light leading-[1.8] opacity-80">
                      {pillar.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Merged Operational Problems + Compact Single-Row Pill Buttons Directly Above Animation */}
            <div className="flex flex-col gap-7">
              <div className="flex flex-col gap-4">
                <div className="text-xs uppercase tracking-[0.18em] opacity-60">
                  Operational Challenges &amp; Live Workflows
                </div>

                {/* Compact single-row pill buttons sitting right above the animation */}
                <div
                  role="tablist"
                  aria-label="Operational focus areas"
                  className="flex flex-wrap items-center gap-2.5 pt-1"
                >
                  {MERGED_CAPABILITY_WORKFLOWS.map((cap, idx) => {
                    const active = idx === selectedCapIdx;
                    return (
                      <button
                        key={cap.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedCapIdx(idx)}
                        className="relative px-4 py-2 rounded-full border text-xs tracking-wide cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 flex items-center gap-2"
                        style={{
                          borderColor: active
                            ? 'var(--majorelle)'
                            : 'rgba(8, 39, 206, 0.24)',
                          color: active ? '#FFFFFF' : 'var(--majorelle)',
                          backgroundColor: 'transparent',
                        }}
                      >
                        {active && (
                          <motion.span
                            layoutId="capability-pill-bg"
                            className="absolute inset-0 rounded-full -z-0"
                            style={{ backgroundColor: 'var(--majorelle)' }}
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 32,
                            }}
                          />
                        )}
                        <span
                          className="relative z-10 w-1.5 h-1.5 rounded-full"
                          style={{
                            backgroundColor: active
                              ? '#FFFFFF'
                              : 'var(--majorelle)',
                            opacity: active ? 1 : 0.45,
                          }}
                        />
                        <span className="relative z-10 font-medium whitespace-nowrap">
                          {cap.shortTab}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Interactive Animated Pipeline Directly Below the Buttons */}
              <WorkflowVariationsCanvas mode={activeCapability.mode} />

              {/* Domain Headline + Spacious Friction vs. System Redesign Columns */}
              <div className="flex flex-col gap-8 pt-2">
                <div className="flex flex-col gap-2">
                  <div className="text-[11px] uppercase tracking-[0.18em] opacity-60">
                    {activeCapability.domain}
                  </div>
                  <h3
                    className="font-minka-display font-normal leading-[1.28] max-w-3xl"
                    style={{ fontSize: 'clamp(1.4rem, 2.4vw, 2.05rem)' }}
                  >
                    {activeCapability.title}
                  </h3>
                </div>

                {/* Spacious Friction vs. System Redesign Columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 pt-2">
                  <div className="flex flex-col gap-2.5">
                    <div className="text-xs uppercase tracking-[0.16em] opacity-60">
                      Operational Friction
                    </div>
                    <p className="text-xs sm:text-[14px] font-light leading-[1.85] opacity-85">
                      {activeCapability.friction}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <div className="text-xs uppercase tracking-[0.16em] opacity-60">
                      System Redesign
                    </div>
                    <p className="text-xs sm:text-[14px] font-light leading-[1.85] opacity-90">
                      {activeCapability.redesign}
                    </p>
                  </div>
                </div>

                {/* Concrete Deliverables */}
                <div
                  className="pt-7 border-t flex flex-col gap-4"
                  style={{ borderColor: 'var(--majorelle-hairline)' }}
                >
                  <div className="text-xs uppercase tracking-[0.16em] opacity-60">
                    Typical Scope &amp; Deliverables
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2.5 text-xs sm:text-[13px] font-light leading-[1.7] opacity-85">
                    {activeCapability.deliverables.map((d) => (
                      <div key={d}>• {d}</div>
                    ))}
                  </div>
                </div>

                {/* Heritage Archive Tiers Drawer on Research & Synthesis */}
                {activeCapability.hasHeritageTiers && (
                  <div className="pt-2 flex flex-col gap-6">
                    <button
                      type="button"
                      aria-expanded={showGenealogyTiers}
                      onClick={() => setShowGenealogyTiers((v) => !v)}
                      className="self-start text-xs uppercase tracking-[0.18em] underline underline-offset-4 bg-transparent border-0 p-0 cursor-pointer hover:opacity-70"
                      style={{ color: 'var(--majorelle)' }}
                    >
                      {showGenealogyTiers
                        ? 'Close Bespoke Heritage Archive Tiers'
                        : 'View Sister Venture: Bespoke Heritage Archive Tiers'}
                    </button>

                    {showGenealogyTiers && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {GENEALOGY_TIERS.map((tier) => (
                          <div
                            key={tier.id}
                            className="p-6 border flex flex-col gap-3.5"
                            style={{ borderColor: 'var(--majorelle-hairline)' }}
                          >
                            <div>
                              <div className="text-[11px] uppercase tracking-[0.16em] opacity-60">
                                {tier.tierNumber}
                              </div>
                              <div className="font-minka-display text-lg uppercase mt-1">
                                {tier.name}
                              </div>
                            </div>
                            <div className="flex flex-col gap-1 text-xs font-light opacity-85">
                              <span className="text-[10px] uppercase tracking-[0.14em] opacity-60">
                                Archival Scope
                              </span>
                              <span>{tier.researchLevel}</span>
                            </div>
                            <div className="flex flex-col gap-1 text-xs font-light opacity-85">
                              <span className="text-[10px] uppercase tracking-[0.14em] opacity-60">
                                Privacy &amp; Access
                              </span>
                              <span>{tier.dataAccess}</span>
                            </div>
                            <div
                              className="text-xs font-light leading-[1.7] opacity-75 pt-3 border-t"
                              style={{ borderColor: 'var(--majorelle-hairline)' }}
                            >
                              {tier.features}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 03 / RESUME                                                         */}
      {/* =================================================================== */}
      <ResumeSection />

      {/* =================================================================== */}
      {/* 04 / PROFESSIONAL & ACADEMIC REFERENCES                             */}
      {/* =================================================================== */}
      <section
        id="references"
        className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 py-28 sm:py-36 border-t"
        style={{ borderColor: 'var(--majorelle-hairline)' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-3 flex flex-col gap-2 pt-2">
            <div className="text-xs uppercase tracking-[0.22em] opacity-65">
              04 / References
            </div>
            <div className="text-xs font-light opacity-60">
              Colleagues &amp; Mentors
            </div>
          </div>

          <div className="lg:col-span-9 flex flex-col gap-14 lg:gap-16">
            <h2
              className="font-minka-display font-normal leading-[1.28] max-w-4xl"
              style={{ fontSize: 'clamp(1.8rem, 3.35vw, 2.9rem)' }}
            >
              Notes from colleagues and academic mentors.
            </h2>

            <div
              className="divide-y border-t border-b"
              style={{ borderColor: 'var(--majorelle-hairline)' }}
            >
              {PROFESSIONAL_REFERENCES.map((refItem) => (
                <div
                  key={refItem.id}
                  className="py-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
                  style={{ borderColor: 'var(--majorelle-hairline)' }}
                >
                  <div className="md:col-span-4 flex flex-col gap-1.5">
                    <div className="text-sm font-medium">{refItem.author}</div>
                    <div className="text-xs font-light opacity-85">
                      {refItem.credentials}
                    </div>
                    <div className="text-xs font-light opacity-70">
                      {refItem.affiliation}
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.14em] opacity-50 pt-2">
                      {refItem.relationship}
                    </div>
                  </div>

                  <div className="md:col-span-8">
                    <p className="text-sm font-light leading-[1.88] opacity-85">
                      {refItem.statement}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 05 / WRITING & RESEARCH                                             */}
      {/* =================================================================== */}
      <section
        id="writing"
        className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 py-28 sm:py-36 border-t"
        style={{ borderColor: 'var(--majorelle-hairline)' }}
      >
        <h2 className="sr-only">Writing and Research</h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-3 flex flex-col gap-2.5 pt-1">
            <div className="text-xs uppercase tracking-[0.22em] opacity-65">
              05 / Writing
            </div>
            <p className="text-xs font-light leading-[1.75] opacity-70">
              Essays and ongoing inquiry across methodology, health economics, and social policy.
            </p>
          </div>

          <div
            className="lg:col-span-9 divide-y border-t border-b"
            style={{ borderColor: 'var(--majorelle-hairline)' }}
          >
            {SUBSTACK_ESSAYS.map((essay) => {
              const active = openEssayId === essay.id;
              return (
                <div
                  key={essay.id}
                  style={{ borderColor: 'var(--majorelle-hairline)' }}
                >
                  <button
                    type="button"
                    aria-expanded={active}
                    onClick={() => setOpenEssayId(active ? '' : essay.id)}
                    className="w-full py-7 text-left flex flex-wrap items-baseline justify-between gap-4 bg-transparent border-0 cursor-pointer hover:opacity-75 transition-opacity"
                    style={{ color: 'var(--majorelle)' }}
                  >
                    <span className="font-editorial-serif text-xl sm:text-2xl font-normal">
                      {essay.title}
                    </span>
                    <span className="text-xs uppercase tracking-[0.16em] opacity-60">
                      {essay.category}
                    </span>
                  </button>

                  {active && (
                    <div className="pb-8 flex flex-col gap-3 max-w-2xl">
                      <p className="text-sm font-light leading-[1.85] opacity-85">
                        {essay.thesis}
                      </p>
                      <div className="text-xs uppercase tracking-[0.16em] opacity-60 pt-1">
                        {essay.status}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 06 / CONTACT                                                        */}
      {/* =================================================================== */}
      <section
        id="contact"
        className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 pt-28 pb-32 border-t"
        style={{ borderColor: 'var(--majorelle-hairline)' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-3 flex flex-col gap-2.5 pt-2">
            <div className="text-xs uppercase tracking-[0.22em] opacity-65">
              06 / Contact
            </div>
            <p className="text-xs font-light leading-[1.75] opacity-70">
              I’m available for advisory briefs, operational reviews, or systems leadership roles.
            </p>
          </div>

          <div className="lg:col-span-9 flex flex-col gap-12 max-w-xl">
            <h2
              className="font-minka-display font-normal leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.8rem)' }}
            >
              Get in touch.
            </h2>

            {contactSent ? (
              <p className="text-sm font-light leading-[1.8] opacity-85">
                Thanks for reaching out — I’ll be in touch shortly.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSent(true);
                }}
                className="flex flex-col gap-7"
              >
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Name"
                    className="w-full py-3.5 bg-transparent border-0 border-b text-sm font-light focus:outline-none focus:border-[#0827CE] placeholder:opacity-50"
                    style={{
                      borderColor: 'var(--majorelle-hairline)',
                      color: 'var(--majorelle)',
                    }}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="Email"
                    className="w-full py-3.5 bg-transparent border-0 border-b text-sm font-light focus:outline-none focus:border-[#0827CE] placeholder:opacity-50"
                    style={{
                      borderColor: 'var(--majorelle-hairline)',
                      color: 'var(--majorelle)',
                    }}
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    Project details
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    required
                    placeholder="Tell me a little about your organisation or project"
                    className="w-full py-3.5 bg-transparent border-0 border-b text-sm font-light focus:outline-none focus:border-[#0827CE] resize-none placeholder:opacity-50"
                    style={{
                      borderColor: 'var(--majorelle-hairline)',
                      color: 'var(--majorelle)',
                    }}
                  />
                </div>
                <button
                  type="submit"
                  className="self-start px-8 py-3.5 text-xs uppercase tracking-[0.2em] border bg-transparent hover:bg-[#0827CE] hover:text-white transition-colors cursor-pointer"
                  style={{
                    borderColor: 'var(--majorelle)',
                    color: 'var(--majorelle)',
                  }}
                >
                  Send Message
                </button>
              </form>
            )}

            <footer className="pt-14 flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.18em] opacity-55">
              <span>MINKA · Tegan Minka Gawron · Melbourne</span>
              <a
                href="https://www.linkedin.com/in/tegangawron/"
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline hover:underline"
                style={{ color: 'var(--majorelle)' }}
              >
                LinkedIn ↗
              </a>
            </footer>
          </div>
        </div>
      </section>
    </div>
  );
};
