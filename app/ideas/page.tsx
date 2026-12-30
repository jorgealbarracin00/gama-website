export const metadata={title:'Ideas vault | GAMA Dynamics',description:'Explore early software ideas and experiments preserved from the GAMA Dynamics laboratory.',alternates:{canonical:'/ideas'}};
import Link from "next/link";
import { ideas } from "../../lib/data/ideas";

export default function IdeasPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900">
      <div className="max-w-4xl mx-auto">
        <nav aria-label="Ideas navigation" className="mb-8 flex flex-wrap gap-6 text-sm"><Link className="inline-flex min-h-11 items-center underline underline-offset-4" href="/#inventory">Full inventory</Link><Link className="inline-flex min-h-11 items-center underline underline-offset-4" href="/incubation">Incubation Chamber</Link><Link className="inline-flex min-h-11 items-center underline underline-offset-4" href="/archive">Legacy and research archive</Link></nav>
        <h1 className="text-3xl font-semibold tracking-tight">Ideas Vault</h1>
        <p className="mt-3 text-slate-600">
          Early-stage concepts and experiments in the pipeline.
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ideas.map((idea) => (
            <div
              key={idea.title}
              className="rounded-2xl border border-slate-200 bg-white/70 backdrop-blur p-5 shadow-[0_12px_25px_rgba(0,0,0,0.08)]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="text-lg font-semibold tracking-tight">
                  {idea.title}
                </div>
                <span className="text-xs rounded-full border border-slate-200 bg-white px-3 py-1 text-slate-700">
                  {idea.stage}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {idea.blurb}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
