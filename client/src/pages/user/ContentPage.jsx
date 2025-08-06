import React from "react";
import { FileText, Plus, Eye, Edit3, Trash2 } from "lucide-react";

const ContentPage = () => {
  const contents = [
    {
      id: 1,
      title: "Khuyến mãi 50% cuối tuần",
      platform: "Facebook",
      status: "published",
      createdAt: "2024-08-06",
      engagement: "2.5K likes, 180 comments",
    },
    {
      id: 2,
      title: "5 tips marketing hiệu quả",
      platform: "LinkedIn",
      status: "scheduled",
      createdAt: "2024-08-05",
      scheduledAt: "2024-08-07 10:00",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quản lý nội dung</h1>
          <p className="text-gray-600">
            Tạo và quản lý nội dung bài đăng cho các nền tảng
          </p>
        </div>
        <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all flex items-center">
          <Plus size={16} className="mr-2" />
          Tạo nội dung mới
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Nội dung gần đây
          </h2>
        </div>
        <div className="divide-y divide-gray-200">
          {contents.map((content) => (
            <div
              key={content.id}
              className="p-6 flex items-center justify-between"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                  <FileText className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{content.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                    <span>{content.platform}</span>
                    <span>Tạo ngày {content.createdAt}</span>
                    {content.status === "published" && content.engagement && (
                      <span className="text-green-600">
                        {content.engagement}
                      </span>
                    )}
                    {content.status === "scheduled" && content.scheduledAt && (
                      <span className="text-blue-600">
                        Lên lịch: {content.scheduledAt}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    content.status === "published"
                      ? "bg-green-100 text-green-800"
                      : content.status === "scheduled"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {content.status === "published"
                    ? "Đã đăng"
                    : content.status === "scheduled"
                    ? "Đã lên lịch"
                    : "Nháp"}
                </span>
                <button className="text-gray-400 hover:text-gray-600 p-1">
                  <Eye size={16} />
                </button>
                <button className="text-gray-400 hover:text-gray-600 p-1">
                  <Edit3 size={16} />
                </button>
                <button className="text-gray-400 hover:text-red-600 p-1">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContentPage;
