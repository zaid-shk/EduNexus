import {
  ArrowLeft,
  Users,
  MoreVertical,
  Check,
  Eye,
  MessageSquare,
  FolderOpen,
  SquareCheck,
  UserRound,
  FileText,
  CircleCheck,
  Circle,
  ArrowUpRight,
} from "lucide-react";

import { useNavigate } from "react-router";

const GroupDetails = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F8F9FC] px-4 py-5 md:px-6">
      {/* Back */}
      <button
        onClick={() => navigate("/mygroup")}
        className="mb-4 flex items-center gap-1.5 text-xs text-slate-500 transition hover:text-[#143057]"
      >
        <ArrowLeft size={13} />
        Back to My Groups
      </button>

      {/* Group Header */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#102B46] text-white">
              <Code2Icon />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-base font-semibold text-[#102B46]">
                  Web Development
                </h1>

                <span className="rounded-md bg-[#EEF4FB] px-2 py-1 text-[10px] font-medium text-[#315B83]">
                  Classroom
                </span>
              </div>

              <p className="mt-1 text-xs text-slate-500">
                Full-stack coursework covering responsive layouts, REST APIs,
                and semester project reviews.
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-3 text-[10px] text-slate-500">
                <span className="flex items-center gap-1">
                  <Users size={12} />
                  38 members
                </span>

                <span className="flex items-center gap-1">
                  <UserRound size={12} />
                  Created by College Admin
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600">
              <Check size={13} />
              Joined
            </button>

            <button className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50">
              <MoreVertical size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-4 flex gap-5 overflow-x-auto border-b border-slate-200">
        {[
          { label: "Overview", icon: Eye, active: true },
          { label: "Chat", icon: MessageSquare },
          { label: "Resources", icon: FolderOpen },
          { label: "Tasks", icon: SquareCheck },
          { label: "Members", icon: Users },
        ].map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.label}
              className={`flex shrink-0 items-center gap-1.5 border-b-2 pb-3 text-xs ${
                tab.active
                  ? "border-[#143057] font-semibold text-[#143057]"
                  : "border-transparent text-slate-500 hover:text-[#143057]"
              }`}
            >
              <Icon size={13} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main Grid */}
      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        {/* Left Column */}
        <div className="space-y-4 xl:col-span-2">
          {/* About Group */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold text-[#102B46]">
              About Group
            </h2>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              This classroom workspace supports CS 301 Web Development students
              with weekly coursework, collaborative projects, and semester
              deliverables.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-y-3 border-b border-slate-100 pb-4 text-xs">
              <span className="text-slate-500">Department</span>
              <span className="font-medium text-slate-700">
                Computer Science
              </span>

              <span className="text-slate-500">Course / Semester</span>
              <span className="font-medium text-slate-700">
                Web Development · Semester 4
              </span>

              <span className="text-slate-500">Group Type</span>
              <span className="font-medium text-slate-700">Classroom</span>

              <span className="text-slate-500">Created On</span>
              <span className="font-medium text-slate-700">
                15 September 2026
              </span>
            </div>

            <h3 className="mt-4 text-xs font-semibold text-[#102B46]">
              Group Rules
            </h3>

            <div className="mt-3 space-y-2">
              {[
                "Share resources and course materials responsibly.",
                "Keep discussions constructive and on-topic.",
                "Submit project updates before assigned deadlines.",
              ].map((rule, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2 text-xs text-slate-500"
                >
                  <CircleCheck
                    size={13}
                    className="mt-0.5 shrink-0 text-[#6387B2]"
                  />
                  {rule}
                </div>
              ))}
            </div>
          </section>

          {/* Recent Activity */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold text-[#102B46]">
              Recent Activity
            </h2>

            <div className="mt-4 space-y-4">
              {[
                {
                  title: "A new resource was uploaded",
                  description: "React Hooks revision sheet · PDF · 1.2 MB",
                  time: "Today, 10:30 AM",
                },
                {
                  title: "A task was completed",
                  description:
                    "College Admin assigned Responsive Portfolio Milestone",
                  time: "Yesterday",
                },
                {
                  title: "A new announcement was posted",
                  description:
                    "All office hours extended for final project check-ins",
                  time: "Yesterday",
                },
              ].map((activity, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF4FB] text-[#315B83]">
                    <Circle size={12} />
                  </div>

                  <div>
                    <h3 className="text-xs font-medium text-slate-700">
                      {activity.title}
                    </h3>

                    <p className="mt-1 text-[11px] text-slate-500">
                      {activity.description}
                    </p>

                    <p className="mt-1 text-[10px] text-slate-400">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Upcoming Tasks */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#102B46]">
                Upcoming Tasks
              </h2>

              <button className="text-xs font-medium text-[#315B83]">
                View All
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {[
                {
                  title: "Responsive Portfolio Milestone",
                  date: "Due Dec 10, 2026",
                  status: "Due Soon",
                  color: "bg-amber-50 text-amber-700",
                },
                {
                  title: "REST API Authentication Lab",
                  date: "Due Dec 15, 2026",
                  status: "In Progress",
                  color: "bg-blue-50 text-blue-700",
                },
                {
                  title: "Semantic HTML & Accessibility Audit",
                  date: "Submitted Dec 1",
                  status: "Completed",
                  color: "bg-emerald-50 text-emerald-700",
                },
              ].map((task, index) => (
                <div
                  key={index}
                  className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="text-xs font-medium text-slate-700">
                      {task.title}
                    </h3>

                    <p className="mt-1 text-[10px] text-slate-500">
                      {task.date}
                    </p>
                  </div>

                  <span
                    className={`w-fit rounded-md px-2 py-1 text-[10px] font-medium ${task.color}`}
                  >
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Recent Resources */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#102B46]">
                Recent Resources
              </h2>

              <button className="text-xs font-medium text-[#315B83]">
                View All
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {[
                "REST API Lab on Auth",
                "Flexbox & Grid Notes",
                "Express Boilerplate",
              ].map((resource, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-lg border border-slate-100 p-2.5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-slate-50 text-slate-500">
                    <FileText size={15} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-xs font-medium text-slate-700">
                      {resource}
                    </h3>

                    <p className="mt-1 text-[10px] text-slate-400">
                      Uploaded Dec 3 · PDF
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Group Members */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#102B46]">
                Group Members
              </h2>

              <span className="text-[10px] text-slate-400">38 total</span>
            </div>

            <div className="mt-4 space-y-3">
              {[
                { name: "Alex Martinez", role: "Group Admin", initials: "AM" },
                { name: "Michael Chen", role: "Frontend Dev", initials: "MC" },
                {
                  name: "James Carter",
                  role: "UI/UX Designer",
                  initials: "JC",
                },
                { name: "Liam Patel", role: "Student", initials: "LP" },
              ].map((member) => (
                <div key={member.name} className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8EEF7] text-[10px] font-semibold text-[#315B83]">
                    {member.initials}
                  </div>

                  <div>
                    <h3 className="text-xs font-medium text-slate-700">
                      {member.name}
                    </h3>

                    <p className="mt-0.5 text-[10px] text-slate-400">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-4 flex items-center gap-1 text-xs font-medium text-[#315B83]">
              View All Members
              <ArrowUpRight size={13} />
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};

const Code2Icon = () => (
  <span className="text-sm font-semibold">&lt;/&gt;</span>
);

export default GroupDetails;
