import React from "react";
import { Calendar, Clock, CheckCircle } from "lucide-react";

const SchedulePage = () => {
  const scheduledPosts = [
    {
      id: 1,
      title: "Khuyến mãi Flash Sale 24h",
      platform: "Facebook",
      scheduledTime: "2024-08-07 09:00",
      status: "scheduled",
    },
    {
      id: 2,
      title: "Giới thiệu sản phẩm mới",
      platform: "Instagram",
      scheduledTime: "2024-08-07 14:30",
      status: "scheduled",
    },
    {
      id: 3,
      title: "Tips tiết kiệm ngân sách marketing",
      platform: "LinkedIn",
      scheduledTime: "2024-08-06 10:00",
      status: "published",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Lập lịch đăng bài
          </h1>
          <p className="text-gray-600">
            Quản lý lịch đăng bài trên các nền tảng mạng xã hội
          </p>
        </div>
        <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all flex items-center">
          <Calendar size={16} className="mr-2" />
          Lên lịch mới
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                Bài đăng sắp tới
              </h2>
            </div>
            <div className="divide-y divide-gray-200">
              {scheduledPosts.map((post) => (
                <div
                  key={post.id}
                  className="p-6 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-12 h-12 ${
                        post.status === "published"
                          ? "bg-green-500"
                          : "bg-blue-500"
                      } rounded-lg flex items-center justify-center`}
                    >
                      {post.status === "published" ? (
                        <CheckCircle className="text-white" size={24} />
                      ) : (
                        <Clock className="text-white" size={24} />
                      )}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">
                        {post.title}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                        <span>{post.platform}</span>
                        <span>{post.scheduledTime}</span>
                      </div>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      post.status === "published"
                        ? "bg-green-100 text-green-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {post.status === "published" ? "Đã đăng" : "Đã lên lịch"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Thống kê lịch
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Đã lên lịch</span>
                <span className="font-medium">
                  {
                    scheduledPosts.filter((p) => p.status === "scheduled")
                      .length
                  }
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Đã đăng</span>
                <span className="font-medium">
                  {
                    scheduledPosts.filter((p) => p.status === "published")
                      .length
                  }
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Khung giờ tối ưu
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Facebook</span>
                <span className="text-sm font-medium">9:00 - 11:00</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Instagram</span>
                <span className="text-sm font-medium">14:00 - 16:00</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">LinkedIn</span>
                <span className="text-sm font-medium">8:00 - 10:00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchedulePage;
