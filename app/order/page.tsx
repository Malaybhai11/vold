import Link from "next/link";

export default function OrderPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white p-4 md:p-8 flex items-center justify-center relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-red-900/20 to-transparent pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-2xl relative z-10">
        <div className="mb-8">
          <Link href="/" className="text-white/60 hover:text-white flex items-center gap-2 transition-colors w-fit">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            Back to Home
          </Link>
        </div>

        <div className="backdrop-blur-xl bg-white/5 border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2">
              Order <span className="text-red-500">Vold</span>
            </h1>
            <p className="text-white/60 font-medium">Get Asia's No.1 Energy Drink delivered to your door.</p>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-white/80">First Name</label>
                <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors" placeholder="John" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-white/80">Last Name</label>
                <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors" placeholder="Doe" required />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider text-white/80">Email Address</label>
              <input type="email" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors" placeholder="john@example.com" required />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider text-white/80">Shipping Address</label>
              <textarea rows={3} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors resize-none" placeholder="123 Energy St, Apt 4B..." required></textarea>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider text-white/80">Select Package</label>
              <select className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors appearance-none" required>
                <option value="6pack">6-Pack Starter (₹600)</option>
                <option value="12pack">12-Pack Dominator (₹1100)</option>
                <option value="24pack">24-Pack Beast Mode (₹2000)</option>
              </select>
            </div>

            <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-widest py-4 rounded-xl shadow-[0_0_20px_rgba(220,38,38,0.3)] transition-all hover:scale-[1.02] mt-8">
              Proceed to Payment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
