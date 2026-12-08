import { useState } from "react";
import type { FormEvent } from "react";
import {
  Paperclip,
  Smile,
  Send,
  CheckCheck,
  Info,
  ArrowLeft,
} from "lucide-react";
import GroupInfo from "./messages/GroupInfo";
import Conversesion from "./messages/Conversesion";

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

  const [isConvoOpen, setIsConvoOpen] = useState(false);

  const [isInfoOpen, setIsInfoOpen] = useState(false);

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
    <>
      <div className="flex lg:h-[calc(100vh-150px)] md:h-[calc(100vh-150px)] h-[calc(100vh-300px)]   min-h-[530px] min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {isInfoOpen && (
          <div
            onClick={() => setIsInfoOpen(false)}
            className="fixed inset-0 z-40 bg-black/30 xl:hidden"
          />
        )}
        {/* LEFT: Conversations */}
        <Conversesion
          isConvoOpen={isConvoOpen}
          search={search}
          setSearch={setSearch}
          filter={filter}
          setFilter={setFilter}
          filteredConversations={filteredConversations}
          selectedId={selectedId}
          setSelectedId={(id: string) => {
            setSelectedId(id);
            setIsConvoOpen(false);
          }}
        />

        {/* CENTER: Chat */}
        <main
          className={`
    min-w-0 flex-1 flex-col
    ${isConvoOpen ? "hidden" : "flex"}
    md:flex
  `}
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between border-b border-slate-200 px-2 py-3">
            <button
              onClick={() => setIsConvoOpen(true)}
              className="md:hidden rounded-md p-1.5 text-slate-500"
            >
              <ArrowLeft size={18} />
            </button>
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

              <button
                className="rounded-md xl:hidden p-1.5 text-slate-500 hover:bg-slate-100"
                onClick={() => setIsInfoOpen(true)}
              >
                <Info size={20} />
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
        <GroupInfo selectedGroup={selectedGroup} isInfoOpen={isInfoOpen} />
      </div>
    </>
  );
};

export default Messages;
