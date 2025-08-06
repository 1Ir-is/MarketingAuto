import React from "react";
import { Link } from "react-router-dom";
import {
  TrendingUp,
  Users,
  FileText,
  Calendar,
  BarChart3,
  Target,
  Zap,
  ArrowRight,
  Plus,
} from "lucide-react";

const DashboardPage = () => {
  const stats = [
    {
      name: "Tổng chiến dịch",
      value: "12",
      change: "+2.5%",
      changeType: "increase",
      icon: Target,
      color: "blue",
    },
    {
      name: "Bài đăng tháng này",
      value: "1,234",
      change: "+12.3%",
      changeType: "increase",
      icon: FileText,
      color: "green",
    },
    {
      name: "Lượt tương tác",
      value: "45.6K",
      change: "+8.1%",
      changeType: "increase",
      icon: Users,
      color: "purple",
    },
    {
      name: "Tỷ lệ chuyển đổi",
      value: "3.24%",
      change: "-0.5%",
      changeType: "decrease",
      icon: TrendingUp,
      color: "orange",
    },
  ];

  const recentCampaigns = [
    {
      id: 1,
      name: "Summer Sale 2024",
      status: "active",
      posts: 45,
      engagement: "12.5K",
      lastUpdate: "2 giờ trước",
    },
    {
      id: 2,
      name: "Product Launch",
      status: "scheduled",
      posts: 23,
      engagement: "8.2K",
      lastUpdate: "1 ngày trước",
    },
    {
      id: 3,
      name: "Brand Awareness",
      status: "completed",
      posts: 67,
      engagement: "25.1K",
      lastUpdate: "3 ngày trước",
    },
  ];

  const recentPosts = [
    {
      id: 1,
      title: "Khuyến mãi cuối tuần - Giảm giá 50%",
      platform: "Facebook",
      scheduledTime: "2024-08-07 10:00",
      status: "scheduled",
    },
    {
      id: 2,
      title: "Sản phẩm mới ra mắt - iPhone 15",
      platform: "Instagram",
      scheduledTime: "2024-08-07 14:30",
      status: "scheduled",
    },
    {
      id: 3,
      title: "Tips marketing cho doanh nghiệp nhỏ",
      platform: "LinkedIn",
      scheduledTime: "2024-08-06 09:00",
      status: "published",
    },
  ];

  const quickActions = [
    {
      name: "Tạo chiến dịch mới",
      description: "Khởi tạo chiến dịch marketing với AI",
      icon: Target,
      href: "/dashboard/campaigns/create",
      color: "blue",
    },
    {
      name: "Tạo nội dung",
      description: "Sinh nội dung tự động với AI",
      icon: FileText,
      href: "/dashboard/content/create",
      color: "green",
    },
    {
      name: "Lập lịch đăng bài",
      description: "Đặt lịch cho bài đăng mới",
      icon: Calendar,
      href: "/dashboard/schedule",
      color: "purple",
    },
    {
      name: "Xem báo cáo",
      description: "Phân tích hiệu suất chiến dịch",
      icon: BarChart3,
      href: "/dashboard/analytics",
      color: "orange",
    },
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { color: "bg-green-100 text-green-800", text: "Đang chạy" },
      scheduled: { color: "bg-blue-100 text-blue-800", text: "Đã lên lịch" },
      completed: { color: "bg-gray-100 text-gray-800", text: "Hoàn thành" },
      published: { color: "bg-green-100 text-green-800", text: "Đã đăng" },
    };

    const config = statusConfig[status] || statusConfig.scheduled;
    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}
      >
        {config.text}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">
            Chào mừng trở lại! Đây là tổng quan về hoạt động marketing của bạn.
          </p>
        </div>
        <div className="flex space-x-3">
          <Link
            to="/dashboard/campaigns/create"
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all flex items-center"
          >
            <Plus size={16} className="mr-2" />
            Tạo chiến dịch
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.name}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    {stat.name}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`w-12 h-12 bg-gradient-to-r ${
                    stat.color === "blue"
                      ? "from-blue-500 to-blue-600"
                      : stat.color === "green"
                      ? "from-green-500 to-green-600"
                      : stat.color === "purple"
                      ? "from-purple-500 to-purple-600"
                      : "from-orange-500 to-orange-600"
                  } rounded-lg flex items-center justify-center`}
                >
                  <Icon className="text-white" size={24} />
                </div>
              </div>
              <div className="flex items-center mt-4">
                {stat.changeType === "increase" ? (
                  <TrendingUp className="text-green-500 mr-1" size={16} />
                ) : (
                  <TrendingUp
                    className="text-red-500 mr-1 transform rotate-180"
                    size={16}
                  />
                )}
                <span
                  className={`text-sm font-medium ${
                    stat.changeType === "increase"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {stat.change}
                </span>
                <span className="text-sm text-gray-500 ml-1">
                  so với tháng trước
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Thao tác nhanh
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.name}
                to={action.href}
                className="group p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all"
              >
                <div className="flex items-start space-x-3">
                  <div
                    className={`w-10 h-10 bg-gradient-to-r ${
                      action.color === "blue"
                        ? "from-blue-500 to-blue-600"
                        : action.color === "green"
                        ? "from-green-500 to-green-600"
                        : action.color === "purple"
                        ? "from-purple-500 to-purple-600"
                        : "from-orange-500 to-orange-600"
                    } rounded-lg flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon className="text-white" size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 group-hover:text-blue-600">
                      {action.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {action.description}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Campaigns */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Chiến dịch gần đây
            </h2>
            <Link
              to="/dashboard/campaigns"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              Xem tất cả
            </Link>
          </div>
          <div className="space-y-4">
            {recentCampaigns.map((campaign) => (
              <div
                key={campaign.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">
                      {campaign.name}
                    </h3>
                    {getStatusBadge(campaign.status)}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>{campaign.posts} bài đăng</span>
                    <span>{campaign.engagement} tương tác</span>
                    <span>{campaign.lastUpdate}</span>
                  </div>
                </div>
                <ArrowRight className="text-gray-400 ml-4" size={16} />
              </div>
            ))}
          </div>
        </div>

        {/* Recent Posts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Bài đăng sắp tới
            </h2>
            <Link
              to="/dashboard/schedule"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              Xem lịch
            </Link>
          </div>
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <div
                key={post.id}
                className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg"
              >
                <div
                  className={`w-3 h-3 rounded-full mt-2 ${
                    post.status === "scheduled" ? "bg-blue-500" : "bg-green-500"
                  }`}
                ></div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-gray-900 mb-1">
                    {post.title}
                  </h3>
                  <div className="flex items-center space-x-3 text-xs text-gray-500">
                    <span>{post.platform}</span>
                    <span>{post.scheduledTime}</span>
                    {getStatusBadge(post.status)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <Zap className="text-white" size={24} />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              AI Insights
            </h3>
            <p className="text-gray-700 mb-4">
              Dựa trên phân tích dữ liệu, chúng tôi khuyên bạn nên tăng tần suất
              đăng bài vào khung giờ 9-11h sáng để tối ưu hóa tương tác. Nội
              dung về "tips marketing" đang có hiệu suất tốt nhất.
            </p>
            <div className="flex space-x-3">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-blue-700 hover:to-purple-700 transition-all">
                Áp dụng gợi ý
              </button>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-all">
                Xem chi tiết
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
