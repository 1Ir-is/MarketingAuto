import React from "react";
import { Outlet } from "react-router-dom";
import UserHeader from "../components/layout/UserHeader";
import UserSidebar from "../components/layout/UserSidebar";

const UserLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <UserHeader />
      <div className="flex">
        <UserSidebar />
        <main className="flex-1 ml-64 pt-16">
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default UserLayout;
