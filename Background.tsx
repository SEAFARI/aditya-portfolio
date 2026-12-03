'use client';

import React from 'react';
import { GraduationCap, Cpu } from 'lucide-react';

export const Background: React.FC = () => {
  return (
    <section id="background" className="scroll-mt-28">
      {/* Section Header */}
      <div className="flex items-baseline justify-between border-b border-white/10 pb-6 mb-12">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500 block mb-2">
            03 / Foundation &amp; Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Academic &amp; Technical Background
          </h2>
        </div>
        <span className="font-mono text-xs text-zinc-500 tracking-wider">
          Profile &amp; Stack
        </span>
      </div>

      {/* Balanced 2-Column Grid: Education & Technical Capabilities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Education Card */}
        <div className="p-8 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md flex flex-col justify-between hover:border-white/20 transition-all duration-300">
          <div>
            <div className="flex items-center gap-2 mb-6 text-zinc-400 font-mono text-xs uppercase tracking-widest">
              <GraduationCap className="w-4 h-4 text-zinc-300" />
              <span>Formal Education</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">JECRC University</h3>
            <p className="text-zinc-400 text-sm">Jaipur, Rajasthan</p>

            <div className="mt-6 space-y-1.5 text-sm text-zinc-300">
              <p className="font-medium text-white text-base">
                B.Tech in Computer Science
              </p>
              <p className="text-zinc-500 font-mono text-xs">
                Jul. 2024 – Jun. 2028 · Full-time Undergraduate
              </p>
              <p className="text-xs text-zinc-400 pt-2 leading-relaxed">
                Relevant Coursework: Data Structures and Algorithms (DSA), Database Management Systems (DBMS), Operating Systems, Computer Networks.
              </p>
            </div>
          </div>

          {/* CGPA & Minimalist Glassmorphic Scholarship Badge */}
          <div className="mt-8 pt-6 border-t border-white/10 space-y-3.5">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Cumulative CGPA
              </span>
              <div className="text-right">
                <span className="font-mono text-2xl font-bold text-white tracking-tight">
                  9.48
                </span>
                <span className="font-mono text-sm text-zinc-500"> / 10</span>
              </div>
            </div>

            <div className="pt-1">
              <span className="inline-flex items-center px-3 py-1 text-xs border border-white/20 bg-white/5 backdrop-blur-md rounded-full text-white/80 tracking-widest uppercase font-mono italic [text-shadow:0_0_12px_rgba(255,255,255,0.6)]">
                Merit Scholarship
              </span>
            </div>
          </div>
        </div>

        {/* Skills Card */}
        <div className="p-8 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md space-y-5 flex flex-col justify-between hover:border-white/20 transition-all duration-300">
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-zinc-400 font-mono text-xs uppercase tracking-widest">
              <Cpu className="w-4 h-4 text-zinc-300" />
              <span>Technical Capabilities</span>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 block mb-2">
                Languages
              </span>
              <p className="text-sm text-zinc-300 leading-relaxed font-mono bg-white/[0.02] p-3 rounded-lg border border-white/5">
                Python, SQL, JavaScript, C++, C, HTML, CSS
              </p>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 block mb-2">
                Databases &amp; Data
              </span>
              <p className="text-sm text-zinc-300 leading-relaxed font-mono bg-white/[0.02] p-3 rounded-lg border border-white/5">
                PostgreSQL (Supabase), RDBMS, SQLAlchemy, Pandas, NumPy, Matplotlib
              </p>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 block mb-2">
                Machine Learning &amp; AI
              </span>
              <p className="text-sm text-zinc-300 leading-relaxed font-mono bg-white/[0.02] p-3 rounded-lg border border-white/5">
                PyTorch, TensorFlow / Keras, Scikit-learn, XGBoost, LangChain, Hugging Face, Groq API, SHAP, LIME
              </p>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 block mb-2">
                Tools &amp; Deployment
              </span>
              <p className="text-sm text-zinc-300 leading-relaxed font-mono bg-white/[0.02] p-3 rounded-lg border border-white/5">
                Git, GitHub, Docker, Linux, Streamlit, FPDF, VS Code
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Background;
