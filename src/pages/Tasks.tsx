import { useState } from "react";
import {
  Plus,
  CheckCircle2,
  Clock,
  Circle,
  CalendarDays,
  ChevronDown,
  MoreVertical,
  Users,
  ClipboardList,
  AlertCircle,
} from "lucide-react";

type TaskStatus = "To Do" | "In Progress" | "Completed";

type Task = {
  id: number;
  title: string;
  group: string;
  dueDate: string;
  status: TaskStatus;
  priority: "High" | "Medium" | "Low";
  assignee: string;
};

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Responsive Portfolio Milestone",
    group: "Web Development",
    dueDate: "Dec 10, 2026",
    status: "To Do",
    priority: "High",
    assignee: "ZA",
  },
  {
    id: 2,
    title: "Database Normalization Assignment",
    group: "Database Management",
    dueDate: "Dec 15, 2026",
    status: "In Progress",
    priority: "Medium",
    assignee: "MC",
  },
  {
    id: 3,
    title: "REST API Authentication Lab",
    group: "Web Development",
    dueDate: "Dec 12, 2026",
    status: "To Do",
    priority: "High",
    assignee: "ZA",
  },
  {
    id: 4,
    title: "Operating Systems Research",
    group: "Operating Systems Study Group",
    dueDate: "Dec 20, 2026",
    status: "In Progress",
    priority: "Medium",
    assignee: "LP",
  },
  {
    id: 5,
    title: "JavaScript DOM Practice",
    group: "JavaScript Learners",
    dueDate: "Dec 5, 2026",
    status: "Completed",
    priority: "Low",
    assignee: "ZA",
  },
];

type Filter = "All Tasks" | TaskStatus;

const filters: Filter[] = ["All Tasks", "To Do", "In Progress", "Completed"];

