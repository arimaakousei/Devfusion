import { Bell, Search } from "lucide-react";

function Navbar() {
  return (
    <div className="h-16 border-b flex items-center justify-between px-6 bg-white">
      <div className="flex items-center gap-3 bg-zinc-100 px-4 py-2 rounded-lg">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none"
        />
      </div>

      <div className="flex items-center gap-5">
        <Bell />
        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="w-10 h-10 rounded-full"
        />
      </div>
    </div>
  );
}

export default Navbar;