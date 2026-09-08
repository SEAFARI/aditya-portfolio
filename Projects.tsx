'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, Github, ExternalLink, Sparkles } from 'lucide-react';

export interface ProjectItem {
  title: string;
  image: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  badge?: string;
}

const projects: ProjectItem[] = [
  {
    title: 'PharmacoGraph-3D: Interpretable Drug-Target Affinity Predictor',
    image: '/projects/pharmacograph.png',
    description:
      'Engineered an end-to-end Graph Neural Network (GCN) pipeline using PyTorch Geometric and RDKit to predict small molecule binding affinity. Deployed an interactive web app integrating GNNExplainer and py3Dmol to render 3D spatial heatmaps.',
    tags: ['PyTorch Geometric', 'RDKit', 'Streamlit', 'py3Dmol', 'XAI'],
    githubUrl: 'https://github.com/SEAFARI/PharmacoGraph-3D',
    liveUrl: 'https://pharmacograph-suxvsetk8axdzq5farzkwo.streamlit.app/',
    badge: 'Graph Neural Networks',
  },
  {
    title: 'Deployable AI System for Gallstone Disease Risk Assessment',
    image: '/projects/gallstone.png',
    description:
      'Production-ready web app for real-time gallstone risk prediction. Integrated SHAP & LIME explainability modules to provide interpretable clinical insights, bridging the gap between "Black Box" AI and medical practitioners.',
    tags: ['Python', 'Docker', 'Streamlit', 'XAI'],
    githubUrl: 'https://github.com/SEAFARI/gallstone-risk-ai',
    liveUrl: 'https://huggingface.co/spaces/Seafari/gallstone-risk-ai',
    badge: 'Clinical Explainable AI',
  },
];

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="scroll-mt-28">
      {/* Section Header */}
      <div className="flex items-baseline justify-between border-b border-white/10 pb-6 mb-12">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500 block mb-2">
            02 / Applied Engineering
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
        {projects.map((project) => (
          <article
            key={project.title}
            className="group relative p-6 sm:p-8 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/25 hover:bg-white/[0.02] transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Image Preview with Subtle Hover Zoom */}
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-white/10 mb-6 bg-zinc-950">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  priority={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                {project.badge && (
                  <div className="absolute top-3 right-3 font-mono text-[11px] uppercase tracking-wider text-zinc-300 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15">
                    {project.badge}
                  </div>
                )}
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-zinc-200 transition-colors leading-snug mb-3">
                {project.title}
              </h3>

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
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
