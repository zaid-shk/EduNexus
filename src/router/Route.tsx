import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Dashboard from "../pages/Dashboard";

import { Route, Routes } from "react-router";
import MyGroup from "../pages/MyGroup";
import GroupDetails from "../pages/GroupDetails";
import Messages from "../pages/Message";
import Tasks from "../pages/Tasks";
import Resources from "../pages/Resources";
import Announcements from "../pages/Announcements";
import Notifications from "../pages/Notifications";
import Profile from "../pages/Profile";
import EditProfile from "../pages/EditProfile";
import { useState } from "react";

const Routers = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="grid md:grid-cols-[0,1fr] lg:grid-cols-[256px_minmax(0,1fr)] h-screen w-full overflow-x-hidden">
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <div className="min-w-0 flex flex-col overflow-y-hidden">
        <Navbar setIsOpen={setIsOpen} />

        <main className="flex-1 overflow-y-auto bg-[#F7F8FC] p-5">
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="/mygroup" element={<MyGroup />} />
            <Route path="/groups/:id" element={<GroupDetails />} />
            <Route path="/messages" element={<Messages />} />

            <Route path="/tasks" element={<Tasks />} />

            <Route path="/resources" element={<Resources />} />

            <Route path="/announcements" element={<Announcements />} />

            <Route path="/notifications" element={<Notifications />} />

            <Route path="/profile" element={<Profile />} />

            <Route path="/editprofile" element={<EditProfile />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default Routers;
