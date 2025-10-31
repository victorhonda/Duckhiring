export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-[20px]">
      <div className="mx-auto flex h-[85px] max-w-[1440px] items-center justify-between px-4 md:px-8 lg:px-[162px]">
        <div className="flex items-center gap-2">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/df1505fa0b04689550e35140074a544b1083691f?width=96"
            alt="DuckHiring Logo"
            className="h-12 w-12"
          />
          <h1 className="text-lg font-bold text-black/80">DUCKHIRING</h1>
        </div>
        
        <div className="flex items-center gap-0">
          <button className="h-10 rounded-lg px-6 text-sm font-bold text-black transition-colors hover:bg-black/5 md:px-8">
            Login
          </button>
          <button className="h-10 min-w-[137px] rounded-lg bg-black px-6 text-sm font-bold text-white transition-colors hover:bg-black/90 md:px-8">
            POST A JOB
          </button>
        </div>
      </div>
    </header>
  );
}
