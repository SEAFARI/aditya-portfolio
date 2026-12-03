'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, Github, Database } from 'lucide-react';

export interface ProjectItem {
  title: string;
  year: string;
  image?: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  badge?: string;
}

const projects: ProjectItem[] = [
  {
    title: 'HRMS Portal: Attendance & Leave Management System',
    year: '2026',
    description:
      'Built a role-based web application on a 3-table PostgreSQL schema using parameterized SQLAlchemy queries for automated time-tracking, break deductions, and single-transaction leave-balance updates upon HR approval. Created an HR dashboard powered by multi-table SQL joins that generates 30-day per-employee PDF reports with hours worked, estimated earnings, and charts, alongside AI-generated daily summaries using LangChain and Groq.',
    tags: [
      'Python',
      'Streamlit',
      'PostgreSQL',
      'Supabase',
      'SQLAlchemy',
      'LangChain',
      'Groq API',
    ],
    githubUrl: 'https://github.com/SEAFARI/HRMS-portal',
    liveUrl: 'https://hrms-app-nx7pwnxgx8x6ctibsue9yr.streamlit.app/',
    badge: 'Backend & PostgreSQL · 2026',
  },
  {
    title: 'Deployable AI System for Gallstone Disease Risk Assessment',
    year: '2025',
    image: '/projects/gallstone.png',
    description:
      'Built and Docker-containerized a Streamlit web application for real-time gallstone disease risk prediction based on peer-reviewed Elsevier research (85.9% accuracy), integrating SHAP and LIME to explain which features influenced individual model predictions.',
    tags: ['Python', 'Docker', 'Streamlit', 'Scikit-learn', 'SHAP', 'LIME'],
    githubUrl: 'https://github.com/SEAFARI/gallstone-risk-ai',
    liveUrl: 'https://huggingface.co/spaces/Seafari/gallstone-risk-ai',
    badge: 'Clinical Explainable AI · 2025',
  },
  {
    title: 'PharmacoGraph-3D: Interpretable Drug-Target Affinity Predictor',
    year: '2025',
    image: '/projects/pharmacograph.png',
    description:
      'Engineered an end-to-end Graph Neural Network (GCN) pipeline using PyTorch Geometric and RDKit to predict small molecule binding affinity. Deployed an interactive web app integrating GNNExplainer and py3Dmol to render 3D spatial heatmaps.',
    tags: ['PyTorch Geometric', 'RDKit', 'Streamlit', 'py3Dmol', 'XAI'],
    githubUrl: 'https://github.com/SEAFARI/PharmacoGraph-3D',
    liveUrl: 'https://pharmacograph-suxvsetk8axdzq5farzkwo.streamlit.app/',
    badge: 'Graph Neural Networks',
  },
];

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="scroll-mt-28">
      {/* Section Header */}
      <div className="flex items-baseline justify-between border-b border-white/10 pb-6 mb-12">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500 block mb-2">
            01 / Applied Engineering
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Featured Projects
          </h2>
        </div>
        <span className="font-mono text-xs text-zinc-500 tracking-wider">
          2025 — 2026
        </span>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
        {projects.map((project, index) => {
          const isThirdWide = index === 2;

          return (
            <article
              key={project.title}
              className={`group relative p-6 sm:p-8 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/25 hover:bg-white/[0.02] transition-all duration-300 flex flex-col justify-between ${
                isThirdWide ? 'lg:col-span-2 lg:grid lg:grid-cols-2 lg:gap-10 lg:items-center' : ''
              }`}
            >
              {/* Image or Architectural Preview */}
              <div
                className={`relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-white/10 bg-zinc-950 ${
                  isThirdWide ? 'mb-6 lg:mb-0' : 'mb-6'
                }`}
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes={isThirdWide ? '(max-width: 1024px) 100vw, 45vw' : '(max-width: 1024px) 100vw, 50vw'}
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                    priority={false}
                  />
                ) : (
                  <div className="absolute inset-0 pt-12 px-5 pb-4 sm:pt-12 sm:px-6 sm:pb-5 flex flex-col justify-between bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_60%),linear-gradient(to_bottom,#09090b,#000000)]">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                      <Database className="w-3.5 h-3.5 text-zinc-300 shrink-0" />
                      <span>3-Table Schema</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5 my-auto">
                      {['employees', 'attendance_logs', 'leave_requests'].map((table) => (
                        <div
                          key={table}
                          className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2 font-mono text-[10px] sm:text-[11px] text-zinc-300 truncate"
                        >
                          <span className="text-zinc-500 block text-[9px] uppercase mb-0.5">
                            PG Table
                          </span>
                          {table}
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400 border-t border-white/10 pt-3">
                      <span>SQLAlchemy · Multi-Table Joins</span>
                      <span>30-Day PDF + LangChain</span>
                    </div>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />
                {project.badge && (
                  <div className="absolute top-3 right-3 font-mono text-[11px] uppercase tracking-wider text-zinc-300 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15">
                    {project.badge}
                  </div>
                )}
              </div>

              {/* Details & Action Buttons */}
              <div className="flex flex-col justify-between h-full">
                <div>
                  {/* Title & Year */}
                  <div className="flex items-baseline justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-zinc-200 transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs text-zinc-500 shrink-0">
                      {project.year}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6 font-normal">
                    {project.description}
                  </p>

                  {/* Pill-shaped Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs text-zinc-300 border border-white/10 px-3 py-1 rounded-full bg-white/[0.03] group-hover:border-white/20 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Minimalist Action Buttons (GitHub & Live Demo) */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-300 hover:text-white border border-white/20 px-4 py-2.5 rounded-full hover:bg-white/[0.08] hover:border-white/40 transition-all"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-black bg-white hover:bg-zinc-200 px-4 py-2.5 rounded-full font-semibold transition-all shadow-sm"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-black" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
