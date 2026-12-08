import { ChevronRight, Download, FileText } from "lucide-react";

const GroupInfo = ({ selectedGroup, isInfoOpen }: any) => {
  return (
    <aside
      className={`
  fixed right-0 top-0 z-50 h-screen w-[230px]
  flex flex-col overflow-y-auto
  border-l border-slate-200 bg-white
  transition-transform duration-300
  xl:static xl:h-auto xl:translate-x-0
  ${isInfoOpen ? "translate-x-0" : "translate-x-full"}
`}
    >
      <div className="border-b border-slate-100 p-4 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#102B46] text-sm font-semibold text-white">
          {selectedGroup?.icon}
        </div>

        <h2 className="mt-3 text-xs font-semibold text-[#102B46]">
          {selectedGroup?.name}
        </h2>

        <p className="mt-1 text-[10px] text-slate-500">
          {selectedGroup?.members} members
        </p>
      </div>

      {/* Members */}
      <div className="border-b border-slate-100 p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold text-[#102B46]">Members</h3>

          <button className="text-[10px] text-slate-400">See all</button>
        </div>

        <div className="mt-3 flex items-center">
          {["AM", "MC", "JC", "LP", "SK"].map((member, index) => (
            <div
              key={member}
              className={`-ml-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[8px] font-semibold ${
                index === 0
                  ? "bg-[#DCE8F6] text-[#315B83]"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {member}
            </div>
          ))}

          <span className="ml-2 text-[9px] text-slate-500">
            +{Math.max((selectedGroup?.members ?? 0) - 5, 0)}
          </span>
        </div>
      </div>

      {/* Shared Files */}
      <div className="border-b border-slate-100 p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold text-[#102B46]">Shared Files</h3>

          <button className="text-[10px] text-slate-400">View all</button>
        </div>

        <div className="mt-3 space-y-2">
          {[
            "REST API Authentication.pdf",
            "Flexbox & Grid Notes.pdf",
            "Express Boilerplate.zip",
          ].map((file) => (
            <div
              key={file}
              className="flex items-center gap-2 rounded-lg border border-slate-200 p-2"
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-500">
                <FileText size={13} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[9px] font-medium text-slate-700">
                  {file}
                </p>

                <p className="mt-0.5 text-[8px] text-slate-400">
                  Shared resource
                </p>
              </div>

              <Download size={12} className="shrink-0 text-slate-400" />
            </div>
          ))}
        </div>
      </div>

      {/* Group Info */}
      <div className="p-4">
        <h3 className="text-xs font-semibold text-[#102B46]">Group Info</h3>

        <p className="mt-2 text-[10px] leading-5 text-slate-500">
          A collaborative space for coursework, project discussions, and sharing
          resources with classmates.
        </p>

        <button className="mt-3 flex w-full items-center justify-center gap-1 rounded-lg bg-[#EEF4FB] py-2 text-[10px] font-medium text-[#315B83]">
          View Group Details
          <ChevronRight size={12} />
        </button>
      </div>
    </aside>
  );
};

export default GroupInfo;
