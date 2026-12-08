import {
  UsersRound,
  ClipboardList,
  MessageSquare,
  BookOpen,
  Plus,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  CheckCircle2,
  Circle,
  FileText,
  Megaphone,
} from "lucide-react";



const groups = [
  {
    code: "CS 301",
    name: "Algorithms Study Circle",
    time: "Today · 4:00 PM",
    description:
      "Discussing the latest problem sets and dynamic programming problems.",
    members: 12,
    files: 3,
    color: "bg-blue-50 text-blue-700",
  },
  {
    code: "ST 201",
    name: "Probability & Inference Lab",
    time: "Today · 2:30 PM",
    description:
      "Reviewing statistics, probability distributions and lab exercises.",
    members: 8,
    files: 5,
    color: "bg-purple-50 text-purple-700",
  },
  {
    code: "CS 204",
    name: "Macroeconomics Seminar",
    time: "Tomorrow · 10:00 AM",
    description:
      "Preparing for the upcoming seminar and discussing market trends.",
    members: 14,
    files: 4,
    color: "bg-amber-50 text-amber-700",
  },
  {
    code: "CS 342",
    name: "HCI Design Team",
    time: "Today · 5:00 PM",
    description: "Working on the final prototype and usability testing.",
    members: 6,
    files: 2,
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    code: "CS 310",
    name: "Technical Writing Group",
    time: "Tomorrow · 1:00 PM",
    description: "Reviewing technical reports and improving documentation.",
    members: 9,
    files: 6,
    color: "bg-indigo-50 text-indigo-700",
  },
  {
    code: "CS 101",
    name: "Programming Fundamentals",
    time: "Friday · 11:00 AM",
    description: "Practicing programming basics and solving coding exercises.",
    members: 10,
    files: 3,
    color: "bg-rose-50 text-rose-700",
  },
];

const tasks = [
  {
    title: "Problem Set: Graph Algorithms",
    course: "CS 301",
    date: "Due Dec 4 · 11:59 PM",
    status: "Due Soon",
  },
  {
    title: "Lab 5: Monte Carlo Simulation",
    course: "ST 201",
    date: "Due Dec 5 · 10:00 AM",
    status: "In Progress",
  },
  {
    title: "Usability Study Results Deck",
    course: "CS 342",
    date: "Due Dec 6 · 3:00 PM",
    status: "In Progress",
  },
  {
    title: "Central Bank Policy Brief Draft",
    course: "EC 204",
    date: "Due Dec 8 · 11:59 PM",
    status: "Not Started",
  },
  {
    title: "Peer Code Review: Sorting Module",
    course: "CS 301",
    date: "Submitted Dec 2",
    status: "Completed",
  },
];

const announcements = [
  {
    category: "Academic",
    date: "2h ago",
    title: "Final Exam Schedule Published",
    description:
      "Official final exam schedule and room assignments have been published.",
  },
  {
    category: "Campus",
    date: "Yesterday",
    title: "Extended Study Hours",
    description:
      "The library will remain open until midnight during exam week.",
  },
  {
    category: "CS 301",
    date: "Dec 2",
    title: "TA Office Hours Moved to 3:00 PM",
    description:
      "Please note the updated office hours for this week's session.",
  },
  {
    category: "Department",
    date: "Nov 29",
    title: "Spring Research Fellowships Open",
    description:
      "Applications are now open for undergraduate research opportunities.",
  },
];

