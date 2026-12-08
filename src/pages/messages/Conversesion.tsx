import { Plus, Search } from "lucide-react";

const Conversesion = ({
  search,
  setSearch,
  filter,
  setFilter,
  filteredConversations,
  selectedId,
  setSelectedId,
  isConvoOpen,
}: any) => {
  return (
    <aside
      className={`
    flex w-full shrink-0 flex-col 
    border-r border-slate-200 bg-white
    md:w-[190px] sm:md:w-[260px]
    ${isConvoOpen ? "flex" : "hidden"}
    md:flex
  `}
    >
      <div className="border-b border-slate-100 p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-base font-semibold text-[#102B46]">Messages</h1>

          <button className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100">
            <Plus size={17} />
          </button>
        </div>

        <div className="mt-3 flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
          <Search size={14} className="text-slate-400" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search conversations..."
            className="w-full bg-transparent text-xs outline-none placeholder:text-slate-400"
          />
        </div>

        <div className="mt-3 flex rounded-lg bg-slate-100 p-1">
          <button
            onClick={() => setFilter("all")}
            className={`flex-1 rounded-md py-1.5 text-xs ${
              filter === "all"
                ? "bg-white font-medium text-[#102B46] shadow-sm"
                : "text-slate-500"
            }`}
          >
            All
          </button>

          <button
            onClick={() => setFilter("unread")}
            className={`flex-1 rounded-md py-1.5 text-xs ${
              filter === "unread"
                ? "bg-white font-medium text-[#102B46] shadow-sm"
                : "text-slate-500"
            }`}
          >
            Unread
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {filteredConversations.map((conversation: any) => {
          const isSelected = selectedId === conversation.id;

          return (
            <button
              key={conversation.id}
              onClick={() => setSelectedId(conversation.id)}
              className={`flex w-full items-start gap-3 border-b border-slate-100 px-3 py-3 text-left transition ${
                isSelected ? "bg-[#EEF4FB]" : "hover:bg-slate-50"
              }`}
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[10px] font-semibold ${
                  isSelected
                    ? "bg-[#102B46] text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {conversation.icon}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="truncate text-xs font-semibold text-[#102B46]">
                    {conversation.name}
                  </h2>

                  <span className="shrink-0 text-[9px] text-slate-400">
                    {conversation.time}
                  </span>
                </div>

                <p className="mt-1 truncate text-[10px] text-slate-500">
                  {conversation.message}
                </p>

                <div className="mt-1.5 flex items-center justify-between">
                  <span className="text-[9px] capitalize text-slate-400">
                    {conversation.type}
                  </span>

                  {conversation.unread > 0 && (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#315B83] px-1 text-[9px] text-white">
                      {conversation.unread}
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
};

export default Conversesion;
