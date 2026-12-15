'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import MotionToggle from './components/MotionToggle';
import ParticleCanvas from './components/ParticleCanvas';
import * as data from './data/portfolio-data';

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('investigate');
  const [openArtifact, setOpenArtifact] = useState<number | null>(null);
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).lenis) {
      lenisRef.current = (window as any).lenis;
      lenisRef.current?.init({
        direction: 'vertical',
        duration: 1.2,
        easing: 'ease-out',
        latency: 0.1,
        multiplier: 1,
        smooth: true,
      });
    }

    return () => {
      if (lenisRef.current) {
        lenisRef.current.destroy();
      }
    };
  }, []);

  const tab = data.dfirTabs.find((t) => t.id === activeTab) || data.dfirTabs[0];

  return (
    <div className="min-h-screen bg-[#050505] text-[#F3F1ED] selection:bg-[#D4A373]/30 selection:text-[#050505] overflow-x-hidden">
      <ScrollProgress />

      <Navbar />

      <main>
        {/* ============ 00 / PRESENCE — Hero ============ */}
        <section id="home" className="relative flex flex-col justify-between pt-20 pb-8 px-6 overflow-hidden reveal">
          <div className="absolute inset-0 pointer-events-none z-0">
            <ParticleCanvas />
          </div>

          <div className="absolute top-0 right-0 w-[60%] h-[80%] bg-[#D4A373]/10 blur-[120px] rounded-full animate-float-slow pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-[50%] h-[50%] bg-[#D4A373]/5 blur-[100px] animate-float-slower pointer-events-none" />

          {/* Main Hero Grid: Vertically centered & aligned */}
          <div className="max-w-7xl w-full mx-auto grid lg:grid-cols-[1.35fr_1fr] gap-10 items-center relative z-10 pt-4 pb-6">
            {/* Left: text + buttons */}
            <div className="space-y-8">
              <h1 className="text-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.04] text-[#F3F1ED]">
                Digital Forensics & Cybersecurity Specialist
              </h1>

              <p className="text-lg text-[#8A8D93] leading-relaxed max-w-xl">
                Deepak Goud — M.Sc. Cyber Security & Forensics, Pune
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="#projects"
                  className="bg-[#F3F1ED] text-[#050505] px-8 py-3.5 rounded-full font-mono-xs font-bold flex items-center gap-2 hover:scale-[1.02] active:scale-[0.96] transition-all"
                >
                  Explore Projects <span>→</span>
                </a>
                <a
                  href="/resume.pdf"
                  className="px-8 py-3.5 rounded-full border border-[#1a1c1e] text-[#F3F1ED] font-mono-xs flex items-center gap-2 hover:bg-[#0B0C0E] transition-all"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Download CV
                </a>
              </div>
            </div>

            {/* Right: borderless transparent cutout portrait */}<div className="hidden lg:flex justify-end items-end pointer-events-none select-none"><div className="relative w-full max-w-[440px] aspect-[4/5]"><Image src="/deepak-cutout.png" alt="Deepak Goud" fill sizes="(max-width: 1024px) 100vw, 440px" className="object-contain object-bottom drop-shadow-[0_0_28px_rgba(212,163,115,0.14)]" style={{ maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)' }} priority /></div></div>
          </div>

          {/* Bottom Status Bar */}
          <div className="max-w-7xl w-full mx-auto pt-6 flex items-center justify-between font-mono-xs border-t border-[#1a1c1e] relative z-10">
            <div className="text-[#F3F1ED]/80">
              AVAILABLE FOR OPPORTUNITIES · PUNE, INDIA · INTEGRITY_VERIFIED
            </div>
          </div>
        </section>

        {/* ============ Domain Focus Strip ============ */}
        <section className="py-20 px-6 border-b border-[#1a1c1e]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 font-mono-xs">
            {[
              { num: 'I /', title: 'Digital Investigations & DFIR', desc: 'Chain of custody, evidence integrity, timeline reconstruction' },
              { num: 'II /', title: 'Malware & Threat Analysis', desc: 'URL/file scanning, threat intelligence, behavioural detection' },
              { num: 'III /', title: 'Security Engineering', desc: 'Secure authentication, application security, backend hardening' },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative p-6 rounded-xl border border-[#1a1c1e] bg-[#0B0C0E]/50 hover:border-[#D4A373]/40 transition-all"
              >
                <span className="text-[#D4A373]">{item.num}</span>
                <h3 className="text-[#F3F1ED] font-display text-lg mt-2 mb-2 font-bold">{item.title}</h3>
                <p className="text-[#8A8D93] text-sm">{item.desc}</p>
                <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#D4A373] transition-all group-hover:w-full duration-500" />
              </div>
            ))}
          </div>
        </section>

        {/* ============ 01 / ABOUT & FOCUS ============ */}
        <section id="about" className="py-28 px-6 reveal reveal-1">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="text-[#D4A373] font-mono-xs font-bold uppercase tracking-[0.14em]">01</div>
              <h2 className="text-display text-4xl md:text-5xl font-bold leading-tight">
                Understanding how systems break — and how to{' '}
                <span className="font-serif-italic text-[#D4A373]">defend them.</span>
              </h2>
              <p className="text-lg text-[#8A8D93] leading-relaxed mt-4 whitespace-pre-line">
                {data.about.content}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {data.about.interests.map((interest, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 rounded-full border border-[#1a1c1e] text-xs font-mono-xs hover:bg-[#0B0C0E] hover:border-[#D4A373]/40 transition-all"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="relative h-[600px] w-full rounded-2xl overflow-hidden border border-[#1a1c1e] bg-[#0B0C0E]/50">
                <Image
                  src={tab.image || "/investigate.png"}
                  alt={tab.label}
                  fill
                  className="object-cover opacity-100 brightness-110 contrast-105 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/75 via-transparent to-transparent" />
                <div className="absolute inset-0 opacity-[0.08]" style={{
                  backgroundImage:
                    'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }} />

                <div className="absolute bottom-0 left-0 right-0 p-6 z-10 bg-gradient-to-t from-[#050505]/80 via-[#050505]/30 to-transparent">
                  <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                    {data.dfirTabs.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setActiveTab(t.id)}
                        className={`border border-[#1a1c1e] rounded bg-[#0B0C0E]/50 px-4 py-2 text-[10px] font-mono uppercase tracking-[0.14em] transition-all ${activeTab === t.id ? 'bg-[#D4A373] text-[#050505] border-[#D4A373]' : 'text-[#8A8D93] hover:text-[#F3F1ED] hover:border-[#D4A373]/40'}`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="absolute inset-0 p-6 flex flex-col">
                  {data.dfirTabs.map((t) => (
                    <div
                      key={t.id}
                      className={`hidden ${activeTab === t.id ? 'block flex flex-col' : ''} h-full`}
                    >
                      <div className="flex items-end justify-between mb-8">
                        <div className="space-y-2">
                          <span className="text-[#D4A373] font-mono-xs uppercase tracking-[0.14em]">{t.caption}</span>
                          <h3 className="text-display text-2xl font-bold text-[#F3F1ED]">{t.label}</h3>
                        </div>
                        <div className="w-10 h-10 rounded-full border border-[#1a1c1e] bg-[#050505]/50 flex items-center justify-center">
                          <span className="font-mono-xs text-[#D4A373]">{t.id.charAt(0)}</span>
                        </div>
                      </div>

                      <div className="space-y-1 mb-8">
                        {t.telemetry.map((line, i) => (
                          <div key={i} className="text-[10px] text-[#8A8D93] font-mono">
                            <span className="text-[#D4A373]">▸</span> {line}
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        {t.breakdown.map((item, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <span className="w-1 h-1 bg-[#D4A373] rounded-full mt-1 shrink-0" />
                            <span className="text-xs text-[#8A8D93] leading-relaxed">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 02 / FORENSIC METHODOLOGY ============ */}
        <section id="forensics" className="py-28 px-6 bg-[#0B0C0E] border-y border-[#1a1c1e] reveal reveal-2">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
              <div className="text-[#D4A373] font-mono-xs font-bold uppercase tracking-[0.14em]">02</div>
              <h2 className="text-display text-3xl md:text-4xl font-bold leading-tight">
                Forensic Investigation Methodology
              </h2>
              <p className="text-[#8A8D93] text-lg">{data.forensicWorkflow.description}</p>
            </div>

            <div className="relative">
              <div className="hidden lg:block absolute inset-y-0 left-1/3 w-px bg-[#1a1c1e] pointer-events-none" />
              <div className="hidden lg:block absolute inset-y-0 left-2/3 w-px bg-[#1a1c1e] pointer-events-none" />
              <div className="relative z-10 grid md:grid-cols-3 gap-8">
                {data.forensicWorkflow.steps.map((step) => (
                  <div key={step.step} className="space-y-4 cursor-pointer group" onClick={() => setOpenArtifact(step.step)}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#1a1c1e] border border-[#D4A373]/30 flex items-center justify-center hover:border-[#D4A373] transition-all">
                        <span className="font-mono-xs text-[#D4A373] font-bold">0{step.step}</span>
                      </div>
                      <h3 className="text-[#F3F1ED] font-display text-xl font-bold">{step.title}</h3>
                    </div>
                    <p className="text-[#8A8D93] text-sm leading-relaxed">{step.description}</p>
                    <div className="flex gap-2">
                      {step.step === 1 && <span className="text-[10px] px-2 py-1 bg-[#1a1c1e] rounded text-[#8A8D93]">Chain of custody</span>}
                      {step.step === 2 && <span className="text-[10px] px-2 py-1 bg-[#1a1c1e] rounded text-[#8A8D93]">MD5</span>}
                      {step.step === 3 && <span className="text-[10px] px-2 py-1 bg-[#1a1c1e] rounded text-[#8A8D93]">ExifTool</span>}
                      {step.step === 4 && <span className="text-[10px] px-2 py-1 bg-[#1a1c1e] rounded text-[#8A8D93]">GPS/Timestamp</span>}
                      {step.step === 5 && <span className="text-[10px] px-2 py-1 bg-[#1a1c1e] rounded text-[#8A8D93]">Forensic report</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {openArtifact && (
              <div className="mt-16">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#D4A373]" />
                    <span className="font-mono-xs font-bold text-[#D4A373] uppercase tracking-[0.14em]">Sample Forensic Artifact</span>
                  </div>
                  <button
                    onClick={() => setOpenArtifact(null)}
                    className="text-xs font-mono text-[#8A8D93] hover:text-[#F3F1ED] underline underline-offset-2"
                  >
                    Close
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-[#1a1c1e]" />
                  <div className="relative bg-[#0B0C0E]/40 border border-[#1a1c1e] border-radius-8 p-16 font-mono text-[10px] leading-relaxed text-[#F3F1ED] overflow-x-auto rounded-xl">
                    <div className="text-[#D4A373] text-[9px] font-bold uppercase tracking-[0.14em] mb-4">
                      Case DF-2026-0447 · Step 0{openArtifact}
                    </div>
                    {data.forensicArtifacts[openArtifact as keyof typeof data.forensicArtifacts]?.lines.map((line, i) => (
                      <div key={i} className="whitespace-pre-wrap mb-2">
                        {line.includes('✓') || line.includes('MATCH') ? (
                          <span className="text-[#34D399]">{line}</span>
                        ) : line.startsWith('$ ') ? (
                          <span className="text-[#FF6B6B]">{line}</span>
                        ) : line.includes(':') ? (
                          <>
                            <span className="text-[#D4A373]">{line.split(':')[0]}:</span>{line.slice(line.indexOf(':') + 1)}
                          </>
                        ) : (
                          line
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ============ 03 / SELECTED WORK ============ */}
        <section id="projects" className="py-28 px-6 reveal reveal-3">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div className="space-y-4">
                <div className="text-[#FF6B6B] font-mono-xs font-bold uppercase tracking-[0.14em]">03</div>
                <h2 className="text-display text-3xl md:text-4xl font-bold leading-tight">Selected Work</h2>
              </div>
              <a href={data.personalInfo.github} target="_blank" rel="noreferrer" className="text-[#8A8D93] hover:text-[#F3F1ED] flex items-center gap-2 text-xs font-mono-xs">
                View all on GitHub <span>↗</span>
              </a>
            </div>

            <div className="space-y-14">
              {data.featuredProjects.map((project, idx) => (
                <div key={idx} className="relative p-0 rounded-2xl border border-[#1a1c1e] bg-[#0B0C0E]/40 hover:border-[#D4A373]/30 transition-all overflow-hidden">
                  <div className="grid lg:grid-cols-2 gap-0">
                    <div className="p-8 lg:p-10">
                      <div className="flex justify-between items-start gap-4 mb-6">
                        <div className="space-y-1.5">
                          <span className="text-[#FF6B6B] font-mono-xs font-bold uppercase tracking-[0.14em]">
                            {project.projectType || project.type}
                          </span>
                          <h3 className="text-2xl font-display font-bold">{project.title}</h3>
                          <p className="text-[#8A8D93] text-sm">{project.type}</p>
                        </div>
                        <div className="flex gap-3 shrink-0">
                          {project.liveLink && (
                            <a href={project.liveLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 p-3 rounded border border-[#1a1c1e] hover:bg-[#0B0C0E] transition-all text-xs font-mono-xs">
                              Live Preview <span className="text-[10px]">↗</span>
                            </a>
                          )}
                          {project.githubLink && (
                            <a href={project.githubLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 p-3 rounded border border-[#1a1c1e] hover:bg-[#0B0C0E] transition-all text-xs font-mono-xs">
                              GitHub Source <span className="text-[10px]">↗</span>
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="mb-6">
                        <div className="flex items-center gap-2">
                          <span className="w-1 h-1 bg-[#D4A373] rounded-full shrink-0" />
                          <span className="text-[10px] font-mono-xs text-[#8A8D93]">
                            {data.projectArchitectures[project.title] || 'Architecture: Input → Processing → Output'}
                          </span>
                        </div>
                      </div>

                      <p className="text-[#F3F1ED] leading-relaxed mb-6">{project.description}</p>

                      <div className="flex flex-wrap gap-3 mb-6">
                        {project.technology?.map((tech, i) => (
                          <span key={i} className="text-[10px] px-2.5 py-1 bg-[#1a1c1e] rounded border border-[#1a1c1e] text-[#8A8D93] font-mono-xs uppercase tracking-wide">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="border-t border-[#1a1c1e] pt-6">
                        <ul className="space-y-2">
                          {(project.highlights || []).slice(0, 4).map((item, i) => (
                            <li key={i} className="text-sm text-[#8A8D93] flex items-start gap-3">
                              <span className="w-1 h-1 bg-[#34D399] rounded-full mt-1.5 shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="project-preview relative overflow-hidden">{(project as { image?: string }).image ? (<div className="absolute inset-x-0 top-8 bottom-0"><Image src={(project as { image?: string }).image!} alt={`${project.title} preview`} fill className="object-contain object-center p-2" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} /></div>) : (<div className="absolute inset-0 flex items-center justify-center"><div className="text-center opacity-50"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-3 text-[#D4A373]"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><path d="M21 9v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/></svg><p className="text-base font-display font-bold text-[#F3F1ED] tracking-tight px-6">{project.title}</p><p className="text-[10px] font-mono-xs text-[#D4A373] uppercase tracking-wider mt-1.5">{project.type}</p></div></div>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 03B / WEB DEVELOPMENT ============ */}<section id="web-dev" className="py-28 px-6 border-t border-[#1a1c1e] reveal reveal-3"><div className="max-w-7xl mx-auto"><div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"><div className="space-y-4"><div className="text-[#D4A373] font-mono-xs font-bold uppercase tracking-[0.14em]">03.5 / WEB & APP DEVELOPMENT</div><h2 className="text-display text-3xl md:text-4xl font-bold leading-tight">Web &amp; Android Development</h2></div><p className="text-sm text-[#8A8D93] max-w-md">Full-stack web platforms and native Android applications engineered with Next.js, TypeScript, Java/Kotlin, and security-first architectures.</p></div><div className="space-y-14">{((data as { webDevProjects?: typeof data.featuredProjects }).webDevProjects || []).map((project, idx) => (<div key={idx} className="relative p-0 rounded-2xl border border-[#1a1c1e] bg-[#0B0C0E]/40 hover:border-[#D4A373]/30 transition-all overflow-hidden"><div className="grid lg:grid-cols-2 gap-0"><div className="p-8 lg:p-10"><div className="flex justify-between items-start gap-4 mb-6"><div className="space-y-1.5"><span className="text-[#D4A373] font-mono-xs font-bold uppercase tracking-[0.14em]">{project.projectType || project.type}</span><h3 className="text-2xl font-display font-bold">{project.title}</h3><p className="text-[#8A8D93] text-sm">{project.type}</p></div><div className="flex gap-3 shrink-0">{project.liveLink && (<a href={project.liveLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 p-3 rounded border border-[#1a1c1e] hover:bg-[#0B0C0E] transition-all text-xs font-mono-xs">Live Preview <span className="text-[10px]">↗</span></a>)}{project.githubLink && (<a href={project.githubLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 p-3 rounded border border-[#1a1c1e] hover:bg-[#0B0C0E] transition-all text-xs font-mono-xs">GitHub Source <span className="text-[10px]">↗</span></a>)}</div></div><p className="text-[#F3F1ED] leading-relaxed mb-6">{project.description}</p><div className="flex flex-wrap gap-3 mb-6">{project.technology?.map((tech, i) => (<span key={i} className="text-[10px] px-2.5 py-1 bg-[#1a1c1e] rounded border border-[#1a1c1e] text-[#8A8D93] font-mono-xs uppercase tracking-wide">{tech}</span>))}</div><div className="border-t border-[#1a1c1e] pt-6"><ul className="space-y-2">{(project.highlights || []).slice(0, 4).map((item, i) => (<li key={i} className="text-sm text-[#8A8D93] flex items-start gap-3"><span className="w-1 h-1 bg-[#D4A373] rounded-full mt-1.5 shrink-0" />{item}</li>))}</ul></div></div><div className="project-preview relative overflow-hidden">{(project as { image?: string }).image ? (<div className="absolute inset-x-0 top-8 bottom-0"><Image src={(project as { image?: string }).image!} alt={`${project.title} preview`} fill className="object-contain object-center p-2" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} /></div>) : (<div className="absolute inset-0 flex items-center justify-center"><div className="text-center opacity-50"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-3 text-[#D4A373]"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><path d="M21 9v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/></svg><p className="text-base font-display font-bold text-[#F3F1ED] tracking-tight px-6">{project.title}</p><p className="text-[10px] font-mono-xs text-[#D4A373] uppercase tracking-wider mt-1.5">{project.type}</p></div></div>)}</div></div></div>))}</div></div></section>

        {/* ============ 04 / TECHNICAL CAPABILITIES ============ */}
        <section id="skills" className="py-28 px-6 border-b border-[#1a1c1e] reveal reveal-4">
          <div className="max-w-7xl mx-auto">
            <div className="space-y-8 mb-16">
              <div className="text-[#34D399] font-mono-xs font-bold uppercase tracking-[0.14em]">04</div>
              <h2 className="text-display text-3xl md:text-4xl font-bold leading-tight">Technical Capabilities</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {Object.entries(data.skills).map(([category, items], catIdx) => (
                <div key={catIdx} className="space-y-4">
                  <h3 className="font-display text-sm font-bold text-[#D4A373] tracking-tight">{category}</h3>
                  <div className="relative">
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-[#1a1c1e]" />
                    <div className="flex flex-wrap gap-2">
                      {items.map((skill, i) => (
                        <span key={i} className="px-3 py-1.5 bg-[#0B0C0E]/50 border border-[#1a1c1e] rounded text-xs font-mono-xs text-[#8A8D93] hover:border-[#D4A373]/50 hover:text-[#F3F1ED] transition-all">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 05 / CONTACT ============ */}
        <section id="contact" className="py-28 px-6 reveal reveal-5">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="text-[#D4A373] font-mono-xs font-bold uppercase tracking-[0.14em]">05</div>
              <h2 className="text-display text-4xl md:text-5xl font-bold leading-tight">
                Security starts with a{' '}
                <span className="font-serif-italic text-[#D4A373]">hello.</span>
              </h2>
              <p className="text-lg text-[#8A8D93] leading-relaxed">
                I'm open to opportunities in digital forensics, cybersecurity, and incident response.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  <div className="space-y-1">
                    <p className="text-sm font-mono-xs text-[#D4A373] font-bold uppercase tracking-[0.14em]">Email</p>
                    <div className="flex items-center gap-3">
                      <span className="text-[#F3F1ED] font-mono text-sm">{data.contact.email}</span>
                      <button
                        className="border border-[#1a1c1e] bg-transparent text-[#8A8D93] font-mono-xs px-3 py-1 rounded hover:bg-[#D4A373] hover:text-[#050505] transition-all"
                        onClick={() => {
                          navigator.clipboard.writeText(data.contact.email);
                        }}
                      >
                        Copy
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  <div className="space-y-1">
                    <p className="text-sm font-mono-xs text-[#D4A373] font-bold uppercase tracking-[0.14em]">Location</p>
                    <p className="text-[#F3F1ED] font-mono text-sm">{data.contact.location}</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <a href={data.personalInfo.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 p-4 rounded-xl border border-[#1a1c1e] hover:bg-[#0B0C0E] transition-all text-[#F3F1ED]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9" rx="2"/></svg>
                  <span>LinkedIn</span>
                </a>
                <a href={data.personalInfo.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 p-4 rounded-xl border border-[#1a1c1e] hover:bg-[#0B0C0E] transition-all text-[#F3F1ED]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg>
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <div className="bg-[#0B0C0E]/50 p-8 rounded-2xl border border-[#1a1c1e]">
              <h3 className="text-[#F3F1ED] font-display text-xl font-bold mb-6">Send Message</h3>
              <form className="space-y-5">
                <div>
                  <label className="block text-xs font-mono-xs text-[#8A8D93] mb-1 uppercase tracking-[0.14em]">Your Name</label>
                  <input type="text" required className="w-full bg-[#050505] border border-[#1a1c1e] rounded px-4 py-3 text-sm focus:border-[#D4A373] outline-none transition-all" placeholder="Enter your full name" />
                </div>
                <div>
                  <label className="block text-xs font-mono-xs text-[#8A8D93] mb-1 uppercase tracking-[0.14em]">Email</label>
                  <input type="email" required className="w-full bg-[#050505] border border-[#1a1c1e] rounded px-4 py-3 text-sm focus:border-[#D4A373] outline-none transition-all" placeholder="Enter your email address" />
                </div>
                <div>
                  <label className="block text-xs font-mono-xs text-[#8A8D93] mb-1 uppercase tracking-[0.14em]">Message</label>
                  <textarea rows={4} required className="w-full bg-[#050505] border border-[#1a1c1e] rounded px-4 py-3 text-sm focus:border-[#D4A373] outline-none transition-all resize-none" placeholder="Tell me about the opportunity..."></textarea>
                </div>
                <button type="submit" className="w-full py-3 bg-[#D4A373] text-[#050505] font-mono-xs font-bold uppercase tracking-[0.14em] hover:opacity-90 active:scale-[0.96] transition-all">
                  Send Message →
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-[#1a1c1e]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-bold tracking-tight">Deepak<span className="text-[#D4A373]">.Goud</span></span>
          </div>
          <p className="text-[10px] font-mono-xs text-[#8A8D93] text-center">
            &copy; {new Date().getFullYear()} Deepak Goud · Securing the digital frontier.
          </p>
          <div className="flex gap-3">
            <a href={data.personalInfo.github} target="_blank" rel="noreferrer" className="p-2 rounded border border-[#1a1c1e] hover:bg-[#D4A373] hover:text-[#050505] transition-all">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg>
            </a>
            <a href={data.personalInfo.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded border border-[#1a1c1e] hover:bg-[#D4A373] hover:text-[#050505] transition-all">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9" rx="2"/></svg>
            </a>
          </div>
        </div>
      </footer>

      <MotionToggle />
    </div>
  );
}