const Tasks = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [activeFilter, setActiveFilter] = useState<Filter>("All Tasks");
  const [selectedGroup, setSelectedGroup] = useState("All Groups");

  const groups = [
    "All Groups",
    "Web Development",
    "Database Management",
    "Operating Systems Study Group",
    "JavaScript Learners",
  ];

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      activeFilter === "All Tasks" || task.status === activeFilter;

    const matchesGroup =
      selectedGroup === "All Groups" || task.group === selectedGroup;

    return matchesStatus && matchesGroup;
  });

  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter(
    (task) => task.status !== "Completed",
  ).length;
  const completedTasks = tasks.filter(
    (task) => task.status === "Completed",
  ).length;

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === "Completed" ? "To Do" : "Completed",
            }
          : task,
      ),
    );
  };

  const statusStyle = (status: TaskStatus) => {
    switch (status) {
      case "To Do":
        return "bg-rose-50 text-rose-600";
      case "In Progress":
        return "bg-blue-50 text-blue-600";
      case "Completed":
        return "bg-emerald-50 text-emerald-600";
    }
  };

  const priorityStyle = (priority: Task["priority"]) => {
    switch (priority) {
      case "High":
        return "bg-rose-50 text-rose-600";
      case "Medium":
        return "bg-amber-50 text-amber-700";
      case "Low":
        return "bg-slate-100 text-slate-500";
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] px-4 py-5 md:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-[#102B46]">Tasks</h1>

          <p className="mt-1 text-xs text-slate-500">
            Stay organized and keep track of your academic work.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-lg bg-[#102B46] px-4 py-2.5 text-xs font-medium text-white transition hover:bg-[#1A4268]">
          <Plus size={15} />
          Create Task
        </button>
      </div>

      {/* Summary Cards */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <SummaryCard
          title="Total Tasks"
          value={totalTasks}
          description="Across all your groups"
          icon={ClipboardList}
          iconStyle="bg-blue-50 text-blue-600"
        />

        <SummaryCard
          title="Pending Tasks"
          value={pendingTasks}
          description="To do and in progress"
          icon={Clock}
          iconStyle="bg-amber-50 text-amber-600"
        />

        <SummaryCard
          title="Completed Tasks"
          value={completedTasks}
          description="Successfully finished"
          icon={CheckCircle2}
          iconStyle="bg-emerald-50 text-emerald-600"
        />
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-1.5">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-md border px-3 py-2 text-[11px] font-medium transition ${
                activeFilter === filter
                  ? "border-[#102B46] bg-[#102B46] text-white"
                  : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-500">Group:</span>

          <div className="relative">
            <select
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
              className="appearance-none rounded-md border border-slate-200 bg-white py-2 pl-3 pr-8 text-[11px] text-slate-600 outline-none focus:border-[#7898BA]"
            >
              {groups.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>

            <ChevronDown
              size={13}
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-400"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-3">
        {/* Task List */}
        <div className="space-y-3 xl:col-span-2">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <button
                  onClick={() => toggleTask(task.id)}
                  className="mt-0.5 shrink-0 text-slate-400 transition hover:text-[#315B83]"
                  aria-label="Toggle task completion"
                >
                  {task.status === "Completed" ? (
                    <CheckCircle2 size={17} className="text-emerald-500" />
                  ) : (
                    <Circle size={17} />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h2
                      className={`text-xs font-semibold ${
                        task.status === "Completed"
                          ? "text-slate-400 line-through"
                          : "text-[#102B46]"
                      }`}
                    >
                      {task.title}
                    </h2>

                    <button className="shrink-0 text-slate-400 hover:text-slate-600">
                      <MoreVertical size={15} />
                    </button>
                  </div>

                  <p className="mt-1 text-[10px] text-slate-500">
                    {task.group} · Due {task.dueDate}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      <span
                        className={`rounded-md px-2 py-1 text-[9px] font-medium ${priorityStyle(
                          task.priority,
                        )}`}
                      >
                        {task.priority} Priority
                      </span>

                      <span
                        className={`rounded-md px-2 py-1 text-[9px] font-medium ${statusStyle(
                          task.status,
                        )}`}
                      >
                        {task.status}
                      </span>
                    </div>

                    <div className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[9px] font-semibold text-slate-600">
                      {task.assignee}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {filteredTasks.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <ClipboardList size={28} className="mx-auto text-slate-400" />

              <h3 className="mt-3 text-sm font-semibold text-[#102B46]">
                No tasks found
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                Try changing your filters.
              </p>
            </div>
          )}
        </div>

        {/* Upcoming Deadlines */}
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-[#102B46]">
            Upcoming Deadlines
          </h2>

          <div className="mt-4 space-y-3">
            {tasks
              .filter((task) => task.status !== "Completed")
              .slice(0, 4)
              .map((task, index) => (
                <div
                  key={task.id}
                  className="flex items-start gap-3 rounded-lg border border-slate-100 p-2.5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-slate-50 text-slate-500">
                    <CalendarDays size={15} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[11px] font-semibold text-slate-700">
                      {task.title}
                    </h3>

                    <p className="mt-1 text-[9px] text-slate-400">
                      {task.group}
                    </p>

                    <p className="mt-1 text-[9px] font-medium text-slate-500">
                      {task.dueDate}
                    </p>
                  </div>
                </div>
              ))}
          </div>

          <button className="mt-4 flex w-full items-center justify-center gap-1 rounded-lg bg-[#EEF4FB] py-2 text-[11px] font-medium text-[#315B83] transition hover:bg-[#DCEAF8]">
            View Calendar
            <ChevronDown size={13} />
          </button>
        </aside>
      </div>
    </div>
  );
};

type SummaryCardProps = {
  title: string;
  value: number;
  description: string;
  icon: React.ElementType;
  iconStyle: string;
};

const SummaryCard = ({
  title,
  value,
  description,
  icon: Icon,
  iconStyle,
}: SummaryCardProps) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] text-slate-500">{title}</p>

          <h2 className="mt-1 text-2xl font-bold text-[#102B46]">{value}</h2>
        </div>

        <div
          className={`flex h-9 w-9 items-center justify-center rounded-lg ${iconStyle}`}
        >
          <Icon size={17} />
        </div>
      </div>

      <p className="mt-2 text-[10px] text-slate-400">{description}</p>
    </div>
  );
};

export default Tasks;
