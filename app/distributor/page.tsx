import Link from "next/link";

export default function DistributorPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white p-4 md:p-8 flex items-center justify-center relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-red-900/30 to-transparent pointer-events-none"></div>
      
      <div className="w-full max-w-4xl relative z-10 py-12">
        <div className="mb-8">
          <Link href="/" className="text-white/60 hover:text-red-500 flex items-center gap-2 transition-colors w-fit font-semibold uppercase tracking-widest text-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            Return to Home
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 bg-black/80 backdrop-blur-2xl border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden">
          
          {/* Left side info */}
          <div className="lg:w-2/5 bg-gradient-to-br from-red-900/50 to-black p-10 md:p-12 flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">
              Partner <br/>With <span className="text-red-500">Vold</span>
            </h1>
            <p className="text-white/80 font-medium mb-8 leading-relaxed">
              Join the fastest growing energy drink brand in Asia. We are looking for aggressive distribution partners to dominate new territories.
            </p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-red-600 p-2 rounded-full mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg uppercase tracking-wider">High Margins</h3>
                  <p className="text-white/60 text-sm">Industry-leading retailer and distributor margins.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-red-600 p-2 rounded-full mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg uppercase tracking-wider">Marketing Support</h3>
                  <p className="text-white/60 text-sm">Backed by multi-million dollar ad campaigns.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side form */}
          <div className="lg:w-3/5 p-10 md:p-12">
            <h2 className="text-2xl font-black uppercase tracking-widest mb-8 border-b border-white/10 pb-4">Distributor Application</h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/60">Business Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/20 px-0 py-2 text-white focus:outline-none focus:border-red-500 transition-colors" placeholder="Vold Distribution Co." required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/60">Years in Business</label>
                  <input type="number" className="w-full bg-transparent border-b border-white/20 px-0 py-2 text-white focus:outline-none focus:border-red-500 transition-colors" placeholder="5" required />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/60">Target Region / City</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/20 px-0 py-2 text-white focus:outline-none focus:border-red-500 transition-colors" placeholder="Mumbai, MH" required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/60">Current FMCG Brands Handled</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/20 px-0 py-2 text-white focus:outline-none focus:border-red-500 transition-colors" placeholder="Brand A, Brand B" required />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/60">Contact Number</label>
                  <input type="tel" className="w-full bg-transparent border-b border-white/20 px-0 py-2 text-white focus:outline-none focus:border-red-500 transition-colors" placeholder="+91 00000 00000" required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/60">Email Address</label>
                  <input type="email" className="w-full bg-transparent border-b border-white/20 px-0 py-2 text-white focus:outline-none focus:border-red-500 transition-colors" placeholder="partner@example.com" required />
                </div>
              </div>

              <div className="pt-4">
                <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-[0.2em] py-4 rounded-xl shadow-[0_0_20px_rgba(220,38,38,0.3)] transition-all hover:scale-[1.02]">
                  Submit Application
                </button>
              </div>
            </form>
          </div>
          
        </div>
      </div>
    </div>
  );
}
