import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-200 selection:bg-white selection:text-black font-sans">
      
      <nav className="max-w-3xl mx-auto px-6 py-10 flex justify-between items-center text-sm text-neutral-500">
        <div className="font-medium text-neutral-200">harishkotra.me</div>
        <div className="flex gap-6">
          <Link href="https://github.com/harishkotra" className="hover:text-white transition-colors">GitHub</Link>
          <Link href="https://linkedin.com/in/harishkotra" className="hover:text-white transition-colors">LinkedIn</Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 pb-20">
        
        <section className="mt-16 mb-20">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Harish Kotra
          </h1>
          <p className="text-xl text-neutral-400 leading-relaxed mb-8 max-w-2xl">
            I build developer ecosystems. From <span className="text-neutral-100 font-medium">autonomous AI agents</span> to <span className="text-neutral-100 font-medium">global hacker communities</span>, I architect the friction-free paths that turn ideas into shipped software.
          </p>
          
          <div className="flex gap-3 text-xs font-medium tracking-wide uppercase text-neutral-500">
            <span className="bg-neutral-900 px-3 py-1 rounded border border-neutral-800">DevRel Lead</span>
            <span className="bg-neutral-900 px-3 py-1 rounded border border-neutral-800">Builder</span>
          </div>
        </section>

        <hr className="border-neutral-900 mb-16" />

        <section className="mb-24">
          <h2 className="text-xs font-bold text-neutral-600 uppercase tracking-widest mb-10">
            Ecosystem Architecture
          </h2>
          
          <div className="space-y-16">
          
            <div className="group">
              <h3 className="text-2xl font-semibold text-white mb-2 group-hover:text-pink-500 transition-colors">
                The Agent-First Hackathon
              </h3>
              <p className="text-sm text-neutral-500 mb-3 font-mono">GAIA • 2024</p>
              <p className="text-neutral-400 leading-7 max-w-xl">
                Moved beyond humans building chatbots to Agents participating as sovereign entities. We achieved a 60% implementation rate for community code, validating the "Agent-to-Protocol" feedback loop.
              </p>
            </div>

            <div className="group">
              <h3 className="text-2xl font-semibold text-white mb-2 group-hover:text-cyan-500 transition-colors">
                Distributed Developer Nodes
              </h3>
              <p className="text-sm text-neutral-500 mb-3 font-mono">ANGELHACK • SOUTH ASIA</p>
              <p className="text-neutral-400 leading-7 max-w-xl">
                Scaled a network to 95,000+ builders by treating city chapters as decentralized nodes. By removing centralized bottlenecks, we boosted event participation by 30% across 15 cities.
              </p>
            </div>

            <div className="group">
              <h3 className="text-2xl font-semibold text-white mb-2 group-hover:text-purple-500 transition-colors">
                ProposalPal AI
              </h3>
              <p className="text-sm text-neutral-500 mb-3 font-mono">INDIACODEX • 2025</p>
              <p className="text-neutral-400 leading-7 max-w-xl">
                Top 4 finish building governance AI on Cardano. I believe the only way to design a superior Developer Experience is to remain an active developer yourself.
              </p>
            </div>

          </div>
        </section>

        <section id="why-appwrite" className="mb-12">
          <div className="bg-neutral-900/50 border border-neutral-800 p-8 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-pink-600/10 blur-[80px] rounded-full pointer-events-none" />
            
            <h2 className="text-lg font-bold text-white mb-4">
              Why Appwrite?
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              I’ve organized hackathons where teams have 24 hours to change the world. In those moments, 
              <strong className="text-white"> boilerplate is the enemy.</strong> 
              Appwrite is the antidote. It unifies Auth, Databases, and Edge Functions into a single abstraction, 
              allowing builders to bypass the "setup tax" and ship immediately.
            </p>
          </div>
        </section>

        <footer className="text-center pt-10 text-neutral-700 text-xs">
          <p>Built to deploy on Appwrite Sites</p>
        </footer>

      </div>
    </main>
  );
}