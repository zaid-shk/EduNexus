import {
  UserRound,
  Pencil,
  GraduationCap,
  BookOpen,
  CheckSquare,
  FolderOpen,
  UsersRound,
  CalendarDays,
  Mail,
  Hash,
  ChevronRight,
  Building2,
} from "lucide-react";
import { Link } from "react-router";

const profile = {
  name: "Maya Chen",
  role: "Student",
  department: "Computer Science",
  semester: 4,
  enrollmentNumber: "NB-2023-CS-045",
  email: "maya.chen@northbridge.edu",
  campus: "Northbridge College",
  joined: "Sep 2023",
  graduation: "Jun 2027",
  bio: "Computer Science undergraduate focused on web systems, relational databases and collaborative study groups. Always glad to review REST APIs and share structured notes.",
};

const stats = [
  {
    title: "Courses Joined",
    value: 6,
    icon: BookOpen,
    iconStyle: "bg-blue-50 text-blue-600",
  },
  {
    title: "Tasks Completed",
    value: 24,
    icon: CheckSquare,
    iconStyle: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Resources Shared",
    value: 14,
    icon: FolderOpen,
    iconStyle: "bg-blue-50 text-blue-600",
  },
];

const groups = [
  {
    name: "Web Development",
    members: 38,
  },
  {
    name: "Database Management System",
    members: 42,
  },
  {
    name: "Computer Science Semester 4",
    members: 64,
  },
  {
    name: "JavaScript Learners",
    members: 27,
  },
  {
    name: "Operating Systems Study Group",
    members: 19,
  },
];

const Profile = () => {
  return (
    <div className="min-h-screen bg-[#F8F9FC] px-4 py-5 md:px-6">
      {/* Profile Header */}
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
        <div className="flex min-w-0 items-center gap-3">
          {/* Avatar */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E8EEF8] text-[#315B83]">
            <UserRound size={25} />
          </div>

          {/* User Details */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-sm font-bold text-[#102B46]">
                {profile.name}
              </h1>

              <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[9px] font-medium text-blue-600">
                {profile.role}
              </span>
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-slate-500">
              <span className="flex items-center gap-1">
                <GraduationCap size={12} />
                {profile.department}
              </span>

              <span className="flex items-center gap-1">
                <BookOpen size={12} />
                Semester {profile.semester}
              </span>
            </div>

            <p className="mt-1 flex items-center gap-1 text-[9px] text-slate-400">
              <Hash size={11} />
              {profile.enrollmentNumber}
            </p>
          </div>
        </div>

        <Link
          to={"/editprofile"}
          className="flex items-center justify-center gap-2 rounded-md bg-[#102B46] px-3 py-2 text-[10px] font-medium text-white transition hover:bg-[#1A4268]"
        >
          <Pencil size={12} />
          Edit Profile
        </Link>
      </section>

      {/* Statistics */}
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3"
            >
              <div>
                <p className="text-[10px] text-slate-500">{stat.title}</p>

                <h2 className="mt-1 text-lg font-bold text-[#102B46]">
                  {stat.value}
                </h2>
              </div>

              <div
                className={`flex h-8 w-8 items-center justify-center rounded-md ${stat.iconStyle}`}
              >
                <Icon size={15} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="mt-3 grid grid-cols-1 items-start gap-3 lg:grid-cols-3">
        {/* Personal Information */}
        <section className="rounded-xl border border-slate-200 bg-white p-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold text-[#102B46]">
              Personal Information
            </h2>

            <button className="flex items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-[9px] font-medium text-slate-600 transition hover:bg-slate-50">
              <Pencil size={11} />
              Edit
            </button>
          </div>

          {/* Information Grid */}
          <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
            <InfoItem label="Full Name" value={profile.name} />

            <InfoItem label="Email Address" value={profile.email} />

            <InfoItem
              label="Enrollment Number"
              value={profile.enrollmentNumber}
            />

            <InfoItem label="Department" value={profile.department} />

            <InfoItem label="Semester" value={`Semester ${profile.semester}`} />
          </div>

          {/* Bio */}
          <div className="mt-4 border-t border-slate-100 pt-3">
            <p className="text-[10px] font-medium text-slate-500">Bio</p>

            <p className="mt-1 text-[10px] leading-4 text-slate-600">
              {profile.bio}
            </p>
          </div>
        </section>

        {/* Right Column */}
        <div className="space-y-3">
          {/* Academic Information */}
          <section className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold text-[#102B46]">
                Academic Information
              </h2>

              <Building2 size={13} className="text-slate-400" />
            </div>

            <div className="mt-4 space-y-3">
              <InfoItem label="College Name" value={profile.campus} />

              <InfoItem label="Department" value={profile.department} />

              <InfoItem
                label="Current Semester"
                value={`Semester ${profile.semester}`}
              />

              <InfoItem label="Joined At" value={profile.joined} />

              <InfoItem
                label="Expected Graduation"
                value={profile.graduation}
              />
            </div>
          </section>

          {/* My Groups */}
          <section className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold text-[#102B46]">
                My Groups
              </h2>

              <button className="text-[9px] font-medium text-[#315B83] hover:underline">
                View All
              </button>
            </div>

            <div className="mt-3 space-y-3">
              {groups.map((group) => (
                <div
                  key={group.name}
                  className="flex items-start justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium text-slate-700">
                      {group.name}
                    </p>

                    <p className="mt-0.5 flex items-center gap-1 text-[9px] text-slate-400">
                      <UsersRound size={10} />
                      {group.members} members
                    </p>
                  </div>

                  <ChevronRight size={13} className="shrink-0 text-slate-400" />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

/* Reusable Information Item */
type InfoItemProps = {
  label: string;
  value: string;
};

const InfoItem = ({ label, value }: InfoItemProps) => {
  return (
    <div className="min-w-0">
      <p className="text-[9px] font-medium text-slate-400">{label}</p>

      <p className="mt-1 break-words text-[10px] font-medium text-slate-700">
        {value}
      </p>
    </div>
  );
};

export default Profile;
