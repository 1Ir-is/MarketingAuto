import React from "react";
import { Lightbulb } from "lucide-react";

const TopicsPage = () => {
  const topics = [
    {
      id: 1,
      title: "Khuyến mãi cuối tuần",
      description: "Tạo nội dung về các chương trình khuyến mãi cuối tuần",
      category: "Promotion",
      posts: 12,
      engagement: "15.2K",
      status: "active",
    },
    {
      id: 2,
      title: "Tips Marketing",
      description: "Chia sẻ những mẹo marketing hữu ích cho doanh nghiệp",
      category: "Education",
      posts: 8,
      engagement: "22.5K",
      status: "active",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Chủ đề (Topics)</h1>
          <p className="text-gray-600">
            Quản lý các chủ đề nội dung cho chiến dịch marketing
          </p>
        </div>
        <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all flex items-center">
          <Lightbulb size={16} className="mr-2" />
          Tạo chủ đề mới
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {topics.map((topic) => (
          <div
            key={topic.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-semibold text-gray-900">{topic.title}</h3>
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                {topic.category}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-4">{topic.description}</p>
            <div className="flex justify-between text-sm text-gray-500">
              <span>{topic.posts} bài đăng</span>
              <span>{topic.engagement} tương tác</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopicsPage;