const Dashboard = () => {
  return (
    <div className="min-h-full bg-[#F7F8FC] text-[#1E293B]">
      <div className="mx-auto max-w-[1600px] space-y-5">
        {/* Welcome */}
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">Welcome back, Maya Chen</h1>
            <p className="mt-1 text-xs text-gray-500">
              Fall Semester 2026 · CS Department · Tuesday, Dec 3
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button className="rounded-md border border-gray-200 bg-white px-3 py-2 text-xs font-medium hover:bg-gray-50">
              Browse Courses
            </button>

            <button className="flex items-center gap-1.5 rounded-md bg-[#143057] px-3 py-2 text-xs font-medium text-white hover:bg-[#1d416f]">
              <Plus size={14} />
              New Study Group
            </button>
          </div>
        </section>

        {/* Summary Cards */}
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <SummaryCard
            title="Total Groups"
            value="5"
            description="2 study sessions scheduled today"
            icon={UsersRound}
            iconColor="bg-blue-50 text-blue-700"
          />

          <SummaryCard
            title="Pending Tasks"
            value="6"
            description="2 tasks due within the next 48 hours"
            icon={ClipboardList}
            iconColor="bg-amber-50 text-amber-700"
          />

          <SummaryCard
            title="Unread Messages"
            value="4"
            description="3 messages in your active groups"
            icon={MessageSquare}
            iconColor="bg-indigo-50 text-indigo-700"
          />
        </section>

        {/* Main Dashboard Grid */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,1fr)]">
          {/* Left Column */}
          <div className="min-w-0 space-y-5">
            {/* My Groups */}
            <section>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold">My Groups</h2>

                <button className="text-xs font-medium text-[#24558A] hover:underline">
                  View All Groups →
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {groups.map((group) => (
                  <article
                    key={group.code}
                    className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm transition hover:border-blue-200"
                  >
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${group.color}`}
                      >
                        {group.code}
                      </span>

                      <span className="text-[10px] text-gray-400">
                        {group.time}
                      </span>
                    </div>

                    <h3 className="text-xs font-semibold">{group.name}</h3>

                    <p className="mt-1.5 line-clamp-2 min-h-8 text-[11px] leading-4 text-gray-500">
                      {group.description}
                    </p>

                    <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2">
                      <div className="flex items-center gap-2 text-[10px] text-gray-500">
                        <span className="flex items-center gap-1">
                          <UsersRound size={12} />
                          {group.members} members
                        </span>

                        <span className="flex items-center gap-1">
                          <FileText size={12} />
                          {group.files} resources
                        </span>
                      </div>

                      <button className="rounded border border-gray-200 px-2 py-1 text-[10px] font-medium hover:bg-gray-50">
                        Open Group
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Upcoming Tasks */}
            <section>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold">Upcoming Tasks</h2>

                <button className="text-xs font-medium text-[#24558A] hover:underline">
                  View All →
                </button>
              </div>

              <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
                {tasks.map((task, index) => (
                  <div
                    key={task.title}
                    className={`flex items-center gap-3 px-3 py-3 ${
                      index !== tasks.length - 1
                        ? "border-b border-gray-100"
                        : ""
                    }`}
                  >
                    {task.status === "Completed" ? (
                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-emerald-600"
                      />
                    ) : (
                      <Circle size={16} className="shrink-0 text-gray-300" />
                    )}

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-xs font-medium">
                        {task.title}
                      </h3>

                      <p className="mt-1 text-[10px] text-gray-500">
                        {task.course} · {task.date}
                      </p>
                    </div>

                    <TaskStatus status={task.status} />
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Announcements */}
          <section className="min-w-0">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold">Recent Announcements</h2>

              <button className="text-xs font-medium text-[#24558A] hover:underline">
                View All →
              </button>
            </div>

            <div className="space-y-3">
              {announcements.map((announcement, index) => (
                <article
                  key={announcement.title}
                  className={`rounded-lg border bg-white p-3 shadow-sm ${
                    index === 0 ? "border-blue-200" : "border-gray-200"
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-600">
                      {announcement.category}
                    </span>

                    <span className="text-[10px] text-gray-400">
                      {announcement.date}
                    </span>
                  </div>

                  <h3 className="text-xs font-semibold">
                    {announcement.title}
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-4 text-gray-500">
                    {announcement.description}
                  </p>

                  <button className="mt-2 flex items-center gap-1 text-[10px] font-medium text-[#24558A] hover:underline">
                    Read More
                    <ArrowUpRight size={12} />
                  </button>
                </article>
              ))}
            </div>
          </section>
        </section>
      </div>
    </div>
  );
};

import type { LucideIcon } from "lucide-react";
import { useSelector } from "react-redux";

type SummaryCardProps = {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  iconColor: string;
};

const SummaryCard = ({
  title,
  value,
  description,
  icon: Icon,
  iconColor,
}: SummaryCardProps) => {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] text-gray-500">{title}</p>

          <p className="mt-1 text-xl font-bold">{value}</p>
        </div>

        <div
          className={`flex h-8 w-8 items-center justify-center rounded-md ${iconColor}`}
        >
          <Icon size={16} />
        </div>
      </div>

      <p className="mt-2 text-[10px] text-gray-500">{description}</p>
    </article>
  );
};

type TaskStatusProps = {
  status: string;
};

const TaskStatus = ({ status }: TaskStatusProps) => {
  const styles: Record<string, string> = {
    "Due Soon": "bg-amber-50 text-amber-700",
    "In Progress": "bg-blue-50 text-blue-700",
    "Not Started": "bg-gray-100 text-gray-600",
    Completed: "bg-emerald-50 text-emerald-700",
  };

  return (
    <span
      className={`shrink-0 rounded px-1.5 py-1 text-[9px] font-medium ${styles[status] ?? "bg-gray-100 text-gray-600"}`}
    >
      {status}
    </span>
  );
};

export default Dashboard;
