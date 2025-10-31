import Tag from "./Tag";

interface JobCardProps {
  company: string;
  title: string;
  location: string;
  remote?: boolean;
  salary: string;
  tags: string[];
  postedTime: string;
  isSponsored?: boolean;
  companyLogo?: string;
}

export default function JobCard({
  company,
  title,
  location,
  remote = true,
  salary,
  tags,
  postedTime,
  isSponsored = false,
  companyLogo = "https://api.builder.io/api/v1/image/assets/TEMP/3bd9bab218920cedd9b3b4e2f30d7d5aa61dcc35?width=144",
}: JobCardProps) {
  const tagVariant = isSponsored ? "light" : "normal";

  return (
    <div
      className={`flex w-full items-center gap-4 rounded-xl p-3 transition-all hover:shadow-md ${
        isSponsored ? "bg-[#FFCE2D]" : "bg-white/80"
      }`}
    >
      <img
        src={companyLogo}
        alt={`${company} logo`}
        className="h-[72px] w-[72px] flex-shrink-0 rounded-full"
      />

      <div className="flex flex-1 flex-col gap-2">
        <div>
          <div className="text-sm font-bold text-black/60">{company}</div>
          <div className="text-xl font-bold text-black">{title}</div>
        </div>

        <div className="flex flex-wrap items-start gap-2">
          <Tag label={location} showFlag={true} variant={tagVariant} />

          {remote && <Tag label="Remote" variant={tagVariant} />}

          <Tag label={salary} variant={tagVariant} />

          {tags.map((tag, index) => (
            <Tag key={index} label={tag} variant={tagVariant} />
          ))}
        </div>
      </div>
      
      <div className="flex flex-row items-center justify-center gap-2 font-normal">
        <div className="text-sm text-black/40">{postedTime}</div>
        <button
          className={`h-10 min-w-[137px] rounded-lg px-8 text-sm font-bold transition-colors ${
            isSponsored
              ? "bg-white text-black hover:bg-white/90"
              : "bg-black text-white hover:bg-black/90"
          }`}
        >
          SEE MORE
        </button>
      </div>
    </div>
  );
}
