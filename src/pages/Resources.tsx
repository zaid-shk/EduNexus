import { useMemo, useState } from "react";
import {
  Search,
  Upload,
  FileText,
  File,
  FileSpreadsheet,
  Presentation,
  MoreVertical,
  Download,
  Clock,
  ChevronDown,
  BookOpen,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

type ResourceCategory = "Notes" | "PDFs" | "Presentations" | "Documents";

type Resource = {
  id: number;
  title: string;
  description: string;
  category: ResourceCategory;
  group: string;
  uploader: string;
  date: string;
  size: string;
  icon: LucideIcon;
  iconStyle: string;
};

const resources: Resource[] = [
  {
    id: 1,
    title: "REST API Authentication Guide.pdf",
    description:
      "Step-by-step guide to JWT validation, Express middleware, and token refresh flows.",
    category: "PDFs",
    group: "Web Development",
    uploader: "Prof. Alex Martinez",
    date: "Dec 3, 2026",
    size: "1.2 MB",
    icon: FileText,
    iconStyle: "bg-rose-50 text-rose-600",
  },
  {
    id: 2,
    title: "DBMS Normalization Notes.pdf",
    description:
      "Worked examples covering 1NF through BCNF decomposition and functional dependencies.",
    category: "PDFs",
    group: "Database Management",
    uploader: "Prof. Mei Lin",
    date: "Dec 2, 2026",
    size: "890 KB",
    icon: FileText,
    iconStyle: "bg-rose-50 text-rose-600",
  },
  {
    id: 3,
    title: "Web Development Unit 3 Notes",
    description:
      "Summary of CS 301 topics including responsive patterns, reusable components, and accessible forms.",
    category: "Notes",
    group: "Web Development",
    uploader: "Jordan Rivera",
    date: "Dec 1, 2026",
    size: "320 KB",
    icon: FileText,
    iconStyle: "bg-blue-50 text-blue-600",
  },
  {
    id: 4,
    title: "Operating Systems Presentation.pptx",
    description:
      "Slide deck on CPU scheduling algorithms, deadlock avoidance, and virtual memory paging.",
    category: "Presentations",
    group: "Operating Systems Study Group",
    uploader: "Rahul Sharma",
    date: "Nov 29, 2026",
    size: "4.2 MB",
    icon: Presentation,
    iconStyle: "bg-amber-50 text-amber-700",
  },
  {
    id: 5,
    title: "JavaScript DOM Cheat Sheet.pdf",
    description:
      "Quick reference for query selectors, event delegation, and async fetch patterns.",
    category: "PDFs",
    group: "JavaScript Learners",
    uploader: "Maya Chen",
    date: "Nov 27, 2026",
    size: "640 KB",
    icon: FileText,
    iconStyle: "bg-rose-50 text-rose-600",
  },
  {
    id: 6,
    title: "Data Structures Assignment.docx",
    description:
      "Problem specification and grading rubric for balanced binary search trees.",
    category: "Documents",
    group: "Computer Science Semester 4",
    uploader: "College Admin",
    date: "Nov 25, 2026",
    size: "510 KB",
    icon: File,
    iconStyle: "bg-blue-50 text-blue-600",
  },
];

const categories = [
  "All Resources",
  "Notes",
  "PDFs",
  "Presentations",
  "Documents",
] as const;

type CategoryFilter = (typeof categories)[number];

const Resources = () => {
  const [activeCategory, setActiveCategory] =
    useState<CategoryFilter>("All Resources");

  const [search, setSearch] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("All Groups");

  const [sortBy, setSortBy] = useState("Recently Uploaded");

  const groups = [
    "All Groups",
    "Web Development",
    "Database Management",
    "Operating Systems Study Group",
    "JavaScript Learners",
    "Computer Science Semester 4",
  ];

  const filteredResources = useMemo(() => {
    const filtered = resources.filter((resource) => {
      const matchesCategory =
        activeCategory === "All Resources" ||
        resource.category === activeCategory;

      const matchesGroup =
        selectedGroup === "All Groups" || resource.group === selectedGroup;

      const searchText =
        `${resource.title} ${resource.description} ${resource.group}`.toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase().trim());

      return matchesCategory && matchesGroup && matchesSearch;
    });

    if (sortBy === "Name") {
      return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    }

    if (sortBy === "Oldest Uploaded") {
      return [...filtered].reverse();
    }

    return filtered;
  }, [activeCategory, selectedGroup, search, sortBy]);

  const handleDownload = (resource: Resource) => {
    // Connect this to the resource's actual file URL from your backend.
    console.log("Download resource:", resource.id);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] px-4 py-5 md:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-[#102B46]">Resources</h1>

          <p className="mt-1 text-xs text-slate-500">
            Find, share and organize academic study materials.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-lg bg-[#102B46] px-4 py-2.5 text-xs font-medium text-white transition hover:bg-[#1A4268]">
          <Upload size={14} />
          Upload Resource
        </button>
      </div>

      {/* Category Tabs */}
      <div className="mt-6 flex flex-wrap gap-1.5 border-b border-slate-200 pb-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`rounded-md border px-3 py-2 text-[11px] font-medium transition ${
              activeCategory === category
                ? "border-[#102B46] bg-[#102B46] text-white"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      {/* Search and Filters */}
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-[minmax(180px,1fr)_150px_160px]">
        {/* Search */}
        <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2">
          <Search size={14} className="shrink-0 text-slate-400" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search resources by title or topic..."
            className="w-full bg-transparent text-xs outline-none placeholder:text-slate-400"
          />
        </div>

        {/* Group */}
        <div className="flex min-w-0 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2">
          <span className="shrink-0 text-[10px] text-slate-500">Group</span>

          <select
            value={selectedGroup}
            onChange={(e) => setSelectedGroup(e.target.value)}
            className="min-w-0 flex-1 cursor-pointer bg-transparent text-[10px] text-slate-600 outline-none"
          >
            {groups.map((group) => (
              <option key={group} value={group}>
                {group}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div className="flex min-w-0 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2">
          <span className="shrink-0 text-[10px] text-slate-500">Sort</span>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="min-w-0 flex-1 cursor-pointer bg-transparent text-[10px] text-slate-600 outline-none"
          >
            <option value="Recently Uploaded">Recently Uploaded</option>

            <option value="Oldest Uploaded">Oldest Uploaded</option>

            <option value="Name">Name</option>
          </select>
        </div>
      </div>
      {/* Main Layout */}
      <div className="mt-5 grid grid-cols-1 items-start gap-4 xl:grid-cols-3">
        {/* Resource Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:col-span-2">
          {filteredResources.map((resource) => {
            const Icon = resource.icon;

            return (
              <article
                key={resource.id}
                className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
              >
                {/* Card Top */}
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-md ${resource.iconStyle}`}
                  >
                    <Icon size={15} />
                  </div>

                  <button className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                    <MoreVertical size={15} />
                  </button>
                </div>

                {/* Title and Description */}
                <h2 className="mt-3 break-words text-xs font-semibold leading-5 text-[#102B46]">
                  {resource.title}
                </h2>

                <p className="mt-1 line-clamp-3 text-[10px] leading-4 text-slate-500">
                  {resource.description}
                </p>

                {/* Resource Metadata */}
                <div className="mt-4">
                  <p className="text-[10px] font-medium text-[#315B83]">
                    {resource.group}
                  </p>

                  <p className="mt-1 text-[9px] text-slate-500">
                    {resource.uploader} · {resource.date} · {resource.size}
                  </p>
                </div>

                {/* Download */}
                <div className="mt-auto flex justify-end pt-3">
                  <button
                    onClick={() => handleDownload(resource)}
                    className="flex items-center gap-1.5 rounded-md border border-slate-200 bg-[#F8FAFD] px-3 py-1.5 text-[10px] font-medium text-[#315B83] transition hover:bg-[#EEF4FB]"
                  >
                    <Download size={12} />
                    Download
                  </button>
                </div>
              </article>
            );
          })}

          {filteredResources.length === 0 && (
            <div className="col-span-full rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <BookOpen size={28} className="mx-auto text-slate-400" />

              <h2 className="mt-3 text-sm font-semibold text-[#102B46]">
                No resources found
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Try another search or change your filters.
              </p>
            </div>
          )}
        </div>

        {/* Recent Uploads */}
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#102B46]">
              Recent Uploads
            </h2>

            <Clock size={14} className="text-slate-400" />
          </div>

          <div className="mt-4 space-y-3">
            {resources.slice(0, 5).map((resource) => {
              const Icon = resource.icon;

              return (
                <button
                  key={resource.id}
                  onClick={() => {
                    setSearch(resource.title);
                    setActiveCategory("All Resources");
                    setSelectedGroup("All Groups");
                  }}
                  className="flex w-full items-start gap-2.5 text-left"
                >
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${resource.iconStyle}`}
                  >
                    <Icon size={13} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="line-clamp-2 break-words text-[10px] font-medium leading-4 text-slate-700">
                      {resource.title}
                    </h3>

                    <p className="mt-0.5 text-[9px] text-slate-400">
                      {resource.date} · {resource.group}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
};

type FilterSelectProps = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

const FilterSelect = ({
  label,
  value,
  options,
  onChange,
}: FilterSelectProps) => {
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5">
      <span className="shrink-0 text-[10px] text-slate-500">{label}</span>

      <div className="relative min-w-0 flex-1">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none truncate bg-transparent pr-5 text-[10px] text-slate-600 outline-none"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <ChevronDown
          size={12}
          className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-slate-400"
        />
      </div>
    </div>
  );
};

export default Resources;
