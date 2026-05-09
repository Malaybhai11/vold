import Link from "next/link";

export default function BulkOrderPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black p-4 md:p-8 flex items-center justify-center relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-gray-800/30 to-transparent pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="w-full max-w-3xl relative z-10 py-12">
        <div className="mb-8">
          <Link href="/" className="text-white/60 hover:text-white flex items-center gap-2 transition-colors w-fit">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            Back to Home
          </Link>
        </div>

        <div className="backdrop-blur-xl bg-white/5 border border-white/20 p-8 md:p-14 rounded-[2rem] shadow-[0_0_50px_rgba(255,255,255,0.05)]">
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-white">
              Bulk <span className="text-gray-400">Orders</span>
            </h1>
            <p className="text-xl text-white/70 font-medium max-w-xl">Stock up for your office, gym, or event. Get special pricing on high-volume orders.</p>
          </div>

          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-white/80">Company/Organization Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/20 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-colors" placeholder="Acme Corp" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-white/80">Contact Person</label>
                <input type="text" className="w-full bg-white/5 border border-white/20 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-colors" placeholder="Jane Doe" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-white/80">Work Email</label>
                <input type="email" className="w-full bg-white/5 border border-white/20 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-colors" placeholder="jane@acmecorp.com" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-white/80">Phone Number</label>
                <input type="tel" className="w-full bg-white/5 border border-white/20 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-colors" placeholder="+91 98765 43210" required />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider text-white/80">Estimated Quantity (Cans)</label>
              <select className="w-full bg-white/5 border border-white/20 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-colors appearance-none" required>
                <option value="100-500" className="bg-gray-900">100 - 500 Cans</option>
                <option value="500-2000" className="bg-gray-900">500 - 2,000 Cans</option>
                <option value="2000-5000" className="bg-gray-900">2,000 - 5,000 Cans</option>
                <option value="5000+" className="bg-gray-900">5,000+ Cans</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider text-white/80">Additional Requirements</label>
              <textarea rows={4} className="w-full bg-white/5 border border-white/20 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-colors resize-none" placeholder="Tell us about your specific needs..."></textarea>
            </div>

            <button type="submit" className="w-full bg-white text-black font-black uppercase tracking-widest py-5 rounded-xl transition-all hover:scale-[1.02] mt-8 text-lg">
              Submit Inquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
