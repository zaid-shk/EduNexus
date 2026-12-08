import { useState } from "react";
import { ArrowLeft, Camera, UserRound, CheckCircle, X } from "lucide-react";
import { Link } from "react-router";

const EditProfile = () => {
  const [showSuccess, setShowSuccess] = useState(true);

  const [formData, setFormData] = useState({
    fullName: "Maya Chen",
    email: "maya.chen@northbridge.edu",
    enrollmentNumber: "NB-2023-CS-045",
    department: "Computer Science",
    semester: "Semester 4",
    bio: "Computer Science undergraduate focused on web systems, relational databases and collaborative study groups. Always glad to review REST APIs and share structured notes.",
    college: "Northbridge College",
    currentSemester: "Semester 4 - Fall 2026",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log("Updated profile:", formData);
    setShowSuccess(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] px-4 py-5 md:px-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#102B46]">Edit Profile</h1>

          <p className="mt-1 text-xs text-slate-500">
            Keep your student profile information up to date.
          </p>
        </div>

        <Link
          to="/profile"
          className="flex items-center gap-1 text-[10px] font-medium text-[#315B83] hover:underline"
        >
          <ArrowLeft size={12} />
          Back to Profile
        </Link>
      </div>

      {/* Success Alert */}
      {showSuccess && (
        <div className="mt-4 flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5">
          <div className="flex items-center gap-2">
            <CheckCircle size={14} className="text-emerald-600" />

            <p className="text-[10px] font-medium text-emerald-700">
              Profile updated successfully.
            </p>
          </div>

          <button
            onClick={() => setShowSuccess(false)}
            className="text-emerald-600 hover:text-emerald-800"
          >
            <X size={13} />
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        {/* Profile Photo */}
        <section className="rounded-xl border border-slate-200 bg-white p-4">
          <h2 className="text-xs font-semibold text-[#102B46]">
            Profile Photo
          </h2>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E8EEF8] text-[#315B83]">
              <UserRound size={23} />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  className="flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1.5 text-[9px] font-medium text-slate-600 hover:bg-slate-50"
                >
                  <Camera size={11} />
                  Change Photo
                </button>

                <button
                  type="button"
                  className="text-[9px] font-medium text-rose-600 hover:underline"
                >
                  Remove Photo
                </button>
              </div>

              <p className="mt-1.5 text-[9px] text-slate-400">
                Supported: JPG, PNG
              </p>
            </div>
          </div>
        </section>

        {/* Personal Information */}
        <section className="rounded-xl border border-slate-200 bg-white p-4">
          <h2 className="text-xs font-semibold text-[#102B46]">
            Personal Information
          </h2>

          <div className="mt-3 grid grid-cols-1 gap-3 border-t border-slate-100 pt-3 sm:grid-cols-2">
            <FormField
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
            />

            <FormField
              label="Email Address"
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email"
            />

            <FormField
              label="Enrollment Number"
              name="enrollmentNumber"
              value={formData.enrollmentNumber}
              onChange={handleChange}
            />

            <FormField
              label="Department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              select
              options={[
                "Computer Science",
                "Information Technology",
                "Mechanical Engineering",
                "Electrical Engineering",
              ]}
            />

            <FormField
              label="Semester"
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              select
              options={[
                "Semester 1",
                "Semester 2",
                "Semester 3",
                "Semester 4",
                "Semester 5",
                "Semester 6",
              ]}
            />

            {/* Bio */}
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-[10px] font-medium text-slate-600">
                Bio
              </label>

              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows={3}
                className="w-full resize-none rounded-md border border-slate-200 bg-[#F8F9FC] px-3 py-2 text-[10px] leading-4 text-slate-700 outline-none transition focus:border-[#315B83] focus:ring-1 focus:ring-[#315B83]/20"
              />
            </div>
          </div>
        </section>

        {/* Academic Information */}
        <section className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold text-[#102B46]">
              Academic Information
            </h2>

            <span className="text-[9px] text-slate-400">Read-only</span>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 border-t border-slate-100 pt-3 sm:grid-cols-3">
            <FormField
              label="College Name"
              name="college"
              value={formData.college}
              onChange={handleChange}
              disabled
            />

            <FormField
              label="Department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              disabled
            />

            <FormField
              label="Current Semester"
              name="currentSemester"
              value={formData.currentSemester}
              onChange={handleChange}
              disabled
            />
          </div>
        </section>

        {/* Footer Actions */}
        <div className="flex justify-end gap-2 border-t border-slate-200 pt-3">
          <Link
            to="/profile"
            className="rounded-md border border-slate-200 bg-white px-3 py-2 text-[10px] font-medium text-slate-600 transition hover:bg-slate-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="rounded-md bg-[#102B46] px-4 py-2 text-[10px] font-medium text-white transition hover:bg-[#1A4268]"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

/* Reusable Form Field */
type FormFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;
  type?: string;
  select?: boolean;
  options?: string[];
  disabled?: boolean;
};

const FormField = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  select = false,
  options = [],
  disabled = false,
}: FormFieldProps) => {
  return (
    <div className="min-w-0">
      <label className="mb-1.5 block text-[10px] font-medium text-slate-600">
        {label}
      </label>

      {select ? (
        <select
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className="w-full rounded-md border border-slate-200 bg-[#F8F9FC] px-2.5 py-2 text-[10px] text-slate-700 outline-none transition focus:border-[#315B83] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className="w-full rounded-md border border-slate-200 bg-[#F8F9FC] px-2.5 py-2 text-[10px] text-slate-700 outline-none transition focus:border-[#315B83] disabled:cursor-not-allowed disabled:opacity-70"
        />
      )}
    </div>
  );
};

export default EditProfile;
