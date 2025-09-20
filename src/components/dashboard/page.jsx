import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Command, 
  Sun, 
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
  Users,
  MessageSquare,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Default');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const StatCard = ({ title, value, change, trend, delay = 0 }) => (
    <div 
      className={`bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-500 transform ${
        isLoading ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <h3 className="text-gray-600 text-sm font-medium mb-2">{title}</h3>
      <div className="flex items-center justify-between">
        <span className="text-3xl font-bold text-gray-900">{value}</span>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium ${
          trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {change}
        </div>
      </div>
    </div>
  );

  const ProjectionsChart = () => (
    <div className={`bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-500 transform ${
      isLoading ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
    }`}
    style={{ transitionDelay: '300ms' }}
    >
      <h3 className="text-gray-900 font-semibold mb-6">Projections vs Actuals</h3>
      <div className="relative h-64">
        <div className="absolute inset-0 flex items-end justify-between px-2">
          {[
            { month: 'Jan', light: 65, dark: 45 },
            { month: 'Feb', light: 85, dark: 70 },
            { month: 'Mar', light: 75, dark: 60 },
            { month: 'Apr', light: 95, dark: 80 },
            { month: 'May', light: 70, dark: 55 },
            { month: 'Jun', light: 90, dark: 75 }
          ].map((data, index) => (
            <div key={data.month} className="flex flex-col items-center gap-2 flex-1 max-w-16">
              <div className="flex gap-1 items-end h-40">
                <div 
                  className="bg-blue-300 w-4 rounded-t hover:bg-blue-400 transition-colors duration-300 transform hover:scale-105"
                  style={{ 
                    height: `${data.light}%`,
                    animationDelay: `${index * 100}ms`,
                    animation: isLoading ? 'none' : 'slideUp 0.6s ease-out forwards'
                  }}
                />
                <div 
                  className="bg-blue-500 w-4 rounded-t hover:bg-blue-600 transition-colors duration-300 transform hover:scale-105"
                  style={{ 
                    height: `${data.dark}%`,
                    animationDelay: `${index * 100 + 50}ms`,
                    animation: isLoading ? 'none' : 'slideUp 0.6s ease-out forwards'
                  }}
                />
              </div>
              <span className="text-xs text-gray-500">{data.month}</span>
            </div>
          ))}
        </div>
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-400 -ml-8">
          <span>30M</span>
          <span>20M</span>
          <span>10M</span>
          <span>0</span>
        </div>
      </div>
    </div>
  );

  const RevenueChart = () => (
    <div className={`bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-500 transform ${
      isLoading ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
    }`}
    style={{ transitionDelay: '400ms' }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-gray-900 font-semibold">Revenue</h3>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-800 rounded-full"></div>
            <span className="text-gray-600">Current Week <span className="font-semibold">$58,211</span></span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
            <span className="text-gray-600">Previous Week <span className="font-semibold">$68,768</span></span>
          </div>
        </div>
      </div>
      
      <div className="relative h-48">
        <svg className="w-full h-full" viewBox="0 0 400 150">
          <defs>
            <linearGradient id="blueGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgb(96, 165, 250)" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="rgb(96, 165, 250)" stopOpacity="0"/>
            </linearGradient>
          </defs>
          
          <path
            d="M 0 100 Q 50 80 100 90 T 200 70 T 300 60 T 400 50"
            fill="none"
            stroke="rgb(96, 165, 250)"
            strokeWidth="3"
            className={`${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-1000`}
            style={{
              strokeDasharray: isLoading ? '1000' : '0',
              strokeDashoffset: isLoading ? '1000' : '0',
              animation: isLoading ? 'none' : 'drawLine 2s ease-out forwards'
            }}
          />
          
          <path
            d="M 0 120 Q 80 100 150 110 T 250 90 T 350 80 T 400 70"
            fill="none"
            stroke="rgb(31, 41, 55)"
            strokeWidth="3"
            strokeDasharray="10,5"
            className={`${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-1000`}
            style={{
              strokeDasharray: isLoading ? '1000' : '10,5',
              strokeDashoffset: isLoading ? '1000' : '0',
              animation: isLoading ? 'none' : 'drawLine 2s ease-out 0.5s forwards'
            }}
          />
        </svg>
        
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-400 -ml-8">
          <span>30M</span>
          <span>20M</span>
          <span>10M</span>
          <span>0</span>
        </div>
        
        <div className="absolute bottom-0 left-0 w-full flex justify-between text-xs text-gray-400 mt-4">
          {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map(month => (
            <span key={month}>{month}</span>
          ))}
        </div>
      </div>
    </div>
  );

  const LocationCard = () => (
    <div className={`bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-500 transform ${
      isLoading ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
    }`}
    style={{ transitionDelay: '500ms' }}
    >
      <h3 className="text-gray-900 font-semibold mb-6">Revenue by Location</h3>
      
      <div className="relative mb-6 bg-gray-50 rounded-lg p-4 h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-200 opacity-30"></div>
        <div className="relative z-10">
          {[
            { top: '20%', left: '25%', size: 'w-3 h-3' },
            { top: '35%', left: '15%', size: 'w-2 h-2' },
            { top: '45%', left: '35%', size: 'w-4 h-4' },
            { top: '60%', left: '45%', size: 'w-2 h-2' },
            { top: '75%', left: '55%', size: 'w-3 h-3' }
          ].map((dot, index) => (
            <div
              key={index}
              className={`absolute ${dot.size} bg-blue-600 rounded-full transform transition-all duration-500 hover:scale-150 hover:bg-blue-700`}
              style={{ 
                top: dot.top, 
                left: dot.left,
                animationDelay: `${index * 200}ms`,
                animation: isLoading ? 'none' : 'ping 2s infinite'
              }}
            />
          ))}
        </div>
      </div>
      
      <div className="space-y-3">
        {[
          { city: 'New York', value: '72K' },
          { city: 'San Francisco', value: '39K' },
          { city: 'Sydney', value: '25K' },
          { city: 'Singapore', value: '61K' }
        ].map((location, index) => (
          <div key={location.city} className="flex justify-between items-center group">
            <span className="text-gray-700 group-hover:text-blue-600 transition-colors duration-200">{location.city}</span>
            <span className="font-semibold text-gray-900">{location.value}</span>
          </div>
        ))}
      </div>
    </div>
  );

  const SidebarItem = ({ icon: Icon, label, active = false, hasSubmenu = false }) => (
    <div 
      className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 group ${
        active ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
      }`}
      onClick={() => setActiveTab(label)}
    >
      <Icon size={20} className="group-hover:scale-110 transition-transform duration-200" />
      <span className="font-medium">{label}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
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
      
      <div className="flex">
        <aside className="w-64 bg-white shadow-sm min-h-screen flex flex-col">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <span className="text-xl font-bold text-gray-900">ByeWind</span>
            </div>
          </div>
          
          <nav className="flex-1 p-4">
            <div className="mb-6">
              <div className="flex gap-4 mb-4">
                <button className="text-gray-900 font-medium border-b-2 border-gray-900 pb-1 transition-all duration-200 hover:text-blue-600 hover:border-blue-600">
                  Favorites
                </button>
                <button className="text-gray-500 font-medium hover:text-gray-900 transition-colors duration-200">
                  Recently
                </button>
              </div>
              
              <div className="space-y-1">
                <SidebarItem icon={BarChart3} label="Overview" />
                <SidebarItem icon={FolderOpen} label="Projects" />
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-500 mb-3">Dashboards</h3>
              <div className="space-y-1">
                <SidebarItem icon={LayoutDashboard} label="Default" active />
                <SidebarItem icon={BarChart3} label="eCommerce" />
                <SidebarItem icon={FolderOpen} label="Projects" />
                <SidebarItem icon={BookOpen} label="Online Courses" />
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-3">Pages</h3>
              <div className="space-y-1">
                <SidebarItem icon={User} label="User Profile" hasSubmenu />
                <div className="ml-6 space-y-1 text-sm">
                  <div className="text-gray-600 hover:text-gray-900 cursor-pointer py-1 transition-colors duration-200">Overview</div>
                  <div className="text-gray-600 hover:text-gray-900 cursor-pointer py-1 transition-colors duration-200">Projects</div>
                  <div className="text-gray-600 hover:text-gray-900 cursor-pointer py-1 transition-colors duration-200">Campaigns</div>
                  <div className="text-gray-600 hover:text-gray-900 cursor-pointer py-1 transition-colors duration-200">Documents</div>
                  <div className="text-gray-600 hover:text-gray-900 cursor-pointer py-1 transition-colors duration-200">Followers</div>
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
          <header className="bg-white border-b border-gray-100 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-gray-500">
                  <LayoutDashboard size={16} />
                  <Star size={16} />
                </div>
                <nav className="text-sm text-gray-500">
                  Dashboards / <span className="text-gray-900 font-medium">Default</span>
                </nav>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Search"
                    className="pl-10 pr-12 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 w-64"
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
                    ⌘/
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <button className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all duration-200 hover:scale-110">
                    <Sun size={20} />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all duration-200 hover:scale-110">
                    <RotateCcw size={20} />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all duration-200 hover:scale-110">
                    <Bell size={20} />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all duration-200 hover:scale-110">
                    <LayoutDashboard size={20} />
                  </button>
                </div>
              </div>
            </div>
          </header>
          
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">eCommerce</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
              <StatCard title="Customers" value="3,781" change="+11.01%" trend="up" delay={100} />
              <StatCard title="Orders" value="1,219" change="-0.03%" trend="down" delay={200} />
              <StatCard title="Revenue" value="$695" change="+15.03%" trend="up" delay={300} />
              <StatCard title="Growth" value="30.1%" change="+6.08%" trend="up" delay={400} />
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
              <div className="xl:col-span-1">
                <ProjectionsChart />
              </div>
              <div className="xl:col-span-1">
                <RevenueChart />
              </div>
              <div className="xl:col-span-1">
                <LocationCard />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;