import { useState } from "react";
import {
  CalendarDays,
  Pin,
  FileText,
  MoreVertical,
  Download,
  ChevronRight,
  Bell,
  Clock,
} from "lucide-react";

type AnnouncementCategory = "College" | "My Groups";

type Announcement = {
  id: number;
  category: AnnouncementCategory;
  group?: string;
  title: string;
  description: string;
  date: string;
  author: string;
  attachment?: string;
  pinned?: boolean;
  important?: boolean;
};

const announcements: Announcement[] = [
  {
    id: 1,
    category: "College",
    title: "Semester Examination Schedule Released",
    description:
      "The Fall Semester examination timetable (Dec 14–26) has been published. Please verify your assigned lecture hall, reporting time, and bring your student ID.",
    date: "Dec 3, 2026 · 10:40 AM",
    author: "College Admin",
    attachment: "Fall_2026_Exam_Schedule.pdf",
    pinned: true,
    important: true,
  },
  {
    id: 2,
    category: "College",
    title: "Internal Assessment Submission Deadline",
    description:
      "All remaining internal assessment reports and lab records must be uploaded to the course portal before the final submission date.",
    date: "Dec 2, 2026 · 4:15 PM",
    author: "College Admin",
    attachment: "IA_Submission_Checklist.pdf",
    important: true,
  },
  {
    id: 3,
    category: "College",
    title: "College Technical Event Registration",
    description:
      "Team registrations for the Annual Northbridge Tech Symposium are now open. Register your team and report to the event coordination desk for details.",
    date: "Dec 1, 2026 · 9:00 AM",
    author: "Student Council",
  },
  {
    id: 4,
    category: "My Groups",
    group: "Web Development",
    title: "Web Development Workshop",
    description:
      "Hands-on API debugging and deployment clinic this Thursday in Training Room 302. Bring your laptop and project repository.",
    date: "Nov 30, 2026 · 2:30 PM",
    author: "Prof. Alex Brooks",
    attachment: "Workshop_Preparation.pdf",
  },
  {
    id: 5,
    category: "College",
    title: "Library Timings Updated",
    description:
      "Science Library floor 2 and 3 will remain open until 10:00 AM daily through the end of finals week.",
    date: "Nov 29, 2026 · 11:20 AM",
    author: "Northbridge Library",
    pinned: true,
  },
];

const tabs = ["All", "College", "My Groups", "Pinned"] as const;

type Tab = (typeof tabs)[number];

