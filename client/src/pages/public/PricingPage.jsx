import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  Star,
  ArrowRight,
  Zap,
  Users,
  BarChart3,
} from "lucide-react";

const PricingPage = () => {
  const [billingPeriod, setBillingPeriod] = useState("monthly");

  const plans = [
    {
      name: "Starter",
      description: "Phù hợp cho cá nhân và doanh nghiệp nhỏ mới bắt đầu",
      monthlyPrice: 299000,
      yearlyPrice: 2390000,
      savings: "33%",
      popular: false,
      features: [
        "Tối đa 50 bài đăng/tháng",
        "Kết nối 3 tài khoản mạng xã hội",
        "100 AI credits/tháng",
        "Báo cáo cơ bản",
        "Hỗ trợ email",
        "Template có sẵn",
        "Lập lịch đăng bài cơ bản",
      ],
      limitations: [
        "Không có tính năng phân tích nâng cao",
        "Không hỗ trợ API",
        "Không có white-label",
      ],
    },
    {
      name: "Professional",
      description: "Lý tưởng cho doanh nghiệp vừa và đội nhóm marketing",
      monthlyPrice: 599000,
      yearlyPrice: 4792000,
      savings: "33%",
      popular: true,
      features: [
        "Tối đa 200 bài đăng/tháng",
        "Kết nối không giới hạn tài khoản",
        "500 AI credits/tháng",
        "Báo cáo chi tiết & analytics",
        "Hỗ trợ priority",
        "Tính năng lập lịch nâng cao",
        "Tạo template tùy chỉnh",
        "Quản lý đội nhóm (5 thành viên)",
        "A/B testing cho nội dung",
        "Tích hợp CRM cơ bản",
      ],
      limitations: ["Giới hạn 5 thành viên trong đội", "Không có API access"],
    },
    {
      name: "Enterprise",
      description: "Dành cho doanh nghiệp lớn với nhu cầu cao",
      monthlyPrice: 1299000,
      yearlyPrice: 10392000,
      savings: "33%",
      popular: false,
      features: [
        "Không giới hạn bài đăng",
        "Kết nối không giới hạn tài khoản",
        "2000 AI credits/tháng",
        "Analytics nâng cao với AI insights",
        "Hỗ trợ 24/7 với dedicated manager",
        "White-label solution",
        "API access đầy đủ",
        "Quản lý đội nhóm không giới hạn",
        "Custom integration",
        "Báo cáo tùy chỉnh",
        "Bảo mật doanh nghiệp",
        "Đào tạo và onboarding",
      ],
      limitations: [],
    },
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat("vi-VN").format(price);
  };

  const calculateSavings = (monthly, yearly) => {
    const monthlyTotal = monthly * 12;
    const savings = monthlyTotal - yearly;
    return formatPrice(savings);
  };

  const features = [
    {
      icon: Zap,
      title: "AI-Powered Content Generation",
      description: "Tạo nội dung tự động với công nghệ AI tiên tiến",
    },
    {
      icon: Users,
      title: "Multi-Platform Management",
      description: "Quản lý tất cả mạng xã hội từ một dashboard duy nhất",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Phân tích chi tiết hiệu suất và ROI của chiến dịch",
    },
  ];

  const testimonials = [
    {
      content:
        "MarketingAuto đã giúp chúng tôi tiết kiệm 80% thời gian trong việc tạo nội dung và quản lý mạng xã hội.",
      author: "Nguyễn Minh Tuấn",
      role: "Marketing Director",
      company: "TechStart Vietnam",
      rating: 5,
    },
    {
      content:
        "ROI của chúng tôi tăng 250% sau khi sử dụng nền tảng này. Tính năng AI thật sự ấn tượng!",
      author: "Trần Thị Lan",
      role: "CEO",
      company: "Fashion House",
      rating: 5,
    },
  ];

  const faqs = [
    {
      question: "Tôi có thể thay đổi gói dịch vụ bất cứ lúc nào không?",
      answer:
        "Có, bạn có thể nâng cấp hoặc hạ cấp gói dịch vụ bất cứ lúc nào. Thay đổi sẽ có hiệu lực ngay lập tức.",
    },
    {
      question: "AI credits là gì và cách tính như thế nào?",
      answer:
        "AI credits được sử dụng để tạo nội dung, hình ảnh và phân tích. Mỗi lần sử dụng AI sẽ tiêu tốn một số credits nhất định.",
    },
    {
      question: "Có thể kết nối bao nhiều tài khoản mạng xã hội?",
      answer:
        "Tùy thuộc vào gói dịch vụ. Starter giới hạn 3 tài khoản, Professional và Enterprise không giới hạn.",
    },
    {
      question: "Có hỗ trợ hoàn tiền không?",
      answer:
        "Chúng tôi có chính sách hoàn tiền 30 ngày cho tất cả gói dịch vụ nếu bạn không hài lòng.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Chọn gói phù hợp với
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}
              nhu cầu{" "}
            </span>
            của bạn
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Bắt đầu với bản dùng thử miễn phí 14 ngày. Không cần thẻ tín dụng.
            Hủy bất cứ lúc nào.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center mb-12">
            <span
              className={`mr-3 ${
                billingPeriod === "monthly"
                  ? "text-gray-900 font-medium"
                  : "text-gray-500"
              }`}
            >
              Thanh toán hàng tháng
            </span>
            <button
              onClick={() =>
                setBillingPeriod(
                  billingPeriod === "monthly" ? "yearly" : "monthly"
                )
              }
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                billingPeriod === "yearly" ? "bg-blue-600" : "bg-gray-200"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  billingPeriod === "yearly" ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
            <span
              className={`ml-3 ${
                billingPeriod === "yearly"
                  ? "text-gray-900 font-medium"
                  : "text-gray-500"
              }`}
            >
              Thanh toán hàng năm
            </span>
            {billingPeriod === "yearly" && (
              <span className="ml-2 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                Tiết kiệm 33%
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-lg border-2 p-8 ${
                  plan.popular
                    ? "border-blue-600 ring-2 ring-blue-600 ring-opacity-20"
                    : "border-gray-200"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-medium flex items-center">
                      <Star className="mr-1" size={16} />
                      Phổ biến nhất
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>

                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">
                      ₫
                      {formatPrice(
                        billingPeriod === "monthly"
                          ? plan.monthlyPrice
                          : Math.floor(plan.yearlyPrice / 12)
                      )}
                    </span>
                    <span className="text-gray-600 ml-1">/tháng</span>
                  </div>

                  {billingPeriod === "yearly" && (
                    <div className="text-sm text-green-600 mb-4">
                      Tiết kiệm ₫
                      {calculateSavings(plan.monthlyPrice, plan.yearlyPrice)}
                      /năm
                    </div>
                  )}

                  <Link
                    to="/register"
                    className={`block w-full py-3 px-6 rounded-lg font-semibold transition-all ${
                      plan.popular
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700"
                        : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                    }`}
                  >
                    {plan.popular
                      ? "Bắt đầu dùng thử miễn phí"
                      : "Chọn gói này"}
                  </Link>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">
                    Tính năng bao gồm:
                  </h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <CheckCircle
                          className="text-green-500 mr-3 mt-0.5 flex-shrink-0"
                          size={16}
                        />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.limitations.length > 0 && (
                    <div className="pt-4 border-t border-gray-200">
                      <h5 className="text-sm font-medium text-gray-500 mb-2">
                        Giới hạn:
                      </h5>
                      <ul className="space-y-1">
                        {plan.limitations.map((limitation, limitIndex) => (
                          <li
                            key={limitIndex}
                            className="text-sm text-gray-500"
                          >
                            • {limitation}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Tại sao chọn MarketingAuto?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nền tảng toàn diện với những tính năng tiên tiến nhất
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-8 shadow-sm text-center"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                    <Icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Khách hàng nói về chúng tôi
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-8">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="text-yellow-400 fill-current"
                      size={20}
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 text-lg italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Câu hỏi thường gặp
            </h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Sẵn sàng bắt đầu hành trình?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Dùng thử miễn phí 14 ngày. Không cần thẻ tín dụng.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105"
          >
            Bắt đầu dùng thử miễn phí
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;
