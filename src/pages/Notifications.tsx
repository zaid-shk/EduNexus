
import { useState } from "react";
import {
  Bell,
  MessageSquare,
  Users,
  CheckSquare,
  Megaphone,
  FileText,
  CalendarDays,
  CheckCheck,
  MoreHorizontal,
  Circle,
} from "lucide-react";

type NotificationType =
  | "Messages"
  | "Groups"
  | "Tasks"
  | "Announcements";

type Notification = {
  id: number;
  type: NotificationType;
  title: string;
  description: string;
  time: string;
  dateGroup: "Today" | "Yesterday" | "Earlier";
  sender: string;
  read: boolean;
  tags: string[];
  icon: typeof Bell;
};

const initialNotifications: Notification[] = [
  {
    id: 1,
    type: "Messages",
    title: "Maya Chen sent you a message",
    description:
      "Shared the updated REST API endpoint notes for our Web Development lab review.",
    time: "10:42 AM",
    dateGroup: "Today",
    sender: "MC",
    read: false,
    tags: ["Message", "Direct Message"],
    icon: MessageSquare,
  },
  {
    id: 2,
    type: "Tasks",
    title: "New task assigned: REST API Authentication Lab",
    description:
      "Assigned in Web Development. Due Dec 15, 2026. High priority lab submission.",
    time: "9:25 AM",
    dateGroup: "Today",
    sender: "WA",
    read: false,
    tags: ["Task", "Web Development"],
    icon: CheckSquare,
  },
  {
    id: 3,
    type: "Groups",
    title: "Rahul Sharma mentioned you in a group discussion",
    description:
      '"Zaid, can you review the JWT token expiry section in Web Development before Friday?"',
    time: "8:30 AM",
    dateGroup: "Today",
    sender: "RS",
    read: true,
    tags: ["Message", "Web Development"],
    icon: Users,
  },
  {
    id: 4,
    type: "Groups",
    title: "New resource uploaded to Database Management System",
    description:
      "Prof. Chen has uploaded DBMS Normalization Notes.pdf to the group resources.",
    time: "4:20 PM",
    dateGroup: "Yesterday",
    sender: "DB",
    read: true,
    tags: ["Group", "DBMS"],
    icon: FileText,
  },
  {
    id: 5,
    type: "Groups",
    title: "You were added to Web Development",
    description:
      "College Admin added you to the Web Development Classroom Group (38 members).",
    time: "11:05 AM",
    dateGroup: "Yesterday",
    sender: "WA",
    read: true,
    tags: ["Group", "Classroom Group"],
    icon: Users,
  },
  {
    id: 6,
    type: "Announcements",
    title: "College announcement: Examination Schedule Released",
    description:
      "Fall 2026 final examination timetable and room assignments are now posted by College Admin.",
    time: "Dec 1",
    dateGroup: "Earlier",
    sender: "CA",
    read: true,
    tags: ["Announcement", "Northbridge College"],
    icon: Megaphone,
  },
  {
    id: 7,
    type: "Tasks",
    title: "Responsive Portfolio Milestone marked complete",
    description:
      "Submitted in Web Development. All 4 major checklist items passed before the deadline.",
    time: "Nov 29",
    dateGroup: "Earlier",
    sender: "WA",
    read: true,
    tags: ["Task", "CS 301"],
    icon: CheckSquare,
  },
];

const filters = [
  "All",
  "Unread",
  "Messages",
  "Groups",
  "Tasks",
  "Announcements",
] as const;

type Filter = (typeof filters)[number];

const Notifications = () => {
  const [notifications, setNotifications] =
    useState<Notification[]>(initialNotifications);

  const [activeFilter, setActiveFilter] =
    useState<Filter>("All");

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const filteredNotifications = notifications.filter(
    (notification) => {
      if (activeFilter === "All") return true;

      if (activeFilter === "Unread") {
        return !notification.read;
      }

      return notification.type === activeFilter;
    }
  );

  const markAsRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const dateGroups = [
    "Today",
    "Yesterday",
    "Earlier",
  ] as const;

  return (
    <div className="min-h-screen bg-[#F8F9FC] px-4 py-5 md:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-[#102B46]">
            Notifications
          </h1>

          <p className="mt-1 text-xs text-slate-500">
            Stay informed about messages, tasks and group activities.
          </p>
        </div>

        <button
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CheckCheck size={14} />
          Mark all as read
        </button>
      </div>

      {/* Filters */}
      <div className="mt-5 flex flex-wrap gap-1.5 border-b border-slate-200 pb-3">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-md border px-3 py-1.5 text-[10px] font-medium transition ${
              activeFilter === filter
                ? "border-[#102B46] bg-[#102B46] text-white"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {filter}

            {filter === "Unread" && unreadCount > 0 && (
              <span className="ml-1.5 rounded-full bg-rose-100 px-1.5 py-0.5 text-[8px] text-rose-600">
                {unreadCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Notification List */}
      <div className="mt-5 space-y-5">
        {dateGroups.map((dateGroup) => {
          const groupNotifications = filteredNotifications.filter(
            (notification) =>
              notification.dateGroup === dateGroup
          );

          if (groupNotifications.length === 0) return null;

          return (
            <section key={dateGroup}>
              {/* Date Heading */}
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-xs font-semibold text-[#102B46]">
                  {dateGroup}
                </h2>

                <span className="text-[9px] text-slate-400">
                  {dateGroup === "Today"
                    ? "Dec 3, 2026"
                    : dateGroup === "Yesterday"
                    ? "Dec 2, 2026"
                    : "Nov 29 – Dec 1"}
                </span>
              </div>

              {/* Cards */}
              <div className="space-y-2">
                {groupNotifications.map((notification) => {
                  const Icon = notification.icon;

                  return (
                    <article
                      key={notification.id}
                      className={`rounded-xl border p-3 transition ${
                        notification.read
                          ? "border-slate-200 bg-white"
                          : "border-[#D8E5F4] bg-[#EEF4FB]"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {/* Icon */}
                        <div
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${
                            notification.read
                              ? "bg-slate-100 text-slate-500"
                              : "bg-white text-[#315B83]"
                          }`}
                        >
                          <Icon size={14} />
                        </div>

                        {/* Content */}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <h3
                                className={`text-[11px] font-semibold leading-4 ${
                                  notification.read
                                    ? "text-slate-700"
                                    : "text-[#102B46]"
                                }`}
                              >
                                {notification.title}
                              </h3>

                              <p className="mt-1 text-[10px] leading-4 text-slate-500">
                                {notification.description}
                              </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-2">
                              <span className="text-[9px] text-slate-400">
                                {notification.time}
                              </span>

                              {!notification.read && (
                                <Circle
                                  size={7}
                                  fill="currentColor"
                                  className="text-[#315B83]"
                                />
                              )}
                            </div>
                          </div>

                          {/* Footer */}
                          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap gap-1">
                              {notification.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-md bg-white/80 px-2 py-1 text-[9px] text-slate-500"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>

                            {!notification.read && (
                              <button
                                onClick={() =>
                                  markAsRead(notification.id)
                                }
                                className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[9px] font-medium text-slate-600 transition hover:bg-slate-50"
                              >
                                Mark as read
                              </button>
                            )}
                          </div>
                        </div>

                        {/* More */}
                        <button className="shrink-0 rounded-md p-1 text-slate-400 hover:bg-white">
                          <MoreHorizontal size={14} />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}

        {filteredNotifications.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <Bell
              size={26}
              className="mx-auto text-slate-400"
            />

            <h2 className="mt-3 text-sm font-semibold text-[#102B46]">
              No notifications
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              You're all caught up in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;
