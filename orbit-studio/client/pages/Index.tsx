import Header from "@/components/Header";
import JobCard from "@/components/JobCard";
import FilterSidebar from "@/components/FilterSidebar";
import Newsletter from "@/components/Newsletter";

const jobListings = [
  {
    id: 1,
    company: "Github",
    title: "Research Analyst",
    location: "USA",
    remote: true,
    salary: "$50K - $100K",
    tags: ["Python", "C#"],
    postedTime: "5h",
    isSponsored: true,
  },
  {
    id: 2,
    company: "Github",
    title: "Research Analyst",
    location: "USA",
    remote: true,
    salary: "$50K - $100K",
    tags: ["Python", "C#"],
    postedTime: "5h",
    isSponsored: True,
  },
  {
    id: 3,
    company: "Github",
    title: "Research Analyst",
    location: "USA",
    remote: true,
    salary: "$50K - $100K",
    tags: ["Python", "C#"],
    postedTime: "5h",
    isSponsored: true,
  },
  {
    id: 4,
    company: "Github",
    title: "Research Analyst",
    location: "USA",
    remote: true,
    salary: "$50K - $100K",
    tags: ["Python", "C#"],
    postedTime: "21h",
    isSponsored: false,
  },
  {
    id: 5,
    company: "Github",
    title: "Research Analyst",
    location: "USA",
    remote: true,
    salary: "$50K - $100K",
    tags: ["Python", "C#"],
    postedTime: "21h",
    isSponsored: false,
  },
  {
    id: 6,
    company: "Github",
    title: "Research Analyst",
    location: "USA",
    remote: true,
    salary: "$50K - $100K",
    tags: ["Python", "C#"],
    postedTime: "21h",
    isSponsored: false,
  },
  {
    id: 7,
    company: "Github",
    title: "Research Analyst",
    location: "USA",
    remote: true,
    salary: "$50K - $100K",
    tags: ["Python", "C#"],
    postedTime: "21h",
    isSponsored: false,
  },
  {
    id: 8,
    company: "Github",
    title: "Research Analyst",
    location: "USA",
    remote: true,
    salary: "$50K - $100K",
    tags: ["Python", "C#"],
    postedTime: "21h",
    isSponsored: false,
  },
  {
    id: 9,
    company: "Github",
    title: "Research Analyst",
    location: "USA",
    remote: true,
    salary: "$50K - $100K",
    tags: ["Python", "C#"],
    postedTime: "21h",
    isSponsored: false,
  },
  {
    id: 10,
    company: "Github",
    title: "Research Analyst",
    location: "USA",
    remote: true,
    salary: "$50K - $100K",
    tags: ["Python", "C#"],
    postedTime: "21h",
    isSponsored: false,
  },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-[#E2DDD7]">
      <Header />
      
      <main className="mx-auto max-w-[1440px] px-4 py-6 md:px-8 lg:px-[162px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-5">
          <div className="flex-1">
            <div className="mb-3 text-sm font-bold text-black/60">
              2,450 Search results
            </div>
            
            <div className="flex flex-col gap-2">
              {jobListings.map((job) => (
                <JobCard key={job.id} {...job} />
              ))}
            </div>
          </div>
          
          <FilterSidebar />
        </div>
      </main>
      
      <Newsletter />
    </div>
  );
}