const Announcements = () => {
  const [activeTab, setActiveTab] = useState<Tab>("All");
  const [expandedIds, setExpandedIds] = useState<number[]>([]);

  const filteredAnnouncements = announcements.filter((announcement) => {
    if (activeTab === "All") return true;

    if (activeTab === "Pinned") {
      return announcement.pinned;
    }

    return announcement.category === activeTab;
  });

  const toggleReadMore = (id: number) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] px-4 py-5 md:px-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-[#102B46]">Announcements</h1>

        <p className="mt-1 text-xs text-slate-500">
          Stay updated with important college and group announcements.
        </p>
      </div>

      {/* Tabs */}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`rounded-md border px-3 py-1.5 text-[10px] font-medium transition ${
              activeTab === tab
                ? "border-[#102B46] bg-[#102B46] text-white"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main Layout */}
      <div className="mt-5 grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        {/* Announcement List */}
        <div className="space-y-3 lg:col-span-2">
          {filteredAnnouncements.map((announcement) => {
            const isExpanded = expandedIds.includes(announcement.id);

            return (
              <article
                key={announcement.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
              >
                {/* Card Header */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8EEF7] text-[#315B83]">
                      <Bell size={13} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-[10px] font-semibold text-[#102B46]">
                        {announcement.author}
                      </p>

                      <p className="mt-0.5 text-[9px] text-slate-400">
                        {announcement.date}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {announcement.important && (
                      <span className="rounded-md bg-rose-50 px-2 py-1 text-[9px] font-medium text-rose-600">
                        Important
                      </span>
                    )}

                    {announcement.pinned && (
                      <Pin size={13} className="text-[#315B83]" />
                    )}

                    <button className="rounded-md p-1 text-slate-400 hover:bg-slate-100">
                      <MoreVertical size={14} />
                    </button>
                  </div>
                </div>

                {/* Category */}
                <div className="mt-3">
                  <span className="rounded-md bg-slate-100 px-2 py-1 text-[9px] font-medium text-slate-600">
                    {announcement.category}
                  </span>

                  {announcement.group && (
                    <span className="ml-1 rounded-md bg-blue-50 px-2 py-1 text-[9px] font-medium text-blue-600">
                      {announcement.group}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h2 className="mt-2 text-xs font-semibold leading-5 text-[#102B46]">
                  {announcement.title}
                </h2>

                {/* Description */}
                <p
                  className={`mt-1 text-[10px] leading-4 text-slate-500 ${
                    isExpanded ? "" : "line-clamp-2"
                  }`}
                >
                  {announcement.description}
                </p>

                {/* Attachment */}
                {announcement.attachment && (
                  <div className="mt-3 flex items-center justify-between gap-2 rounded-md border border-slate-200 bg-[#F8FAFD] px-2.5 py-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-slate-500">
                        <FileText size={12} />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-[9px] font-medium text-slate-700">
                          {announcement.attachment}
                        </p>

                        <p className="text-[8px] text-slate-400">
                          PDF Document
                        </p>
                      </div>
                    </div>

                    <button
                      className="shrink-0 rounded-md p-1.5 text-slate-500 transition hover:bg-slate-200"
                      aria-label="Download attachment"
                    >
                      <Download size={12} />
                    </button>
                  </div>
                )}

                {/* Footer */}
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
                  <p className="truncate text-[9px] text-slate-400">
                    Published by {announcement.author}
                  </p>

                  <button
                    onClick={() => toggleReadMore(announcement.id)}
                    className="flex shrink-0 items-center gap-1 rounded-md bg-[#EEF4FB] px-2.5 py-1.5 text-[9px] font-medium text-[#315B83] transition hover:bg-[#DCEAF8]"
                  >
                    {isExpanded ? "Show Less" : "Read More"}
                    <ChevronRight size={11} />
                  </button>
                </div>
              </article>
            );
          })}

          {filteredAnnouncements.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <Bell size={25} className="mx-auto text-slate-400" />

              <h2 className="mt-3 text-sm font-semibold text-[#102B46]">
                No announcements
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                No announcements available in this category.
              </p>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <aside className="space-y-3">
          {/* Upcoming Events */}
          <SidebarCard
            title="Upcoming College Events"
            icon={<CalendarDays size={13} />}
          >
            <EventItem
              title="Annual Tech Symposium"
              description="Dec 10, 2026 · Main Auditorium"
              date="Dec 10"
            />

            <EventItem
              title="Web API Clinic"
              description="Dec 12, 2026 · Training Hall 302"
              date="Dec 12"
            />
          </SidebarCard>

          {/* Important Dates */}
          <SidebarCard
            title="Important Dates"
            icon={<CalendarDays size={13} />}
          >
            <DateItem
              title="IA Submission"
              description="All courses"
              date="Dec 8"
            />

            <DateItem
              title="Final Exam Schedule"
              description="College"
              date="Dec 14"
            />

            <DateItem
              title="Semester Ends"
              description="Academic Calendar"
              date="Dec 26"
            />
          </SidebarCard>

          {/* Recently Pinned */}
          <SidebarCard title="Recently Pinned" icon={<Pin size={13} />}>
            <div className="space-y-3">
              {announcements
                .filter((announcement) => announcement.pinned)
                .map((announcement) => (
                  <div key={announcement.id}>
                    <h3 className="text-[10px] font-medium leading-4 text-slate-700">
                      {announcement.title}
                    </h3>

                    <p className="mt-1 text-[9px] text-slate-400">
                      {announcement.category} ·{" "}
                      {announcement.date.split("·")[0]}
                    </p>
                  </div>
                ))}
            </div>
          </SidebarCard>
        </aside>
      </div>
    </div>
  );
};

/* Sidebar Card */
type SidebarCardProps = {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
};

const SidebarCard = ({ title, icon, children }: SidebarCardProps) => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-xs font-semibold text-[#102B46]">{title}</h2>

        <span className="text-slate-400">{icon}</span>
      </div>

      {children}
    </section>
  );
};

/* Event Item */
type EventItemProps = {
  title: string;
  description: string;
  date: string;
};

const EventItem = ({ title, description, date }: EventItemProps) => {
  return (
    <div className="mb-3 flex items-start justify-between gap-2 last:mb-0">
      <div>
        <h3 className="text-[10px] font-medium text-slate-700">{title}</h3>

        <p className="mt-1 text-[9px] leading-4 text-slate-400">
          {description}
        </p>
      </div>

      <span className="shrink-0 rounded-md bg-slate-100 px-1.5 py-1 text-[8px] font-medium text-slate-500">
        {date}
      </span>
    </div>
  );
};

/* Important Date Item */
type DateItemProps = {
  title: string;
  description: string;
  date: string;
};

const DateItem = ({ title, description, date }: DateItemProps) => {
  return (
    <div className="mb-3 flex items-center justify-between gap-2 last:mb-0">
      <div>
        <h3 className="text-[10px] font-medium text-slate-700">{title}</h3>

        <p className="mt-0.5 text-[9px] text-slate-400">{description}</p>
      </div>

      <span className="shrink-0 text-[9px] font-medium text-[#315B83]">
        {date}
      </span>
    </div>
  );
};

export default Announcements;
