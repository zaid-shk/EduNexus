import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import type { AppDispatch } from "../utils/redux/store/store";
import { setActiveUrl } from "../utils/redux/store/slices/LinkSlice";

import {
  Users,
  Plus,
  ArrowUpRight,
  Database,
  GraduationCap,
  Code2,
  Cpu,
  BookOpen,
  Braces,
  Clock,
  Image,
  ChevronRight,
} from "lucide-react";

type GroupType = "classroom" | "study";

type Group = {
  id: string;
  name: string;
  description: string;
  type: GroupType;
  members: number;
  activity: string;
  icon: React.ElementType;
};

const groups: Group[] = [
  {
    id: "web-development",
    name: "Web Development",
    description:
      "Full-stack coursework covering responsive layouts, REST APIs, and semester project reviews.",
    type: "classroom",
    members: 38,
    activity: "New lab guide posted 1h ago",
    icon: Code2,
  },
  {
    id: "database-management",
    name: "Database Management System",
    description:
      "Relational modeling, SQL query optimization, and transaction concurrency discussions.",
    type: "classroom",
    members: 42,
    activity: "SQL worksheet shared 3h ago",
    icon: Database,
  },
  {
    id: "computer-science",
    name: "Computer Science Semester 4",
    description:
      "Cohort hub for lecture schedules, shared course syllabi, and department notices.",
    type: "classroom",
    members: 64,
    activity: "Exam timetable updated yesterday",
    icon: GraduationCap,
  },
  {
    id: "competitive-programming",
    name: "Competitive Programming",
    description:
      "Weekly timed problem sets, graph theory drills, and algorithm walkthroughs.",
    type: "study",
    members: 19,
    activity: "Contest solutions posted 45m ago",
    icon: Image,
  },
  {
    id: "operating-systems",
    name: "Operating Systems Study Group",
    description:
      "Peer review on process scheduling, virtual memory paging, and deadlock labs.",
    type: "study",
    members: 14,
    activity: "Thread lab notes uploaded 2h ago",
    icon: Cpu,
  },
  {
    id: "javascript-learners",
    name: "JavaScript Learners",
    description:
      "Async patterns, DOM fundamentals, and collaborative mini-project feedback.",
    type: "study",
    members: 27,
    activity: "Async Q&A thread active now",
    icon: Braces,
  },
];

type Filter = "all" | "classroom" | "study";

const filters: { label: string; value: Filter }[] = [
  { label: "All Groups", value: "all" },
  { label: "Classroom Groups", value: "classroom" },
  { label: "Study Groups", value: "study" },
];

const MyGroups = () => {
  const [activeFilter, setActiveFilter] = useState<Filter>("all");

  //   const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const filteredGroups = groups.filter((group) => {
    if (activeFilter === "all") return true;
    return group.type === activeFilter;
  });

  const handleNavigate = (url: string) => {
    // dispatch(setActiveUrl(url));
    navigate(url);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] px-3 py-2 md:px-1">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#102B46]">
            My Groups
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Collaborate, learn and share with your classmates.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => handleNavigate("/groups/join")}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-[#102B46] transition hover:bg-slate-50"
          >
            Join Group
          </button>

          <button
            onClick={() => handleNavigate("/groups/create")}
            className="flex items-center gap-2 rounded-lg bg-[#102B46] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#1A4268]"
          >
            <Plus size={16} />
            Create Group
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-7 flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.value;

            const count =
              filter.value === "all"
                ? groups.length
                : groups.filter((group) => group.type === filter.value).length;

            return (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition ${
                  isActive
                    ? "border-[#102B46] bg-[#102B46] text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                {filter.label}

                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] ${
                    isActive
                      ? "bg-white/15 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-slate-500">
          Showing {filteredGroups.length} groups
        </p>
      </div>

      {/* Groups Grid */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filteredGroups.map((group) => {
          const Icon = group.icon;

          return (
            <div
              key={group.id}
              className="flex min-h-[190px] flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              {/* Card top */}
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#102B46] text-white">
                  <Icon size={18} />
                </div>

                <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium capitalize text-slate-600">
                  {group.type}
                </span>
              </div>

              {/* Group info */}
              <div className="mt-3">
                <h2 className="text-sm font-semibold text-[#102B46]">
                  {group.name}
                </h2>

                <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">
                  {group.description}
                </p>
              </div>

              {/* Activity */}
              <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-500">
                <Clock size={13} className="shrink-0" />
                <span className="truncate">{group.activity}</span>
              </div>

              {/* Card bottom */}
              <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                  <Users size={14} />
                  <span>{group.members} members</span>
                </div>

                <button
                  onClick={() => handleNavigate(`/groups/${group.id}`)}
                  className="flex items-center gap-1 rounded-md bg-[#EEF4FB] px-3 py-1.5 text-[11px] font-semibold text-[#183C5E] transition hover:bg-[#DCEAF8]"
                >
                  View Group
                  <ChevronRight size={13} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty state */}
      {filteredGroups.length === 0 && (
        <div className="mt-10 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <Users className="mx-auto text-slate-400" size={28} />

          <h3 className="mt-3 font-semibold text-[#102B46]">No groups found</h3>

          <p className="mt-1 text-sm text-slate-500">
            Try selecting another group category.
          </p>
        </div>
      )}
    </div>
  );
};

export default MyGroups;
