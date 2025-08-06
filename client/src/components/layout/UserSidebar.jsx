import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Target,
  FileText,
  Calendar,
  Settings,
  Facebook,
  Instagram,
  Twitter,
  Globe,
  Users,
  BarChart3,
  Lightbulb,
  Briefcase,
  CreditCard,
  User,
} from "lucide-react";

const UserSidebar = () => {
  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      exact: true,
    },
    {
      name: "Workspace",
      href: "/dashboard/workspace",
      icon: Briefcase,
    },
    {
      name: "Chiến dịch Marketing",
      icon: Target,
      children: [
        { name: "Tất cả chiến dịch", href: "/dashboard/campaigns" },
        { name: "Tạo chiến dịch mới", href: "/dashboard/campaigns/create" },
        { name: "Phân tích thị trường", href: "/dashboard/campaigns/analysis" },
      ],
    },
    {
      name: "Quản lý nội dung",
      icon: FileText,
      children: [
        { name: "Chủ đề (Topics)", href: "/dashboard/topics" },
        { name: "Nội dung bài đăng", href: "/dashboard/content" },
        { name: "Thư viện media", href: "/dashboard/media" },
      ],
    },
    {
      name: "Lập lịch đăng bài",
      icon: Calendar,
      children: [
        { name: "Lịch đăng bài", href: "/dashboard/schedule" },
        { name: "Bài đăng đã lên lịch", href: "/dashboard/schedule/planned" },
        { name: "Lịch sử đăng bài", href: "/dashboard/schedule/history" },
      ],
    },
    {
      name: "Mạng xã hội",
      icon: Globe,
      children: [
        {
          name: "Kết nối tài khoản",
          href: "/dashboard/social/connect",
          icon: Users,
        },
        {
          name: "Facebook",
          href: "/dashboard/social/facebook",
          icon: Facebook,
        },
        {
          name: "Instagram",
          href: "/dashboard/social/instagram",
          icon: Instagram,
        },
        { name: "Twitter", href: "/dashboard/social/twitter", icon: Twitter },
      ],
    },
    {
      name: "Báo cáo & Thống kê",
      icon: BarChart3,
      children: [
        {
          name: "Hiệu suất chiến dịch",
          href: "/dashboard/analytics/campaigns",
        },
        { name: "Tương tác mạng xã hội", href: "/dashboard/analytics/social" },
        { name: "Báo cáo tổng quan", href: "/dashboard/analytics/overview" },
      ],
    },
    {
      name: "AI Assistant",
      href: "/dashboard/ai-assistant",
      icon: Lightbulb,
    },
    {
      name: "Thanh toán & Gói",
      href: "/dashboard/billing",
      icon: CreditCard,
    },
    {
      name: "Hồ sơ cá nhân",
      href: "/dashboard/profile",
      icon: User,
    },
    {
      name: "Cài đặt",
      href: "/dashboard/settings",
      icon: Settings,
    },
  ];

  const isActive = (href, exact = false) => {
    if (exact) {
      return location.pathname === href;
    }
    return location.pathname.startsWith(href);
  };

  const renderMenuItem = (item, level = 0) => {
    const Icon = item.icon;

    if (item.children) {
      return (
        <div key={item.name} className="mb-2">
          <div
            className={`flex items-center px-4 py-3 text-sm font-medium text-gray-600 ${
              level > 0 ? "pl-8" : ""
            }`}
          >
            {Icon && <Icon size={18} className="mr-3" />}
            {item.name}
          </div>
          <div className="ml-4">
            {item.children.map((child) => renderMenuItem(child, level + 1))}
          </div>
        </div>
      );
    }

    return (
      <Link
        key={item.name}
        to={item.href}
        className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg mx-2 mb-1 transition-colors ${
          isActive(item.href, item.exact)
            ? "bg-blue-100 text-blue-700 border-r-2 border-blue-700"
            : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
        } ${level > 0 ? "pl-8" : ""}`}
      >
        {Icon && <Icon size={18} className="mr-3" />}
        {item.name}
      </Link>
    );
  };

  return (
    <div className="w-64 bg-white shadow-sm border-r border-gray-200 fixed left-0 top-16 bottom-0 overflow-y-auto">
      {/* Logo & Brand */}
      <div className="p-6 border-b border-gray-200">
        <Link to="/dashboard" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">MA</span>
          </div>
          <span className="text-lg font-bold text-gray-900">MarketingAuto</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="py-4">
        {menuItems.map((item) => renderMenuItem(item))}
      </nav>

      {/* Usage Stats */}
      <div className="p-4 border-t border-gray-200 mt-auto">
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">
            Sử dụng tháng này
          </h4>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-600">Bài đăng</span>
              <span className="font-medium">45/100</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1">
              <div
                className="bg-blue-600 h-1 rounded-full"
                style={{ width: "45%" }}
              ></div>
            </div>

            <div className="flex justify-between text-xs mt-3">
              <span className="text-gray-600">AI Credits</span>
              <span className="font-medium">230/500</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1">
              <div
                className="bg-purple-600 h-1 rounded-full"
                style={{ width: "46%" }}
              ></div>
            </div>
          </div>

          <Link
            to="/dashboard/billing"
            className="block w-full text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-medium py-2 rounded-md mt-3 hover:from-blue-700 hover:to-purple-700 transition-all"
          >
            Nâng cấp gói
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserSidebar;
