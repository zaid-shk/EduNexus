import { Search, Bell, ChevronDown, Menu } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../utils/redux/store/store";

type Navbarprop = {
  setIsOpen: any;
};

const Navbar = ({ setIsOpen }: Navbarprop) => {
  const activeUrl = useSelector(
    (state: RootState) => state.activeLink.activeUrl,
  );

  return (
    <header className="h-16 w-full shrink-0 bg-white border-b border-[#1430577c] flex items-center gap-3 justify-between px-3">
      <div className="flex gap-5">
        <button onClick={() => setIsOpen(true)} className="lg:hidden">
          <Menu size={22} />
        </button>
        <h1 className="text-base hidden lg:flex md:flex font-semibold text-gray-800">
          {activeUrl}
        </h1>
      </div>

      <div className="flex  items-center gap-3">
        {/* Search */}
        <div className="flex items-center gap-2 h-9 w-65 px-3 rounded-lg border border-gray-300 bg-gray-50">
          <Search size={16} className="text-gray-500 shrink-0" />

          <input
            type="text"
            placeholder="Search courses, groups, tasks..."
            className="w-full min-w-0 bg-transparent outline-none text-xs text-gray-700 placeholder:text-gray-500"
          />
        </div>

        {/* Notifications */}
        <button
          type="button"
          className="relative h-9 w-9 shrink-0 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
        >
          <Bell size={18} className="text-gray-700" />

          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500 border border-white" />
        </button>

        {/* Profile */}
        <div className="lg:flex md:flex hidden items-center gap-2 border-l border-gray-200 pl-3 cursor-pointer shrink-0">
          <img
            src="https://i.pravatar.cc/100?img=47"
            alt="Profile"
            className="h-8 w-8 rounded-full object-cover"
          />

          <div className="leading-tight">
            <p className="text-xs font-semibold text-gray-800">Maya Chen</p>
            <p className="text-[10px] text-gray-500 mt-0.5">Junior · CS</p>
          </div>

          <ChevronDown size={14} className="text-gray-500 ml-1" />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
