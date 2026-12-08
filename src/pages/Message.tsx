import { useState } from "react";
import type { FormEvent } from "react";
import {
  Search,
  Plus,
  Users,
  FileText,
  MoreHorizontal,
  Paperclip,
  Smile,
  Send,
  CheckCheck,
  ChevronRight,
  Download,
} from "lucide-react";

type Conversation = {
  id: string;
  name: string;
  type: "classroom" | "study";
  message: string;
  time: string;
  unread: number;
  members: number;
  icon: string;
};

type ChatMessage = {
  id: number;
  sender: string;
  initials: string;
  message: string;
  time: string;
  own: boolean;
};

const conversations: Conversation[] = [
  {
    id: "web-development",
    name: "Web Development",
    type: "classroom",
    message: "Have you checked the REST API notes?",
    time: "2:45 PM",
    unread: 2,
    members: 38,
    icon: "</>",
  },
  {
    id: "javascript",
    name: "JavaScript Learners",
    type: "study",
    message: "Anyone facing issues with async?",
    time: "1:30 PM",
    unread: 0,
    members: 27,
    icon: "JS",
  },
  {
    id: "database",
    name: "Database Management",
    type: "classroom",
    message: "SQL worksheet is shared now.",
    time: "12:15 PM",
    unread: 1,
    members: 42,
    icon: "DB",
  },
  {
    id: "operating-systems",
    name: "OS Study Group",
    type: "study",
    message: "Can someone explain deadlocks?",
    time: "Yesterday",
    unread: 0,
    members: 14,
    icon: "OS",
  },
  {
    id: "competitive",
    name: "Competitive Programmers",
    type: "study",
    message: "Today's contest starts at 6 PM.",
    time: "Yesterday",
    unread: 0,
    members: 19,
    icon: "CP",
  },
];

const initialMessages: ChatMessage[] = [
  {
    id: 1,
    sender: "Alex Martinez",
    initials: "AM",
    message:
      "Hey everyone! I've uploaded the REST API authentication notes. Please check them before tomorrow's lab.",
    time: "10:30 AM",
    own: false,
  },
  {
    id: 2,
    sender: "Michael Chen",
    initials: "MC",
    message:
      "Thanks Alex! I'll review them. Are we using JWT for the authentication task?",
    time: "10:32 AM",
    own: false,
  },
  {
    id: 3,
    sender: "You",
    initials: "Y",
    message:
      "Yes, I think JWT with access tokens is what we discussed in class.",
    time: "10:35 AM",
    own: true,
  },
  {
    id: 4,
    sender: "Alex Martinez",
    initials: "AM",
    message:
      "Correct. Also make sure to include password hashing using bcrypt.",
    time: "10:37 AM",
    own: false,
  },
];

const Messages = () => {
  const [selectedId, setSelectedId] = useState("web-development");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [message, setMessage] = useState("");
  const [messagesByConversation, setMessagesByConversation] = useState<
    Record<string, ChatMessage[]>
  >({
    "web-development": initialMessages,
  });

  // Each conversation keeps its own messages.
  const chatMessages = messagesByConversation[selectedId] ?? [];

  const selectedGroup = conversations.find(
    (conversation) => conversation.id === selectedId,
  );

  const filteredConversations = conversations.filter((conversation) => {
    const matchesSearch = conversation.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter = filter === "all" || conversation.unread > 0;

    return matchesSearch && matchesFilter;
  });

  const handleSendMessage = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedMessage = message.trim();
    if (!trimmedMessage) return;

    const newMessage: ChatMessage = {
      id: Date.now(),
      sender: "You",
      initials: "Y",
      message: trimmedMessage,
      time: "Just now",
      own: true,
    };

    setMessagesByConversation((prev) => ({
      ...prev,
      [selectedId]: [...(prev[selectedId] ?? []), newMessage],
    }));

    setMessage("");
  };

  return (
    <div className="flex h-[calc(100vh-150px)]  min-h-[530px] min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
      {/* LEFT: Conversations */}
      <aside className="flex w-[190px] shrink-0 flex-col border-r border-slate-200 bg-white sm:w-[260px]">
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
          {filteredConversations.map((conversation) => {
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

      {/* CENTER: Chat */}
      <main className="flex min-w-0 flex-1 flex-col">
        {/* Chat Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#102B46] text-xs font-semibold text-white">
              {selectedGroup?.icon}
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-xs font-semibold text-[#102B46]">
                {selectedGroup?.name}
              </h2>

              <p className="mt-1 text-[10px] text-slate-500">
                {selectedGroup?.members} members · Group chat
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="hidden rounded-lg border border-slate-200 px-3 py-1.5 text-[10px] font-medium text-slate-600 sm:block">
              Group details
            </button>

            <button className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100">
              <MoreHorizontal size={17} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-5 overflow-y-auto bg-[#FCFCFE] p-4">
          <div className="flex justify-center">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-[9px] text-slate-500">
              Today · Dec 7
            </span>
          </div>

          {chatMessages.map((chat) => (
            <div
              key={chat.id}
              className={`flex gap-2.5 ${
                chat.own ? "justify-end" : "justify-start"
              }`}
            >
              {!chat.own && (
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8EEF7] text-[9px] font-semibold text-[#315B83]">
                  {chat.initials}
                </div>
              )}

              <div className="max-w-[80%]">
                {!chat.own && (
                  <p className="mb-1 text-[10px] font-medium text-slate-600">
                    {chat.sender}
                  </p>
                )}

                <div
                  className={`rounded-xl px-3 py-2.5 text-xs leading-5 ${
                    chat.own
                      ? "rounded-br-sm bg-[#102B46] text-white"
                      : "rounded-tl-sm border border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  {chat.message}
                </div>

                <div
                  className={`mt-1 flex items-center gap-1 text-[9px] text-slate-400 ${
                    chat.own ? "justify-end" : ""
                  }`}
                >
                  {chat.time}

                  {chat.own && (
                    <CheckCheck size={12} className="text-[#527DA5]" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <form
          onSubmit={handleSendMessage}
          className="border-t border-slate-200 bg-white p-3"
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100"
            >
              <Paperclip size={16} />
            </button>

            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-xs outline-none focus:border-[#7898BA]"
            />

            <button
              type="button"
              className="hidden rounded-md p-1.5 text-slate-400 hover:bg-slate-100 sm:block"
            >
              <Smile size={16} />
            </button>

            <button
              type="submit"
              disabled={!message.trim()}
              className="flex items-center gap-1.5 rounded-lg bg-[#102B46] px-3 py-2.5 text-xs font-medium text-white transition hover:bg-[#1A4268] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={13} />
              <span className="hidden sm:inline">Send</span>
            </button>
          </div>
        </form>
      </main>

      {/* RIGHT: Group Info */}
      <aside className="hidden w-[230px] shrink-0 flex-col border-l border-slate-200 bg-white xl:flex">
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
            <h3 className="text-xs font-semibold text-[#102B46]">
              Shared Files
            </h3>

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
            A collaborative space for coursework, project discussions, and
            sharing resources with classmates.
          </p>

          <button className="mt-3 flex w-full items-center justify-center gap-1 rounded-lg bg-[#EEF4FB] py-2 text-[10px] font-medium text-[#315B83]">
            View Group Details
            <ChevronRight size={12} />
          </button>
        </div>
      </aside>
    </div>
  );
};

export default Messages;
