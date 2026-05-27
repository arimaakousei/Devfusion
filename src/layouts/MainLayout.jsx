import AppSidebar from "@/components/sidebar/AppSidebar";
import Navbar from "@/components/navbar/Navbar";

function MainLayout({ children }) {
  return (
    <div className="flex bg-zinc-100 min-h-screen">
      <AppSidebar />

      <div className="ml-64 w-full">
        <Navbar />

        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}

export default MainLayout;