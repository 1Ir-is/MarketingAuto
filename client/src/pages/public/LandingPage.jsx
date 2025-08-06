import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import {
  ArrowRight,
  CheckCircle,
  Target,
  Zap,
  Users,
  BarChart3,
  Star,
  Play,
  Facebook,
  Instagram,
  Twitter,
  Rocket,
} from "lucide-react";

const LandingPage = () => {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  const [demoLoading, setDemoLoading] = useState(false);

  const handleQuickDemo = async () => {
    try {
      console.log("Demo button clicked!"); // Debug log
      setDemoLoading(true);

      // Tự động login với tài khoản demo
      const result = await login("demo@marketingauto.com", "demo123");
      console.log("Login result:", result); // Debug log

      if (result && result.success) {
        console.log("Navigating to workspace..."); // Debug log
        navigate("/dashboard/workspace");
      } else {
        console.error("Login failed:", result);
      }
    } catch (error) {
      console.error("Demo error:", error);
    } finally {
      setDemoLoading(false);
    }
  };
  const features = [
    {
      icon: Target,
      title: "Tự động tạo chiến dịch Marketing",
      description:
        "AI phân tích thị trường và tự động tạo ra các chiến dịch marketing hiệu quả nhất cho doanh nghiệp của bạn.",
      color: "blue",
    },
    {
      icon: Zap,
      title: "Sinh nội dung tự động",
      description:
        "Tạo ra nội dung bài đăng chất lượng cao với hình ảnh và văn bản phù hợp với từng nền tảng mạng xã hội.",
      color: "purple",
    },
    {
      icon: Users,
      title: "Quản lý đa kênh",
      description:
        "Kết nối và quản lý tất cả các tài khoản mạng xã hội từ một nền tảng duy nhất.",
      color: "green",
    },
    {
      icon: BarChart3,
      title: "Phân tích & Báo cáo",
      description:
        "Theo dõi hiệu suất chiến dịch với các báo cáo chi tiết và insights thông minh.",
      color: "orange",
    },
  ];

  const testimonials = [
    {
      name: "Nguyễn Văn A",
      company: "CEO, Tech Startup",
      content:
        "MarketingAuto đã giúp chúng tôi tăng 300% lượng tương tác trên mạng xã hội chỉ trong 2 tháng.",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    },
    {
      name: "Trần Thị B",
      company: "Marketing Manager, E-commerce",
      content:
        "Nền tảng này thật sự thay đổi cách chúng tôi làm marketing. Tiết kiệm được rất nhiều thời gian.",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
    },
    {
      name: "Lê Văn C",
      company: "Founder, Digital Agency",
      content:
        "Tính năng AI sinh nội dung thật sự ấn tượng. Chất lượng nội dung rất tự nhiên và hấp dẫn.",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    },
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "299,000",
      period: "/tháng",
      description: "Phù hợp cho cá nhân và doanh nghiệp nhỏ",
      features: [
        "Tối đa 50 bài đăng/tháng",
        "Kết nối 3 tài khoản mạng xã hội",
        "100 AI credits",
        "Báo cáo cơ bản",
        "Hỗ trợ email",
      ],
      popular: false,
    },
    {
      name: "Professional",
      price: "599,000",
      period: "/tháng",
      description: "Lý tưởng cho doanh nghiệp vừa",
      features: [
        "Tối đa 200 bài đăng/tháng",
        "Kết nối không giới hạn tài khoản",
        "500 AI credits",
        "Báo cáo chi tiết",
        "Hỗ trợ priority",
        "Tính năng lập lịch nâng cao",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "1,299,000",
      period: "/tháng",
      description: "Dành cho doanh nghiệp lớn",
      features: [
        "Không giới hạn bài đăng",
        "White-label solution",
        "2000 AI credits",
        "Analytics nâng cao",
        "Hỗ trợ 24/7",
        "API access",
        "Custom integration",
      ],
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mb-12 lg:mb-0">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Tự động hóa
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {" "}
                  Marketing{" "}
                </span>
                với AI
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Tạo chiến dịch marketing, sinh nội dung tự động và quản lý mạng
                xã hội một cách thông minh với sức mạnh của trí tuệ nhân tạo.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/register"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 flex items-center justify-center"
                >
                  Bắt đầu miễn phí
                  <ArrowRight className="ml-2" size={20} />
                </Link>
                <button
                  onClick={handleQuickDemo}
                  disabled={demoLoading}
                  className={`bg-white border-2 border-gray-200 text-gray-800 px-8 py-4 rounded-lg text-lg font-semibold transition-all flex items-center justify-center ${
                    demoLoading
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:border-blue-300 hover:bg-blue-50"
                  }`}
                >
                  {demoLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-600 mr-2"></div>
                      Đang tải...
                    </>
                  ) : (
                    <>
                      <Rocket className="mr-2" size={20} />
                      Demo nhanh
                    </>
                  )}
                </button>
                <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg text-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-all flex items-center justify-center">
                  <Play className="mr-2" size={20} />
                  Xem demo
                </button>
              </div>
              <div className="flex items-center mt-8 space-x-6">
                <div className="flex items-center">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-2 border-white"
                      ></div>
                    ))}
                  </div>
                  <span className="ml-3 text-sm text-gray-600">
                    Hơn 1,000+ khách hàng tin tưởng
                  </span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                      <Target className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        Chiến dịch Summer Sale
                      </h3>
                      <p className="text-sm text-gray-500">
                        Tự động tạo trong 30 giây
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-blue-100 rounded-full">
                      <div className="h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full w-3/4"></div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Tiến độ: 75%</span>
                      <span>45 bài đăng đã tạo</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Facebook className="text-blue-600" size={20} />
                    <Instagram className="text-pink-600" size={20} />
                    <Twitter className="text-blue-400" size={20} />
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center">
                <Star className="text-yellow-800" size={32} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Tính năng nổi bật
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Khám phá những tính năng mạnh mẽ giúp bạn tự động hóa toàn bộ quy
              trình marketing
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="text-center group hover:transform hover:scale-105 transition-all duration-300"
                >
                  <div
                    className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-r ${
                      feature.color === "blue"
                        ? "from-blue-500 to-blue-600"
                        : feature.color === "purple"
                        ? "from-purple-500 to-purple-600"
                        : feature.color === "green"
                        ? "from-green-500 to-green-600"
                        : "from-orange-500 to-orange-600"
                    } rounded-xl flex items-center justify-center group-hover:shadow-lg`}
                  >
                    <Icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Cách thức hoạt động
            </h2>
            <p className="text-xl text-gray-600">
              Chỉ với 3 bước đơn giản để bắt đầu tự động hóa marketing
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Kết nối tài khoản",
                description:
                  "Kết nối các tài khoản mạng xã hội và website của bạn với nền tảng",
              },
              {
                step: "02",
                title: "Tạo chiến dịch",
                description:
                  "AI sẽ phân tích và tự động tạo ra chiến dịch marketing phù hợp với mục tiêu",
              },
              {
                step: "03",
                title: "Theo dõi kết quả",
                description:
                  "Xem báo cáo chi tiết và tối ưu hóa chiến dịch dựa trên dữ liệu thực tế",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Khách hàng nói gì về chúng tôi
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="text-yellow-400 fill-current"
                      size={20}
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Bảng giá linh hoạt
            </h2>
            <p className="text-xl text-gray-600">
              Chọn gói phù hợp với nhu cầu và quy mô doanh nghiệp của bạn
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl shadow-lg p-8 relative ${
                  plan.popular ? "ring-2 ring-blue-600 transform scale-105" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                      Phổ biến nhất
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-gray-900">
                      {plan.price}
                    </span>
                    <span className="text-gray-600 ml-1">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle
                        className="text-green-500 mr-3 flex-shrink-0"
                        size={20}
                      />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/register"
                  className={`block w-full text-center py-3 px-6 rounded-lg font-semibold transition-all ${
                    plan.popular
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700"
                      : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                  }`}
                >
                  Bắt đầu ngay
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Sẵn sàng để tự động hóa marketing của bạn?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Hàng nghìn doanh nghiệp đã tin tưởng và sử dụng MarketingAuto để
            phát triển
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105"
            >
              Dùng thử miễn phí 14 ngày
            </Link>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-all">
              Liên hệ tư vấn
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
