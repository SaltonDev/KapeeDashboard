import { Menu, Search, Bell, User } from "lucide-react";

const Header = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  return (
    <header className="bg-white backdrop-blur-xl border-b border-gray-200 px-8 py-4">
      <div className="flex items-center justify-between">
        {/* Left Section: Menu + Search */}
        <div className="flex items-center space-x-6">
          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-yellow-400/20 rounded-lg transition-colors lg:hidden"
          >
            <Menu className="w-5 h-5 text-black" />
          </button>
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-black/70" />
            <input
              type="text"
              placeholder="Search analytics, reports..."
              className="bg-white border border-gray-300 rounded-xl pl-10 pr-4 py-2 w-80 text-black placeholder-black/50 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
            />
          </div>
        </div>

        {/* Right Section: Notifications + User */}
        <div className="flex items-center space-x-4">
          <button className="relative p-2 hover:bg-yellow-400/20 rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-black/70" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-black">Alex Johnson</p>
              <p className="text-xs text-black/70">Sales Manager</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
