import {
  LayoutDashboard,
  FolderKanban,
  ClipboardList,
  FileCode,
  BookOpen,
  Bell,
  Settings,
} from "lucide-react";

const menuItems = [
  { title: "Dashboard", icon: LayoutDashboard },
  { title: "Projects", icon: FolderKanban },
  { title: "Tasks", icon: ClipboardList },
  { title: "Snippets", icon: FileCode },
  { title: "Wiki", icon: BookOpen },
  { title: "Notifications", icon: Bell },
  { title: "Settings", icon: Settings },
];

function AppSidebar() {
  return (
    <div className="w-64 h-screen bg-black text-white p-5 fixed">
      <h1 className="text-2xl font-bold mb-10">DevCollab</h1>

      <div className="space-y-3">
        {menuItems.map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-zinc-800 cursor-pointer transition"
          >
            <item.icon size={20} />
            <span>{item.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AppSidebar;