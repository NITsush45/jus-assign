import React, { useState, useEffect } from "react";
import {
  Search,
  Sun,
  Moon,
  RotateCcw,
  Bell,
  LayoutDashboard,
  Star,
  BarChart3,
  FolderOpen,
  BookOpen,
  User,
  Settings,
  Building2,
  FileText,
  MessageSquare,
  TrendingUp,
  TrendingDown,
  X,
  Plus,
  Filter,
  ArrowUpDown,
  Calendar,
  MoreHorizontal,
} from "lucide-react";

const Dashboard = () => {
  // eslint-disable-next-line no-unused-vars
  const [activeTab, setActiveTab] = useState("Default");
  const [isLoading, setIsLoading] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showOrderList, setShowOrderList] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const NotificationPanel = () => (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black bg-opacity-30"
        onClick={() => setShowNotifications(false)}
      ></div>

      <div
        className={`absolute top-0 right-0 h-full w-full max-w-sm shadow-xl transform transition-transform duration-300 ease-in-out ${
          isDarkMode ? "bg-gray-800" : "bg-white"
        }`}
      >
        <div className="flex flex-col h-full">
          <div
            className={`flex items-center justify-end p-4 border-b ${
              isDarkMode ? "border-gray-700" : "border-gray-200"
            }`}
          >
            <button
              onClick={() => setShowNotifications(false)}
              className={`p-2 rounded-full transition-colors ${
                isDarkMode
                  ? "hover:bg-gray-700 text-white"
                  : "hover:bg-gray-100 text-gray-600"
              }`}
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div
              className={`p-4 border-b ${isDarkMode ? "border-gray-700" : "border-gray-200"}`}
            >
              <h3
                className={`text-lg font-medium mb-3 ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Notifications
              </h3>

              <div
                className={`flex items-start gap-3 mb-4 p-2 rounded-lg transition-colors ${
                  isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-50"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isDarkMode
                      ? "bg-blue-900 text-blue-300"
                      : "bg-blue-100 text-blue-600"
                  }`}
                >
                  <span>🐛</span>
                </div>
                <div className="flex-1">
                  <p
                    className={`text-sm ${isDarkMode ? "text-white" : "text-gray-900"}`}
                  >
                    You have a bug that needs to be fixed
                  </p>
                  <p
                    className={`text-xs mt-1 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
                  >
                    Just now
                  </p>
                </div>
              </div>

              <div
                className={`flex items-start gap-3 mb-4 p-2 rounded-lg transition-colors ${
                  isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-50"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isDarkMode
                      ? "bg-purple-900 text-purple-300"
                      : "bg-purple-100 text-purple-600"
                  }`}
                >
                  <span>👤</span>
                </div>
                <div className="flex-1">
                  <p
                    className={`text-sm ${isDarkMode ? "text-white" : "text-gray-900"}`}
                  >
                    New user registered
                  </p>
                  <p
                    className={`text-xs mt-1 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
                  >
                    59 minutes ago
                  </p>
                </div>
              </div>

              <div
                className={`flex items-start gap-3 mb-4 p-2 rounded-lg transition-colors ${
                  isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-50"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isDarkMode
                      ? "bg-blue-900 text-blue-300"
                      : "bg-blue-100 text-blue-600"
                  }`}
                >
                  <span>🐛</span>
                </div>
                <div className="flex-1">
                  <p
                    className={`text-sm ${isDarkMode ? "text-white" : "text-gray-900"}`}
                  >
                    You have a bug that needs to be fixed
                  </p>
                  <p
                    className={`text-xs mt-1 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
                  >
                    12 hours ago
                  </p>
                </div>
              </div>

              <div
                className={`flex items-start gap-3 p-2 rounded-lg transition-colors ${
                  isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-50"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isDarkMode
                      ? "bg-green-900 text-green-300"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  <span>📡</span>
                </div>
                <div className="flex-1">
                  <p
                    className={`text-sm ${isDarkMode ? "text-white" : "text-gray-900"}`}
                  >
                    Andi Lane subscribed to you
                  </p>
                  <p
                    className={`text-xs mt-1 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
                  >
                    Today, 11:59 AM
                  </p>
                </div>
              </div>
            </div>

            <div
              className={`p-4 border-b ${isDarkMode ? "border-gray-700" : "border-gray-200"}`}
            >
              <h3
                className={`text-lg font-medium mb-3 ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Activities
              </h3>

              {[
                {
                  initial: "Y",
                  text: "You have a bug that needs to be fixed",
                  time: "Just now",
                  bg: isDarkMode ? "bg-red-900" : "bg-red-100",
                  textColor: isDarkMode ? "text-red-300" : "text-red-600",
                },
                {
                  initial: "R",
                  text: "Released a new version",
                  time: "59 minutes ago",
                  bg: isDarkMode ? "bg-green-900" : "bg-green-100",
                  textColor: isDarkMode ? "text-green-300" : "text-green-600",
                },
                {
                  initial: "S",
                  text: "Submitted a bug",
                  time: "12 hours ago",
                  bg: isDarkMode ? "bg-blue-900" : "bg-blue-100",
                  textColor: isDarkMode ? "text-blue-300" : "text-blue-600",
                },
                {
                  initial: "M",
                  text: "Modified A data in Page X",
                  time: "Today, 11:59 AM",
                  bg: isDarkMode ? "bg-yellow-900" : "bg-yellow-100",
                  textColor: isDarkMode ? "text-yellow-300" : "text-yellow-600",
                },
                {
                  initial: "D",
                  text: "Deleted a page in Project X",
                  time: "Feb 2, 2023",
                  bg: isDarkMode ? "bg-purple-900" : "bg-purple-100",
                  textColor: isDarkMode ? "text-purple-300" : "text-purple-600",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-3 mb-4 p-2 rounded-lg transition-colors ${
                    isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-50"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full ${item.bg} flex items-center justify-center ${item.textColor} flex-shrink-0`}
                  >
                    <span className="font-semibold">{item.initial}</span>
                  </div>
                  <div className="flex-1">
                    <p
                      className={`text-sm ${isDarkMode ? "text-white" : "text-gray-900"}`}
                    >
                      {item.text}
                    </p>
                    <p
                      className={`text-xs mt-1 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
                    >
                      {item.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4">
              <h3
                className={`text-lg font-medium mb-3 ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Contacts
              </h3>

              {[
                {
                  name: "Natali Craig",
                  initial: "N",
                  bg: "bg-gradient-to-br from-pink-400 to-red-500",
                },
                {
                  name: "Drew Cano",
                  initial: "D",
                  bg: "bg-gradient-to-br from-yellow-400 to-orange-500",
                },
                {
                  name: "Orlando Diggs",
                  initial: "O",
                  bg: "bg-gradient-to-br from-purple-400 to-indigo-500",
                },
                {
                  name: "Andi Lane",
                  initial: "A",
                  bg: "bg-gradient-to-br from-green-400 to-teal-500",
                },
                {
                  name: "Kate Morrison",
                  initial: "K",
                  bg: "bg-gradient-to-br from-red-400 to-pink-500",
                },
                {
                  name: "Koray Okumus",
                  initial: "K",
                  bg: "bg-gradient-to-br from-blue-400 to-cyan-500",
                },
              ].map((contact, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 mb-4 p-2 rounded-lg transition-colors ${
                    isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-50"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full ${contact.bg} flex items-center justify-center text-white flex-shrink-0`}
                  >
                    <span className="font-semibold">{contact.initial}</span>
                  </div>
                  <p
                    className={`text-sm ${isDarkMode ? "text-white" : "text-gray-900"}`}
                  >
                    {contact.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const StatCard = ({
    title,
    value,
    change,
    trend,
    delay = 0,
    sky = false,
  }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
      <div
        className={`rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-500 transform ${
          isLoading ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
        } ${
          sky
            ? isDarkMode
              ? "bg-sky-100"
              : "bg-sky-50"
            : isDarkMode
              ? "bg-gray-800"
              : "bg-white"
        }`}
        style={{ transitionDelay: `${delay}ms` }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <h3
          className={`text-sm font-medium mb-2 ${
            sky
              ? isDarkMode
                ? "text-black"
                : "text-sky-700"
              : isDarkMode
                ? "text-gray-300"
                : "text-gray-600"
          }`}
        >
          {title}
        </h3>
        <div className="flex items-center justify-between relative h-10">
          <div
            className={`absolute transition-all duration-700 ease-in-out ${
              isHovered ? "right-0" : "left-0"
            }`}
          >
            <span
              className={`text-3xl font-bold ${
                sky
                  ? isDarkMode
                    ? "text-black"
                    : "text-sky-900"
                  : isDarkMode
                    ? "text-white"
                    : "text-gray-900"
              }`}
            >
              {value}
            </span>
          </div>

          <div
            className={`absolute transition-all duration-700 ease-in-out ${
              isHovered ? "left-0" : "right-0"
            }`}
          >
            <div
              className={`flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium ${
                trend === "up"
                  ? sky
                    ? isDarkMode
                      ? "bg-green-900/30 text-green-300"
                      : "bg-sky-100 text-sky-700"
                    : isDarkMode
                      ? "bg-green-900/30 text-green-300"
                      : "bg-green-100 text-green-700"
                  : isDarkMode
                    ? "bg-red-900/30 text-red-300"
                    : "bg-red-100 text-red-700"
              }`}
            >
              {trend === "up" ? (
                <TrendingUp size={14} />
              ) : (
                <TrendingDown size={14} />
              )}
              {change}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ProjectionsChart = () => {
    const chartData = [
      { month: "Jan", light: 26, dark: 20 },
      { month: "Feb", light: 28, dark: 22 },
      { month: "Mar", light: 24, dark: 18 },
      { month: "Apr", light: 30, dark: 25 },
      { month: "May", light: 22, dark: 15 },
      { month: "Jun", light: 27, dark: 20 },
    ];

    const maxValue = 30;

    return (
      <div
        className={`rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-500 transform ${
          isLoading ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
        } ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
        style={{ transitionDelay: "300ms" }}
      >
        <h3
          className={`font-semibold mb-6 ${isDarkMode ? "text-white" : "text-gray-900"}`}
        >
          Projections vs Actuals
        </h3>
        <div className="relative h-64 flex">
          <div
            className={`absolute left-0 top-0 h-full flex flex-col justify-between text-xs -ml-6 ${
              isDarkMode ? "text-gray-400" : "text-gray-500"
            }`}
          >
            {[30, 20, 10, 0].map((val) => (
              <span
                key={val}
                style={{
                  position: "absolute",
                  bottom: `${(val / 30) * 80}%`,
                  left: "0.75rem",
                  transform: "translateY(-90%)",
                }}
              >
                {val}M
              </span>
            ))}
          </div>

          <div className="flex-1 flex flex-col justify-end">
            <div className="flex-1 flex items-end justify-between px-2 relative">
              {chartData.map((data) => (
                <div
                  key={data.month}
                  className="flex flex-col items-center gap-1 flex-1 max-w-16"
                >
                  <div className="relative h-48 w-6">
                    <div
                      className={`absolute bottom-0 left-0 right-0 rounded-t opacity-90 transition-all ${
                        isDarkMode
                          ? "bg-blue-700 hover:bg-blue-600"
                          : "bg-blue-200 hover:bg-blue-300"
                      } hover:scale-105`}
                      style={{
                        height: `${(data.light / maxValue) * 100}%`,
                      }}
                    />
                    <div
                      className={`absolute bottom-0 left-0 right-0 rounded-t opacity-80 transition-all ${
                        isDarkMode
                          ? "bg-blue-800 hover:bg-blue-900"
                          : "bg-blue-600 hover:bg-blue-700"
                      } hover:scale-105`}
                      style={{
                        height: `${(data.dark / maxValue) * 100}%`,
                      }}
                    />
                  </div>
                  <span
                    className={`text-xs mt-1 ${
                      isDarkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    {data.month}
                  </span>
                </div>
              ))}

              <div
                className={`absolute bottom-5 left-0 w-full border-t ${
                  isDarkMode ? "border-gray-700" : "border-gray-200"
                }`}
              ></div>
            </div>
          </div>
        </div>

        <div
          className={`flex justify-center gap-4 mt-4 text-xs ${
            isDarkMode ? "text-gray-400" : "text-gray-600"
          }`}
        >
          <div className="flex items-center gap-1">
            <span
              className={`w-3 h-3 rounded-sm ${
                isDarkMode ? "bg-blue-700" : "bg-blue-200"
              }`}
            ></span>{" "}
            Projection
          </div>
          <div className="flex items-center gap-1">
            <span
              className={`w-3 h-3 rounded-sm ${
                isDarkMode ? "bg-blue-800" : "bg-blue-600"
              }`}
            ></span>{" "}
            Actual
          </div>
        </div>
      </div>
    );
  };

  const ProductsAndSalesSection = () => {
    const products = [
      {
        name: "ASOS Ridley High Waist",
        price: 79.49,
        quantity: 82,
        amount: 6518.18,
      },
      {
        name: "Marco Lightweight Shirt",
        price: 128.5,
        quantity: 37,
        amount: 4754.5,
      },
      {
        name: "Half Sleeve Shirt",
        price: 39.99,
        quantity: 64,
        amount: 2559.36,
      },
      {
        name: "Lightweight Jacket",
        price: 20.0,
        quantity: 184,
        amount: 3680.0,
      },
      { name: "Marco Shoes", price: 79.49, quantity: 64, amount: 1965.81 },
    ];

    const sales = [
      { label: "Direct", value: 300.56, color: "black", darkColor: "white" },
      {
        label: "Affiliate",
        value: 135.18,
        color: "rgb(134, 239, 172)",
        darkColor: "rgb(74, 222, 128)",
      },
      {
        label: "Sponsored",
        value: 154.02,
        color: "rgb(147, 197, 253)",
        darkColor: "rgb(96, 165, 250)",
      },
      {
        label: "E-mail",
        value: 48.96,
        color: "rgb(125, 211, 252)",
        darkColor: "rgb(56, 189, 248)",
      },
    ];

    const [animate, setAnimate] = useState(false);

    useEffect(() => {
      setTimeout(() => setAnimate(true), 200);
    }, []);

    return (
      <div className="flex gap-6 p-6">
        <div
          className={`rounded-xl p-6 shadow-sm flex-1 ${
            isDarkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <h3
            className={`font-semibold mb-4 ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Top Selling Products
          </h3>
          <table
            className={`w-full text-sm ${
              isDarkMode ? "text-gray-300" : "text-gray-700"
            }`}
          >
            <thead
              className={`border-b ${isDarkMode ? "border-gray-700" : "border-gray-200"}`}
            >
              <tr>
                <th className="text-left pb-2">Name</th>
                <th className="text-left pb-2">Price</th>
                <th className="text-left pb-2">Quantity</th>
                <th className="text-left pb-2">Amount</th>
              </tr>
            </thead>
            <tbody>
              {products.map((item, i) => (
                <tr
                  key={i}
                  className={`border-b last:border-0 ${
                    isDarkMode ? "border-gray-700" : "border-gray-200"
                  }`}
                >
                  <td className="py-3">{item.name}</td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>{item.quantity}</td>
                  <td>${item.amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div
          className={`rounded-xl p-6 shadow-sm w-80 ${
            isDarkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <h3
            className={`font-semibold mb-4 ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Total Sales
          </h3>
          <div className="flex flex-col items-center">
            <div className="relative w-40 h-40">
              <svg
                viewBox="0 0 36 36"
                className="w-full h-full transform -rotate-90"
              >
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="transparent"
                  stroke={isDarkMode ? "#374151" : "#f3f4f6"}
                  strokeWidth="3"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="transparent"
                  stroke={isDarkMode ? "white" : "black"}
                  strokeWidth="3"
                  strokeDasharray="38.6,61.4"
                  strokeDashoffset="0"
                  style={{
                    transition: "stroke-dasharray 1.5s ease",
                    strokeDasharray: animate ? "38.6,61.4" : "0,100",
                  }}
                />
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="transparent"
                  stroke="rgb(134, 239, 172)"
                  strokeWidth="3"
                  strokeDasharray="17.4,82.6"
                  strokeDashoffset="-38.6"
                  style={{
                    transition: "stroke-dasharray 1.5s ease 0.3s",
                    strokeDasharray: animate ? "17.4,82.6" : "0,100",
                  }}
                />
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="transparent"
                  stroke="rgb(147, 197, 253)"
                  strokeWidth="3"
                  strokeDasharray="19.8,80.2"
                  strokeDashoffset="-56"
                  style={{
                    transition: "stroke-dasharray 1.5s ease 0.6s",
                    strokeDasharray: animate ? "19.8,80.2" : "0,100",
                  }}
                />
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="transparent"
                  stroke="rgb(125, 211, 252)"
                  strokeWidth="3"
                  strokeDasharray="6.2,93.8"
                  strokeDashoffset="-75.8"
                  style={{
                    transition: "stroke-dasharray 1.5s ease 0.9s",
                    strokeDasharray: animate ? "6.2,93.8" : "0,100",
                  }}
                />
              </svg>

              <div
                className={`absolute bg-gray-800 text-white text-xs font-semibold px-2 py-1 rounded ${
                  isDarkMode ? "bg-gray-700" : "bg-gray-800"
                }`}
                style={{
                  bottom: "8%",
                  left: "20%",
                  transform: "translate(-50%, 50%)",
                }}
              >
                38.6%
              </div>
            </div>

            <div className="mt-6 space-y-3 w-full">
              {sales.map((s, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between text-sm ${
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{
                        backgroundColor: isDarkMode ? s.darkColor : s.color,
                      }}
                    ></span>
                    <span>{s.label}</span>
                  </div>
                  <span>${s.value.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const RevenueChart = () => (
    <div
      className={`rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-500 transform ${
        isLoading ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
      } ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
      style={{ transitionDelay: "400ms" }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3
          className={`font-semibold ${isDarkMode ? "text-white" : "text-gray-900"}`}
        >
          Revenue
        </h3>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div
              className={`w-3 h-3 rounded-full ${
                isDarkMode ? "bg-gray-200" : "bg-gray-800"
              }`}
            ></div>
            <span
              className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
            >
              Current Week <span className="font-semibold">$58,211</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
            <span
              className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
            >
              Previous Week <span className="font-semibold">$68,768</span>
            </span>
          </div>
        </div>
      </div>

      <div className="relative h-72">
        <svg className="w-full h-full" viewBox="0 0 400 150">
          <defs>
            <linearGradient id="blueGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop
                offset="0%"
                stopColor="rgb(96, 165, 250)"
                stopOpacity="0.3"
              />
              <stop
                offset="100%"
                stopColor="rgb(96, 165, 250)"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
          <path
            d="M 0 100 Q 50 80 100 90 T 200 70 T 300 60 T 400 50"
            fill="none"
            stroke="rgb(96, 165, 250)"
            strokeWidth="2"
            className={`${isLoading ? "opacity-0" : "opacity-100"} transition-opacity duration-1000`}
            style={{
              strokeDasharray: isLoading ? "1000" : "0",
              strokeDashoffset: isLoading ? "1000" : "0",
              animation: isLoading ? "none" : "drawLine 2s ease-out forwards",
            }}
          />
          <path
            d="M 0 100 Q 50 85 100 60 T 200 80 T 300 45 T 400 30"
            fill="none"
            stroke={isDarkMode ? "rgb(209, 213, 219)" : "rgb(31, 41, 55)"}
            strokeWidth="2"
            strokeDasharray="10,5"
            className={`${isLoading ? "opacity-0" : "opacity-100"} transition-opacity duration-1000`}
            style={{
              strokeDasharray: isLoading ? "1000" : "10,5",
              strokeDashoffset: isLoading ? "1000" : "0",
              animation: isLoading
                ? "none"
                : "drawLine 2s ease-out 0.5s forwards",
            }}
          />
        </svg>

        <div
          className={`absolute left-2 top-[50px] flex flex-col text-xs space-y-12 -ml-8 ${
            isDarkMode ? "text-gray-400" : "text-gray-400"
          }`}
        >
          <span>30M</span>
          <span>20M</span>
          <span>10M</span>
          <span>0</span>
        </div>

        <div className="absolute bottom-0 left-0 w-full">
          <div
            className={`border-t mb-1 ${
              isDarkMode ? "border-gray-700" : "border-gray-200"
            }`}
          ></div>
          <div
            className={`flex justify-between text-xs mt-1 px-2 ${
              isDarkMode ? "text-gray-400" : "text-gray-400"
            }`}
          >
            {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((month) => (
              <div key={month} className="flex flex-col items-center">
                <div
                  className={`h-3 w-px mb-1 ${
                    isDarkMode ? "bg-gray-700" : "bg-gray-200"
                  }`}
                ></div>
                <span>{month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const LocationCard = () => {
    const data = [
      { city: "New York", value: 72 },
      { city: "San Francisco", value: 39 },
      { city: "Sydney", value: 25 },
      { city: "Singapore", value: 61 },
    ];

    return (
      <div
        className={`rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-500 w-80 ${
          isDarkMode ? "bg-gray-800" : "bg-white"
        }`}
      >
        <h3
          className={`font-semibold mb-6 ${
            isDarkMode ? "text-white" : "text-gray-900"
          }`}
        >
          Revenue by Location
        </h3>
        <div className="relative mb-6 h-36">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg"
            alt="World Map"
            className="w-full rounded"
            style={{
              filter: isDarkMode
                ? "brightness(0) saturate(100%) invert(60%) sepia(0%) saturate(0%) hue-rotate(180deg) brightness(90%) contrast(90%)" // greyish
                : "brightness(0) saturate(100%) invert(66%) sepia(44%) saturate(500%) hue-rotate(175deg) brightness(92%) contrast(90%)", // soft sky
            }}
          />

          <div
            className={`absolute top-8 left-14 w-2.5 h-2.5 rounded-full ${
              isDarkMode ? "bg-white" : "bg-sky-900"
            }`}
          ></div>
          <div
            className={`absolute top-10 left-24 w-2.5 h-2.5 rounded-full ${
              isDarkMode ? "bg-white" : "bg-sky-900"
            }`}
          ></div>
          <div
            className={`absolute bottom-8 right-24 w-2.5 h-2.5 rounded-full ${
              isDarkMode ? "bg-white" : "bg-sky-900"
            }`}
          ></div>
          <div
            className={`absolute bottom-10 right-10 w-2.5 h-2.5 rounded-full ${
              isDarkMode ? "bg-white" : "bg-sky-900"
            }`}
          ></div>
        </div>

        <div className="space-y-4">
          {data.map((item) => (
            <div key={item.city}>
              <div className="flex justify-between items-center mb-1">
                <span
                  className={`${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                >
                  {item.city}
                </span>
                <span
                  className={`font-medium ${isDarkMode ? "text-white" : "text-gray-900"}`}
                >
                  {item.value}K
                </span>
              </div>
              <div
                className={`w-full h-1 rounded ${
                  isDarkMode ? "bg-gray-700" : "bg-gray-200"
                }`}
              >
                <div
                  className="h-1 bg-blue-400 rounded"
                  style={{ width: `${(item.value / 80) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const SidebarItem = ({
    icon: Icon,
    label,
    active = false,
    hasSubmenu = false,
  }) => (
    <div
      className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 group ${
        active
          ? isDarkMode
            ? "bg-blue-900/20 text-blue-400"
            : "bg-blue-50 text-blue-600"
          : isDarkMode
            ? "text-gray-300 hover:bg-gray-700 hover:text-white"
            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
      }`}
      onClick={() => setActiveTab(label)}
    >
      <Icon
        size={20}
        className="group-hover:scale-110 transition-transform duration-200"
      />
      <span className="font-medium">{label}</span>
    </div>
  );

  const OrderList = () => {
    const [selectedOrders, setSelectedOrders] = useState(["#CM9804"]);
    const [searchQuery, setSearchQuery] = useState("");

    const orders = [
      {
        id: "#CM9801",
        user: { name: "Natali Craig" },
        project: "Landing Page",
        address: "Meadow Lane Oakland",
        date: "Just now",
        status: "In Progress",
        statusColor: "text-blue-500",
      },
      {
        id: "#CM9802",
        user: { name: "Kate Morrison" },
        project: "CRM Admin pages",
        address: "Larry San Francisco",
        date: "A minute ago",
        status: "Complete",
        statusColor: "text-green-500",
      },
      {
        id: "#CM9803",
        user: { name: "Drew Cano" },
        project: "Client Project",
        address: "Bagwell Avenue Ocala",
        date: "1 hour ago",
        status: "Pending",
        statusColor: "text-blue-400",
      },
      {
        id: "#CM9804",
        user: { name: "Orlando Diggs" },
        project: "Admin Dashboard",
        address: "Washburn Baton Rouge",
        date: "Yesterday",
        status: "Approved",
        statusColor: "text-yellow-500",
      },
      {
        id: "#CM9805",
        user: { name: "Andi Lane" },
        project: "App Landing Page",
        address: "Nest Lane Olivette",
        date: "Feb 2, 2023",
        status: "Rejected",
        statusColor: "text-gray-400",
      },
      {
        id: "#CM9801",
        user: { name: "Natali Craig" },
        project: "Landing Page",
        address: "Meadow Lane Oakland",
        date: "Just now",
        status: "In Progress",
        statusColor: "text-blue-500",
      },
      {
        id: "#CM9802",
        user: { name: "Kate Morrison" },
        project: "CRM Admin pages",
        address: "Larry San Francisco",
        date: "A minute ago",
        status: "Complete",
        statusColor: "text-green-500",
      },
      {
        id: "#CM9803",
        user: { name: "Drew Cano" },
        project: "Client Project",
        address: "Bagwell Avenue Ocala",
        date: "1 hour ago",
        status: "Pending",
        statusColor: "text-blue-400",
      },
      {
        id: "#CM9804",
        user: { name: "Orlando Diggs" },
        project: "Admin Dashboard",
        address: "Washburn Baton Rouge",
        date: "Yesterday",
        status: "Approved",
        statusColor: "text-yellow-500",
      },
      {
        id: "#CM9805",
        user: { name: "Andi Lane" },
        project: "App Landing Page",
        address: "Nest Lane Olivette",
        date: "Feb 2, 2023",
        status: "Rejected",
        statusColor: "text-gray-400",
      },
    ];

    const handleSelectOrder = (orderId) => {
      setSelectedOrders((prev) =>
        prev.includes(orderId)
          ? prev.filter((id) => id !== orderId)
          : [...prev, orderId]
      );
    };

    const handleSelectAll = () => {
      if (selectedOrders.length === orders.length) {
        setSelectedOrders([]);
      } else {
        setSelectedOrders(orders.map((order) => order.id));
      }
    };

    const getStatusDot = (status) => {
      const colors = {
        "In Progress": "bg-blue-500",
        Complete: "bg-green-500",
        Pending: "bg-blue-400",
        Approved: "bg-yellow-500",
        Rejected: "bg-gray-400",
      };
      return colors[status] || "bg-gray-400";
    };

    const getUserAvatar = (user) => {
      const initials = user.name
        .split(" ")
        .map((n) => n[0])
        .join("");
      const colors = {
        "Natali Craig": "bg-gray-600",
        "Kate Morrison": "bg-pink-500",
        "Drew Cano": "bg-red-600",
        "Orlando Diggs": "bg-yellow-600",
        "Andi Lane": "bg-orange-500",
      };
      return { initials, color: colors[user.name] || "bg-gray-500" };
    };

    return (
      <div className="p-6">
        <div className="flex items-center justify-between mt-6">
          <div className="flex items-center space-x-3">
            <button
              className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
                isDarkMode
                  ? "bg-gray-700 hover:bg-gray-600"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              <Plus
                className={`w-5 h-5 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
              />
            </button>
            <button
              className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
                isDarkMode
                  ? "bg-gray-700 hover:bg-gray-600"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              <Filter
                className={`w-5 h-5 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
              />
            </button>
            <button
              className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
                isDarkMode
                  ? "bg-gray-700 hover:bg-gray-600"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              <ArrowUpDown
                className={`w-5 h-5 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
              />
            </button>
          </div>

          <div className="relative">
            <Search
              className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${
                isDarkMode ? "text-gray-400" : "text-gray-400"
              }`}
            />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`pl-10 pr-4 py-2 w-80 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                isDarkMode
                  ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-500"
              }`}
            />
          </div>
        </div>

        <div className="overflow-x-auto mt-6">
          <table className="w-full">
            <thead>
              <tr
                className={`border-b ${isDarkMode ? "border-gray-700" : "border-gray-100"}`}
              >
                <th className="text-left py-4 px-6 w-12">
                  <input
                    type="checkbox"
                    checked={selectedOrders.length === orders.length}
                    onChange={handleSelectAll}
                    className={`w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 ${
                      isDarkMode
                        ? "bg-gray-800 border-gray-600"
                        : "bg-white border-gray-300"
                    }`}
                  />
                </th>
                <th
                  className={`text-left py-4 px-6 text-sm font-medium ${
                    isDarkMode ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  Order ID
                </th>
                <th
                  className={`text-left py-4 px-6 text-sm font-medium ${
                    isDarkMode ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  User
                </th>
                <th
                  className={`text-left py-4 px-6 text-sm font-medium ${
                    isDarkMode ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  Project
                </th>
                <th
                  className={`text-left py-4 px-6 text-sm font-medium ${
                    isDarkMode ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  Address
                </th>
                <th
                  className={`text-left py-4 px-6 text-sm font-medium ${
                    isDarkMode ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  Date
                </th>
                <th
                  className={`text-left py-4 px-6 text-sm font-medium ${
                    isDarkMode ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  Status
                </th>
                <th className="w-12"></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => {
                const avatar = getUserAvatar(order.user);
                const isSelected = selectedOrders.includes(order.id);

                return (
                  <tr
                    key={`${order.id}-${index}`}
                    className={`border-b transition-colors ${
                      isDarkMode
                        ? "border-gray-700 hover:bg-gray-800"
                        : "border-gray-50 hover:bg-gray-25"
                    } ${
                      isSelected
                        ? isDarkMode
                          ? "bg-blue-900/20"
                          : "bg-blue-25"
                        : ""
                    }`}
                  >
                    <td className="py-4 px-6">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleSelectOrder(order.id)}
                        className={`w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 ${
                          isDarkMode
                            ? "bg-gray-800 border-gray-600"
                            : "bg-white border-gray-300"
                        }`}
                      />
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`text-sm font-medium ${
                          isDarkMode ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {order.id}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-medium ${avatar.color}`}
                        >
                          {avatar.initials}
                        </div>
                        <span
                          className={`text-sm font-medium ${
                            isDarkMode ? "text-white" : "text-gray-900"
                          }`}
                        >
                          {order.user.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`text-sm ${
                          isDarkMode ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {order.project}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-1">
                        <span
                          className={`text-sm ${
                            isDarkMode ? "text-white" : "text-gray-900"
                          }`}
                        >
                          {order.address}
                        </span>
                        {order.address === "Nest Lane Olivette" &&
                          index === 4 && (
                            <div
                              className={`w-4 h-4 rounded flex items-center justify-center ${
                                isDarkMode ? "bg-gray-600" : "bg-gray-200"
                              }`}
                            >
                              <span
                                className={`text-xs ${
                                  isDarkMode ? "text-gray-300" : "text-gray-600"
                                }`}
                              >
                                📋
                              </span>
                            </div>
                          )}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        <Calendar
                          className={`w-4 h-4 ${
                            isDarkMode ? "text-gray-400" : "text-gray-400"
                          }`}
                        />
                        <span
                          className={`text-sm ${
                            isDarkMode ? "text-white" : "text-gray-900"
                          }`}
                        >
                          {order.date}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        <div
                          className={`w-2 h-2 rounded-full ${getStatusDot(order.status)}`}
                        ></div>
                        <span
                          className={`text-sm font-medium ${order.statusColor}`}
                        >
                          {order.status}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      {order.id === "#CM9805" && index === 4 && (
                        <button
                          className={`p-1 rounded transition-colors ${
                            isDarkMode
                              ? "hover:bg-gray-700"
                              : "hover:bg-gray-100"
                          }`}
                        >
                          <MoreHorizontal
                            className={`w-4 h-4 ${
                              isDarkMode ? "text-gray-400" : "text-gray-400"
                            }`}
                          />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div
          className={`flex items-center justify-center py-6 border-t ${
            isDarkMode ? "border-gray-700" : "border-gray-100"
          }`}
        >
          <div className="flex items-center space-x-2">
            <button
              className={`px-3 py-2 transition-colors ${
                isDarkMode
                  ? "text-gray-400 hover:text-gray-300"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">
              1
            </button>
            <button
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isDarkMode
                  ? "text-gray-400 hover:text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              2
            </button>
            <button
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isDarkMode
                  ? "text-gray-400 hover:text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              3
            </button>
            <button
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isDarkMode
                  ? "text-gray-400 hover:text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              4
            </button>
            <button
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isDarkMode
                  ? "text-gray-400 hover:text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              5
            </button>

            <button
              className={`px-3 py-2 transition-colors ${
                isDarkMode
                  ? "text-gray-400 hover:text-gray-300"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDarkMode ? "bg-gray-900" : "bg-gray-50"
      }`}
    >
      <style jsx>{`
        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes drawLine {
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      {showNotifications && <NotificationPanel />}

      <div className="flex">
        <aside
          className={`w-64 shadow-sm min-h-screen flex flex-col transition-colors duration-300 ${
            isDarkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <div
            className={`p-6 border-b ${
              isDarkMode ? "border-gray-700" : "border-gray-100"
            }`}
          >
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  isDarkMode ? "bg-gray-700" : "bg-gray-900"
                }`}
              >
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <span
                className={`text-xl font-bold ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                ByeWind
              </span>
            </div>
          </div>

          <nav className="flex-1 p-4">
            <div className="mb-6">
              <div className="flex gap-4 mb-4">
                <button
                  className={`font-medium border-b-2 pb-1 transition-all duration-200 ${
                    isDarkMode
                      ? "text-white border-white hover:text-blue-400 hover:border-blue-400"
                      : "text-gray-900 border-gray-900 hover:text-blue-600 hover:border-blue-600"
                  }`}
                >
                  Favorites
                </button>
                <button
                  className={`font-medium transition-colors duration-200 ${
                    isDarkMode
                      ? "text-gray-400 hover:text-white"
                      : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  Recently
                </button>
              </div>

              <div className="space-y-1">
                <SidebarItem icon={BarChart3} label="Overview" />
                <SidebarItem icon={FolderOpen} label="Projects" />
              </div>
            </div>

            <div className="mb-6">
              <h3
                className={`text-sm font-medium mb-3 ${
                  isDarkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                Dashboards
              </h3>
              <div className="space-y-1">
                <SidebarItem icon={LayoutDashboard} label="Default" active />
                <SidebarItem icon={BarChart3} label="eCommerce" />
                <SidebarItem icon={FolderOpen} label="Projects" />
                <SidebarItem icon={BookOpen} label="Online Courses" />
              </div>
            </div>

            <div>
              <h3
                className={`text-sm font-medium mb-3 ${
                  isDarkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                Pages
              </h3>
              <div className="space-y-1">
                <SidebarItem icon={User} label="User Profile" hasSubmenu />
                <div className="ml-6 space-y-1 text-sm">
                  <div
                    className={`cursor-pointer py-1 transition-colors duration-200 ${
                      isDarkMode
                        ? "text-gray-300 hover:text-white"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Overview
                  </div>
                  <div
                    className={`cursor-pointer py-1 transition-colors duration-200 ${
                      isDarkMode
                        ? "text-gray-300 hover:text-white"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Projects
                  </div>
                  <div
                    className={`cursor-pointer py-1 transition-colors duration-200 ${
                      isDarkMode
                        ? "text-gray-300 hover:text-white"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Campaigns
                  </div>
                  <div
                    className={`cursor-pointer py-1 transition-colors duration-200 ${
                      isDarkMode
                        ? "text-gray-300 hover:text-white"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Documents
                  </div>
                  <div
                    className={`cursor-pointer py-1 transition-colors duration-200 ${
                      isDarkMode
                        ? "text-gray-300 hover:text-white"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Followers
                  </div>
                </div>
                <SidebarItem icon={Settings} label="Account" />
                <SidebarItem icon={Building2} label="Corporate" />
                <SidebarItem icon={FileText} label="Blog" />
                <SidebarItem icon={MessageSquare} label="Social" />
              </div>
            </div>
          </nav>
        </aside>

        <main className="flex-1">
          <header
            className={`border-b px-6 py-4 transition-colors duration-300 ${
              isDarkMode
                ? "bg-gray-800 border-gray-700"
                : "bg-white border-gray-100"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className={`flex items-center gap-2 ${
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  <LayoutDashboard size={16} />
                  <Star size={16} />
                </div>
                <nav
                  className={`text-sm ${
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  Dashboards /{" "}
                  <span
                    className={`font-medium ${
                      isDarkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Default
                  </span>
                </nav>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search
                    size={16}
                    className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
                      isDarkMode ? "text-gray-400" : "text-gray-400"
                    }`}
                  />
                  <input
                    type="text"
                    placeholder="Search"
                    className={`pl-10 pr-12 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 w-64 ${
                      isDarkMode
                        ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                        : "bg-white border-gray-200 text-gray-900 placeholder-gray-500"
                    }`}
                  />
                  <div
                    className={`absolute right-3 top-1/2 transform -translate-y-1/2 text-xs px-2 py-1 rounded 
      ${isDarkMode ? "bg-gray-600 text-gray-200" : "bg-gray-100 text-gray-500"}`}
                  >
                    ⌘/
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    className="p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 hover:scale-110"
                    onClick={toggleTheme}
                  >
                    {isDarkMode ? <Moon size={20} /> : <Sun size={20} />}
                  </button>
                  <button className="p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 hover:scale-110">
                    <RotateCcw size={20} />
                  </button>
                  <button
                    className="p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 hover:scale-110"
                    onClick={() => setShowNotifications(true)}
                  >
                    <Bell size={20} />
                  </button>
                  <button
                    className="p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 hover:scale-110"
                    onClick={() => setShowOrderList(!showOrderList)}
                  >
                    <LayoutDashboard size={20} />
                  </button>
                </div>
              </div>
            </div>
          </header>

          {showOrderList ? (
            <OrderList />
          ) : (
            <div className="p-6">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                eCommerce
              </h1>

              <div className="flex flex-col xl:flex-row gap-6 mb-8">
                <div className="grid grid-cols-2 gap-6 flex-1">
                  <StatCard
                    title="Customers"
                    value="3,781"
                    change="+11.01%"
                    trend="up"
                    delay={100}
                    sky={true}
                  />
                  <StatCard
                    title="Revenue"
                    value="$695"
                    change="+15.03%"
                    trend="up"
                    delay={200}
                  />
                  <StatCard
                    title="Orders"
                    value="1,219"
                    change="-0.03%"
                    trend="down"
                    delay={300}
                  />
                  <StatCard
                    title="Growth"
                    value="30.1%"
                    change="+6.08%"
                    trend="up"
                    delay={400}
                    sky={true}
                  />
                </div>

                <div className="flex-1">
                  <ProjectionsChart />
                </div>
              </div>

              <div className="flex flex-col xl:flex-row gap-6 mb-3">
                <div className="flex-1 xl:flex-[0.9]">
                  <RevenueChart />
                </div>
                <div className="flex-1 xl:flex-[0.4]">
                  <LocationCard />
                </div>
              </div>

              <ProductsAndSalesSection />
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
