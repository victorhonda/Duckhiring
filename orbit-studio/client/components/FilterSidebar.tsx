import { Search } from "lucide-react";

interface FilterButtonProps {
  label: string;
  active?: boolean;
}

function FilterButton({ label, active = false }: FilterButtonProps) {
  return (
    <button
      className={`rounded-lg px-3 py-2 text-sm transition-colors ${
        active
          ? "bg-black text-white"
          : "bg-black/4 text-black hover:bg-black/8"
      }`}
    >
      {label}
    </button>
  );
}

export default function FilterSidebar() {
  return (
    <aside className="flex w-full flex-col gap-4 lg:w-[207px]">
      <div className="flex h-11 items-center gap-2 rounded-lg bg-white/80 px-4">
        <Search className="h-[18px] w-[18px] text-black/40" />
        <input
          type="text"
          placeholder="Search jobs"
          className="flex-1 bg-transparent text-sm font-bold text-black/40 placeholder-black/40 focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-bold text-black">Job Type</h3>
        <div className="flex flex-wrap gap-2">
          <FilterButton label="Full-time" />
          <FilterButton label="Internship" />
          <FilterButton label="Freelance" />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-bold text-black">Seriority</h3>
        <div className="flex flex-wrap gap-2">
          <FilterButton label="Junior" />
          <FilterButton label="Mid Level" />
          <FilterButton label="Senior" />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-bold text-black">Location</h3>
        <div className="flex flex-wrap gap-2">
          <FilterButton label="Worldwide" />
          <FilterButton label="UK" />
          <FilterButton label="USA" />
          <FilterButton label="Japan" />
          <FilterButton label="Germany" />
          <FilterButton label="Spain" />
          <FilterButton label="Portugal" />
          <FilterButton label="Argentina" />
          <FilterButton label="Brazil" />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-bold text-black">Salary</h3>
        <div className="flex flex-wrap gap-2">
          <FilterButton label="$30k - $50k" />
          <FilterButton label="$50k - $100k" />
          <FilterButton label="$100k - $200K" />
        </div>
      </div>
    </aside>
  );
}
