import { useState } from "react";
import {
  GraduationCap,
  LayoutPanelLeft,
  UsersRound,
  MessageSquare,
  SquareCheck,
  FolderOpen,
  Megaphone,
  Bell,
  User,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import { Link, useLocation } from "react-router";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../utils/redux/store/store";
import { setActiveUrl } from "../utils/redux/store/slices/LinkSlice";

type SidebarLink = {
  icon: LucideIcon;
  name: string;
  path: string;
};

type Sidebarprop = {
  isOpen: any;
  setIsOpen: any;
};

const Sidebar = ({ isOpen, setIsOpen }: Sidebarprop) => {
  const [activeLink, setActiveLink] = useState("Dashboard");

  const locations = useLocation();

  const links: SidebarLink[] = [
    { icon: LayoutPanelLeft, name: "Dashboard", path: "/" },
    { icon: UsersRound, name: "My Groups", path: "/mygroup" },
    { icon: MessageSquare, name: "Messages", path: "/messages" },
    { icon: SquareCheck, name: "Tasks", path: "/tasks" },
    { icon: FolderOpen, name: "Resources", path: "/resources" },
    { icon: Megaphone, name: "Announcements", path: "/announcements" },
    { icon: Bell, name: "Notifications", path: "/notifications" },
    { icon: User, name: "Profile", path: "/profile" },
  ];

  const dispatch = useDispatch<AppDispatch>();

  const location = locations.pathname.split("/")[1];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          onClick={() => {
            setIsOpen(false);
          }}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-64
          bg-white transition-transform duration-300
          md:static md:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {" "}
        <div className="lg:flex md:hidden sm:hidden min-h-screen flex-col px-3 py-5">
          {/* Logo */}
          <div className="flex items-center gap-2 px-2 mb-5">
            <div className="bg-[#002046] h-10 w-10 shrink-0 rounded-xl flex items-center justify-center">
              <GraduationCap size={28} color="white" />
            </div>

            <div>
              <h1 className="text-lg font-semibold">EduNexus</h1>
              <p className="text-xs text-gray-500">Northbridge College</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-1">
            {links.map((item) => {
              const Icon = item.icon;
              const isActive = activeLink === item.name;

              const path = location === item.path.split("/")[1];

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => {
                    setActiveLink(item.name);
                    dispatch(setActiveUrl(item.name));
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center gap-3 w-full font-medium px-3 py-2.5 rounded-md text-xs text-left cursor-pointer transition-colors ${
                    path
                      ? "bg-[#e5eefd] text-[#143057] font-medium"
                      : "text-gray-600 hover:bg-[#EBF1FC]"
                  }`}
                >
                  <Icon size={18} strokeWidth={1.8} />
                  <span className="capitalize">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Bottom Section */}
          <div className="mt-auto pt-5">
            <div className="border-t border-[#1430577c] mb-5" />

            <div className="rounded-xl bg-[#bec0c2] px-3 py-3">
              <h3 className="text-sm font-semibold text-[#143057]">
                Week-13 · FALL 2026
              </h3>

              <p className="text-xs text-gray-600 mt-1">
                Finals Begin in 11 days
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
