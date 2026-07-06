import React from 'react';
import { LayoutTemplate, TerminalSquare, Sparkles, CheckCircle2 } from 'lucide-react';

export function FeatureShowcase() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Row 1: The Overview Grid */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-4 text-black">
              Everything you need, nothing you don't.
            </h2>
            <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
              Replace three separate tools with one seamless, native desktop experience.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-zinc-200 rounded-xl p-8 flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-zinc-100 flex items-center justify-center mb-6">
                <LayoutTemplate className="w-6 h-6 text-zinc-800" />
              </div>
              <h3 className="text-lg font-semibold mb-3 tracking-tight text-black">Infinite Design Canvas</h3>
              <p className="text-zinc-600 leading-relaxed text-sm">
                Drag, drop, and connect your architecture with visual constraints.
              </p>
            </div>
            <div className="bg-white border border-zinc-200 rounded-xl p-8 flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-zinc-100 flex items-center justify-center mb-6">
                <TerminalSquare className="w-6 h-6 text-zinc-800" />
              </div>
              <h3 className="text-lg font-semibold mb-3 tracking-tight text-black">Real-Time Migrations</h3>
              <p className="text-zinc-600 leading-relaxed text-sm">
                Instantly generate safe up.sql and down.sql migration scripts into your local workspace.
              </p>
            </div>
            <div className="bg-white border border-zinc-200 rounded-xl p-8 flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-zinc-100 flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-zinc-800" />
              </div>
              <h3 className="text-lg font-semibold mb-3 tracking-tight text-black">High-Speed Data Forge</h3>
              <p className="text-zinc-600 leading-relaxed text-sm">
                Intelligently generate and inject 1,000,000 rows of mock data in seconds.
              </p>
            </div>
          </div>
        </div>

        {/* Row 2: Deep Dive 1 (Text Left, Image Right) */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 mb-32">
          <div className="lg:w-1/2">
            <p className="text-sm font-semibold tracking-widest text-zinc-400 uppercase mb-3">Visual Editor</p>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-6 text-black">
              Draw your database. Stop typing it.
            </h2>
            <p className="text-lg text-zinc-600 leading-relaxed mb-8">
              Design complex relational schemas without touching a single line of DDL. Tuple provides a buttery-smooth infinite canvas that feels just like your favorite design tools.
            </p>
            <ul className="flex flex-col gap-4">
              {[
                "Instantly toggle constraints",
                "Visual drag-and-drop Foreign Key mapping",
                "Auto-collapsing tables"
              ].map((point, idx) => (
                <li key={idx} className="flex items-center gap-3 text-zinc-600">
                  <CheckCircle2 className="w-5 h-5 text-zinc-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:w-1/2 w-full">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-2 shadow-sm">
              <div className="rounded-xl bg-white border border-zinc-200 overflow-hidden flex flex-col h-[400px]">
                <div className="h-10 border-b border-zinc-200 bg-zinc-50 flex items-center px-4 gap-2 shrink-0">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                </div>
                <div className="flex-1 flex items-center justify-center bg-zinc-50/50 p-8 text-center text-zinc-400 border-dashed border-2 border-zinc-200 m-8 rounded-lg">
                  [ Canvas GIF Placeholder ]
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 3: Deep Dive 2 (Image Left, Text Right) */}
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20 mb-32">
          <div className="lg:w-1/2">
            <p className="text-sm font-semibold tracking-widest text-zinc-400 uppercase mb-3">Migration Engine</p>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-6 text-black">
              Production-ready SQL, generated in real-time.
            </h2>
            <p className="text-lg text-zinc-600 leading-relaxed mb-8">
              As you drag lines on the canvas, Tuple silently writes standard, framework-agnostic SQL migrations. It creates perfect up and down scripts and saves them directly to your local project folder.
            </p>
            <ul className="flex flex-col gap-4">
              {[
                "Saves directly to local filesystem",
                "Perfect Git workflow integration",
                "Supports PostgreSQL, MySQL, and SQLite"
              ].map((point, idx) => (
                <li key={idx} className="flex items-center gap-3 text-zinc-600">
                  <CheckCircle2 className="w-5 h-5 text-zinc-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:w-1/2 w-full">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-2 shadow-sm">
              <div className="rounded-xl bg-white border border-zinc-200 overflow-hidden flex flex-col h-[400px]">
                <div className="h-10 border-b border-zinc-200 bg-zinc-50 flex items-center px-4 justify-between shrink-0">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                  </div>
                  <div className="text-xs font-mono text-zinc-500">001_init.up.sql</div>
                  <div className="w-12"></div> {/* Spacer for centering */}
                </div>
                <div className="flex-1 p-6 font-mono text-sm leading-relaxed overflow-hidden">
                  <span className="text-blue-600">CREATE TABLE</span> <span className="text-zinc-800">users</span> ({"\n"}
                  {"  "}id <span className="text-blue-600">UUID</span> <span className="text-blue-600">PRIMARY KEY</span>,{"\n"}
                  {"  "}email <span className="text-blue-600">VARCHAR</span>(255) <span className="text-blue-600">NOT NULL</span>{"\n"}
                  );{"\n\n"}
                  <span className="text-zinc-400">-- Migrations auto-saved to disk.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 4: Deep Dive 3 (Text Left, Image Right) */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="lg:w-1/2">
            <p className="text-sm font-semibold tracking-widest text-zinc-400 uppercase mb-3">Data Forge</p>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-6 text-black">
              Seed millions of rows instantly.
            </h2>
            <p className="text-lg text-zinc-600 leading-relaxed mb-8">
              Stop writing custom Faker.js scripts to populate your local database. Tuple reads your column names and automatically blasts millions of contextually accurate mock records directly into your database.
            </p>
            <ul className="flex flex-col gap-4">
              {[
                "Bypasses the network for lightning-fast inserts",
                "Smart detection for emails and UUIDs",
                "Respects foreign key constraints"
              ].map((point, idx) => (
                <li key={idx} className="flex items-center gap-3 text-zinc-600">
                  <CheckCircle2 className="w-5 h-5 text-zinc-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:w-1/2 w-full">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-2 shadow-sm">
              <div className="rounded-xl bg-[#5979B5] border border-[#4a6496] overflow-hidden flex flex-col h-[400px] shadow-inner">
                <div className="h-10 border-b border-[#4a6496] bg-[#4a6496] flex items-center px-4 gap-2 shrink-0">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/30"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-white/30"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-white/30"></div>
                </div>
                <div className="flex-1 flex items-center justify-center p-8 text-center text-white/70 font-mono text-sm border-dashed border-2 border-white/20 m-8 rounded-lg">
                  [ Terminal Seeding GIF Placeholder ]
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
