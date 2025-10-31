export default function Newsletter() {
  return (
    <section className="w-full bg-[#D9D4CE]">
      <div className="mx-auto flex h-[85px] max-w-[1440px] items-center gap-6 px-4 md:px-8 lg:px-[162px]">
        <div className="hidden text-sm font-bold text-black/40 md:block">
          GET NEW REMOTE JOBS SENT TO
        </div>
        
        <input
          type="email"
          placeholder="Your e-mail"
          className="h-11 flex-1 rounded-lg bg-white/80 px-4 text-sm font-bold text-black/40 placeholder-black/40 focus:outline-none focus:ring-2 focus:ring-black/20"
        />
        
        <button className="h-10 min-w-[137px] rounded-lg bg-black px-6 text-sm font-bold text-white transition-colors hover:bg-black/90 md:px-8">
          Subscribe
        </button>
      </div>
    </section>
  );
}
