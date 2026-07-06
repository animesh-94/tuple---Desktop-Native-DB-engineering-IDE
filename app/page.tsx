"use client";

import { Database } from "lucide-react";
import { FeatureShowcase } from "../components/FeatureShowcase";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ['latin'] });

export default function TupleLanding() {

  return (
    <div className={`min-h-screen bg-white text-black font-sans selection:bg-zinc-200 ${inter.className}`}>
      {/* 1. Navigation Bar */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <div className="flex items-center gap-2">
          <Database className="w-5 h-5" />
          <span className="font-medium text-black">Tuple</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600">
          <a href="#features" className="hover:text-black transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-black transition-colors">Docs</a>
          <a href="#" className="hover:text-black transition-colors">GitHub</a>
        </div>
        <button className="px-4 py-2 text-sm font-medium text-white bg-[#5979B5] rounded-md hover:bg-[#4a6496] transition-all shadow-sm">
          Join Waitlist
        </button>
      </nav>

      {/* Hero & Mockup Wrapper */}
      <div className="relative overflow-hidden">
        {/* Dotted Background with Radial Mask */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(#5979b540_1px,transparent_1px)] [background-size:12px_12px] [mask-image:radial-gradient(ellipse_100%_100%_at_50%_50%,#000_10%,transparent_100%)] pointer-events-none"></div>

        {/* Accent Glow Blob */}
        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] bg-[#5979B5]/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>

        {/* 2. Hero Section */}
        <section className="flex flex-col items-center text-center pt-32 pb-24 px-6 relative z-10">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-medium tracking-tighter max-w-4xl mb-6 relative">
            The Figma for <span className="text-zinc-500">Database Engineering.</span>
          </h2>
          <p className="text-lg md:text-lg text-zinc-600 max-w-2xl mb-10 leading-relaxed">
            A blazing-fast, local-first desktop IDE. Visually design your schema, auto-generate SQL migrations, and mock millions of rows in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-2xl mb-6">
            <button className="w-full sm:w-auto px-6 py-3 text-base font-medium text-white bg-[#5979B5] rounded-lg hover:bg-[#4a6496] transition-all shadow-sm hover:shadow-md">
              Download for macOS
            </button>
            <button className="w-full sm:w-auto px-6 py-3 text-base font-medium text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 hover:border-zinc-300 transition-all shadow-sm">
              Windows
            </button>
            <button className="w-full sm:w-auto px-6 py-3 text-base font-medium text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 hover:border-zinc-300 transition-all shadow-sm">
              Linux
            </button>
          </div>
          <p className="text-sm text-zinc-500">
            Free, open-source, and local-first. MIT Licensed.
          </p>
        </section>

        {/* 3. App Mockup Section */}
        <section className="px-6 pb-32 max-w-5xl mx-auto relative z-10">
          <div className="rounded-xl border border-zinc-200/80 bg-white shadow-2xl shadow-black/10 overflow-hidden flex flex-col ring-1 ring-zinc-200/50">
            {/* Window Header */}
            <div className="h-12 bg-zinc-50 border-b border-zinc-200 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            {/* Window Body */}
            <div className="flex flex-col md:flex-row h-auto md:h-[450px]">
              {/* Left Canvas */}
              <div className="flex-1 min-h-[400px] md:min-h-0 bg-zinc-50/50 border-b md:border-b-0 md:border-r border-zinc-200 p-6 md:p-8 relative overflow-hidden flex items-center justify-center">

                {/* Users Table */}
                <div className="w-40 sm:w-48 bg-white border border-zinc-200/80 rounded-lg shadow-xl shadow-black/5 overflow-hidden flex flex-col hover:shadow-2xl transition-shadow cursor-default z-10 -translate-y-16 relative">
                  <div className="px-3 py-2 border-b border-zinc-200 bg-zinc-50 flex items-center justify-between">
                    <span className="font-semibold text-sm">users</span>
                  </div>
                  <div className="flex flex-col text-sm">
                    <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-100">
                      <span className="font-medium text-zinc-800">id</span>
                      <span className="text-zinc-400 font-mono text-xs flex items-center gap-1">UUID <span className="text-[10px] text-zinc-300 font-bold">PK</span></span>
                    </div>
                    <div className="flex items-center justify-between px-3 py-2">
                      <span className="font-medium text-zinc-800">email</span>
                      <span className="text-zinc-400 font-mono text-xs">VARCHAR</span>
                    </div>
                  </div>
                </div>

                {/* SVG Connecting Line */}
                <div className="hidden sm:block w-12 md:w-16 relative z-0 -mx-1">
                  <svg className="w-full h-32 overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M 0 0 C 50 0, 50 100, 100 100" fill="none" stroke="#a1a1aa" strokeWidth="2" strokeDasharray="4 4" />
                    <circle cx="0" cy="0" r="4" fill="white" stroke="#a1a1aa" strokeWidth="2" />
                    <circle cx="100" cy="100" r="4" fill="white" stroke="#a1a1aa" strokeWidth="2" />
                  </svg>
                </div>

                {/* Orders Table */}
                <div className="w-40 sm:w-48 bg-white border border-zinc-200/80 rounded-lg shadow-xl shadow-black/5 overflow-hidden flex flex-col hover:shadow-2xl transition-shadow cursor-default z-10 translate-y-12 relative">
                  <div className="px-3 py-2 border-b border-zinc-200 bg-zinc-50 flex items-center justify-between">
                    <span className="font-semibold text-sm">orders</span>
                  </div>
                  <div className="flex flex-col text-sm">
                    <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-100">
                      <span className="font-medium text-zinc-800">id</span>
                      <span className="text-zinc-400 font-mono text-xs flex items-center gap-1">UUID <span className="text-[10px] text-zinc-300 font-bold">PK</span></span>
                    </div>
                    <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-100">
                      <span className="font-medium text-zinc-800">user_id</span>
                      <span className="text-zinc-400 font-mono text-xs flex items-center gap-1">UUID <span className="text-[10px] text-zinc-300 font-bold">FK</span></span>
                    </div>
                    <div className="flex items-center justify-between px-3 py-2">
                      <span className="font-medium text-zinc-800">amount</span>
                      <span className="text-zinc-400 font-mono text-xs">DECIMAL</span>
                    </div>
                  </div>
                </div>

              </div>
              {/* Right Code */}
              <div className="w-full md:w-96 bg-white p-6 overflow-auto">
                <div className="text-xs text-zinc-400 mb-4 font-mono uppercase tracking-wider">generated_migrations/up.sql</div>
                <pre className="font-mono text-sm leading-relaxed">
                  <span className="text-blue-600">CREATE TABLE</span> <span className="text-zinc-800">users</span> ({"\n"}
                  {"  "}id <span className="text-blue-600">UUID</span> <span className="text-blue-600">PRIMARY KEY</span>,{"\n"}
                  {"  "}email <span className="text-blue-600">VARCHAR</span>(255) <span className="text-blue-600">NOT NULL</span>{"\n"}
                  );{"\n\n"}
                  <span className="text-blue-600">CREATE TABLE</span> <span className="text-zinc-800">orders</span> ({"\n"}
                  {"  "}id <span className="text-blue-600">UUID</span> <span className="text-blue-600">PRIMARY KEY</span>,{"\n"}
                  {"  "}user_id <span className="text-blue-600">UUID</span> <span className="text-blue-600">NOT NULL</span>,{"\n"}
                  {"  "}amount <span className="text-blue-600">DECIMAL</span>(10,2){"\n"}
                  );
                </pre>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 4. Extended Feature Showcase */}
      <FeatureShowcase />

      {/* 5. How it Works */}
      <section id="how-it-works" className="px-6 py-24 max-w-6xl mx-auto">
        <h2 className="text-3xl font-medium tracking-tight mb-24 text-center">How it works</h2>
        
        {/* Step 1 */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 mb-32">
          <div className="lg:w-1/2">
            <h3 className="text-3xl md:text-4xl font-medium tracking-tight text-black mb-6">
              1. Design the Schema
            </h3>
            <p className="text-lg text-zinc-600 leading-relaxed">
              Define your tables, columns, and relationships using our visual editor. Tuple automatically translates your canvas into a structured workspace.json file that acts as the single source of truth for your database.
            </p>
          </div>
          <div className="lg:w-1/2 w-full">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-2 shadow-sm">
              <div className="border border-zinc-200 rounded-xl overflow-hidden bg-white shadow-sm flex flex-col min-h-[300px]">
                <div className="h-10 px-4 flex items-center justify-between shrink-0 border-b bg-zinc-50 border-zinc-200">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                  </div>
                  <span className="text-xs font-mono text-zinc-500">workspace.json</span>
                  <div className="w-12"></div>
                </div>
                <div className="p-8 flex-1 flex items-start overflow-auto bg-zinc-50/50">
                  <pre className="font-mono text-sm leading-relaxed whitespace-pre-wrap text-zinc-700">
                    <span className="text-zinc-500">{`{`}</span>{"\n"}
                    {"  "}<span className="text-blue-600">"project"</span><span className="text-zinc-500">{`: `}</span><span className="text-emerald-600">"tuple_demo"</span><span className="text-zinc-500">{`,`}</span>{"\n"}
                    {"  "}<span className="text-blue-600">"tables"</span><span className="text-zinc-500">{`: [`}</span>{"\n"}
                    {"    "}<span className="text-zinc-500">{`{`}</span>{"\n"}
                    {"      "}<span className="text-blue-600">"name"</span><span className="text-zinc-500">{`: `}</span><span className="text-emerald-600">"users"</span><span className="text-zinc-500">{`,`}</span>{"\n"}
                    {"      "}<span className="text-blue-600">"columns"</span><span className="text-zinc-500">{`: [`}</span>{"\n"}
                    {"        "}<span className="text-zinc-500">{`{ `}</span><span className="text-blue-600">"name"</span><span className="text-zinc-500">{`: `}</span><span className="text-emerald-600">"id"</span><span className="text-zinc-500">{`, `}</span><span className="text-blue-600">"type"</span><span className="text-zinc-500">{`: `}</span><span className="text-emerald-600">"uuid"</span><span className="text-zinc-500">{`, `}</span><span className="text-blue-600">"primary"</span><span className="text-zinc-500">{`: `}</span><span className="text-orange-500">true</span><span className="text-zinc-500">{` },`}</span>{"\n"}
                    {"        "}<span className="text-zinc-500">{`{ `}</span><span className="text-blue-600">"name"</span><span className="text-zinc-500">{`: `}</span><span className="text-emerald-600">"email"</span><span className="text-zinc-500">{`, `}</span><span className="text-blue-600">"type"</span><span className="text-zinc-500">{`: `}</span><span className="text-emerald-600">"varchar"</span><span className="text-zinc-500">{`, `}</span><span className="text-blue-600">"unique"</span><span className="text-zinc-500">{`: `}</span><span className="text-orange-500">true</span><span className="text-zinc-500">{` }`}</span>{"\n"}
                    {"      "}<span className="text-zinc-500">{`]`}</span>{"\n"}
                    {"    "}<span className="text-zinc-500">{`}`}</span>{"\n"}
                    {"  "}<span className="text-zinc-500">{`]`}</span>{"\n"}
                    <span className="text-zinc-500">{`}`}</span>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20 mb-32">
          <div className="lg:w-1/2">
            <h3 className="text-3xl md:text-4xl font-medium tracking-tight text-black mb-6">
              2. Generate Migrations
            </h3>
            <p className="text-lg text-zinc-600 leading-relaxed">
              With a single command, Tuple compares your schema against the current state and generates precise, safe SQL migration scripts directly into your project folder.
            </p>
          </div>
          <div className="lg:w-1/2 w-full">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-2 shadow-sm">
              <div className="border border-[#4a6496] rounded-xl overflow-hidden shadow-sm flex flex-col bg-[#5979B5] min-h-[300px] shadow-inner">
                <div className="h-10 px-4 flex items-center justify-between shrink-0 border-b bg-[#4a6496] border-[#4a6496]">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-white/30"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-white/30"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-white/30"></div>
                  </div>
                  <span className="text-xs font-mono text-white/70">terminal</span>
                  <div className="w-12"></div>
                </div>
                <div className="p-8 flex-1 flex items-start overflow-auto">
                  <pre className="font-mono text-sm leading-relaxed whitespace-pre-wrap text-white">
                    <span className="text-emerald-300">$ </span><span className="text-white font-semibold">tuple generate migrations</span>{"\n\n"}
                    <span className="text-white/80">Analyzing workspace.json...</span>{"\n"}
                    <span className="text-white/80">Found 1 new table: users</span>{"\n\n"}
                    <span className="text-emerald-300 font-bold">[SUCCESS]</span> <span className="text-white">Generated up.sql (142 bytes)</span>{"\n"}
                    <span className="text-emerald-300 font-bold">[SUCCESS]</span> <span className="text-white">Generated down.sql (38 bytes)</span>{"\n\n"}
                    <span className="text-white/80">Run </span><span className="text-yellow-200">'tuple migrate apply'</span><span className="text-white/80"> to execute.</span>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="lg:w-1/2">
            <h3 className="text-3xl md:text-4xl font-medium tracking-tight text-black mb-6">
              3. Seed Local Data
            </h3>
            <p className="text-lg text-zinc-600 leading-relaxed">
              Say goodbye to manual data entry. Use the Tuple forge SDK to instantly blast millions of contextually accurate, mock records into your local database to test performance and UI.
            </p>
          </div>
          <div className="lg:w-1/2 w-full">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-2 shadow-sm">
              <div className="border border-zinc-200 rounded-xl overflow-hidden bg-white shadow-sm flex flex-col min-h-[300px]">
                <div className="h-10 px-4 flex items-center justify-between shrink-0 border-b bg-zinc-50 border-zinc-200">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-300"></div>
                  </div>
                  <span className="text-xs font-mono text-zinc-500">seed.ts</span>
                  <div className="w-12"></div>
                </div>
                <div className="p-8 flex-1 flex items-start overflow-auto bg-zinc-50/50">
                  <pre className="font-mono text-sm leading-relaxed whitespace-pre-wrap text-zinc-700">
                    <span className="text-purple-600">import</span><span className="text-zinc-500">{` { `}</span><span className="text-blue-600">forge</span><span className="text-zinc-500">{` } `}</span><span className="text-purple-600">from</span> <span className="text-emerald-600">{"'@tuple/core'"}</span><span className="text-zinc-500">;</span>{"\n\n"}
                    <span className="text-purple-600">async</span> <span className="text-purple-600">function</span> <span className="text-blue-600">seed</span><span className="text-zinc-500">{`() {`}</span>{"\n"}
                    {"  "}<span className="text-purple-600">await</span> <span className="text-blue-600">forge</span><span className="text-zinc-500">{`(`}</span><span className="text-emerald-600">{"'users'"}</span><span className="text-zinc-500">{`).`}</span><span className="text-blue-600">generate</span><span className="text-zinc-500">{`(`}</span><span className="text-orange-500">1_000_000</span><span className="text-zinc-500">{`, {`}</span>{"\n"}
                    {"    "}<span className="text-zinc-800">id</span><span className="text-zinc-500">{`: `}</span><span className="text-emerald-600">{"'uuid'"}</span><span className="text-zinc-500">{`,`}</span>{"\n"}
                    {"    "}<span className="text-zinc-800">email</span><span className="text-zinc-500">{`: `}</span><span className="text-emerald-600">{"'email'"}</span>{"\n"}
                    {"  "}<span className="text-zinc-500">{`});`}</span>{"\n\n"}
                    {"  "}<span className="text-zinc-800">console</span><span className="text-zinc-500">{`.`}</span><span className="text-blue-600">log</span><span className="text-zinc-500">{`(`}</span><span className="text-emerald-600">{"'Done!'"}</span><span className="text-zinc-500">{`);`}</span>{"\n"}
                    <span className="text-zinc-500">{`}`}</span>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Footer */}
      <footer className="bg-[#5979B5]/10 relative border-t border-zinc-200 pt-16 pb-8 px-6 overflow-hidden">
        {/* Background Dots */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(#5979b540_1px,transparent_1px)] [background-size:12px_12px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_100%)]"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-6 mb-16">
            {/* Brand & Description (Spans 4 cols on desktop) */}
            <div className="md:col-span-4 lg:col-span-5">
              <div className="flex items-center gap-2 mb-4">
                <Database className="w-6 h-6 text-black" />
                <span className="font-bold text-xl text-black tracking-tight">Tuple</span>
              </div>
              <p className="text-sm text-zinc-600 mb-6 leading-relaxed max-w-sm">
                A blazing-fast, local-first desktop IDE. Visually design your schema, auto-generate SQL migrations, and mock data in seconds.
              </p>
              <div className="flex items-center gap-4 text-zinc-400">
                <a href="#" className="hover:text-black transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
                </a>
                <a href="#" className="hover:text-black transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                </a>
                <a href="#" className="hover:text-black transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                </a>
              </div>
            </div>

            {/* Links Columns (Spans 8 cols on desktop) */}
            <div className="md:col-span-8 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-900 font-semibold mb-4">Product</h4>
                <ul className="space-y-3 text-sm text-zinc-600">
                  <li><a href="#" className="hover:text-black transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Research</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Integrations</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Docs</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Trust Center</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Status</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-900 font-semibold mb-4">Use Case</h4>
                <ul className="space-y-3 text-sm text-zinc-600">
                  <li><a href="#" className="hover:text-black transition-colors">PostgreSQL</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">MySQL</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">SQLite</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Local Development</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-900 font-semibold mb-4">Company</h4>
                <ul className="space-y-3 text-sm text-zinc-600">
                  <li><a href="#" className="hover:text-black transition-colors">Investors</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Contact Us</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Terms of Service</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-zinc-500">
              © {new Date().getFullYear()} Tuple. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
