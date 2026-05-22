import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  HiOutlineVideoCamera,
  HiOutlineUsers,
  HiOutlineTruck,
  HiOutlineX,
} from "react-icons/hi";

const navItems = [
  {
    to: "/admin/homeHeader",
    label: "Bosh sahifa",
    icon: HiOutlineVideoCamera,
  },
  {
    to: "/admin/testDrive",
    label: "Test-drayv",
    icon: HiOutlineUsers,
  },
  {
    to: "/admin/handleModels",
    label: "Modellar",
    icon: HiOutlineTruck,
  },
] as const;



function AdminPanel() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `group flex items-start gap-3 rounded-xl px-3 py-3 transition-all ${
      isActive
        ? "bg-violet-600 text-white shadow-md shadow-violet-200"
        : "text-slate-600 hover:bg-slate-100"
    }`;

  const SidebarContent = () => (
    <>
      <div className="px-4 pt-6 pb-4">
        <div className="flex items-center gap-3">
          
          <div>
            <img src="../" alt="" />
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map(({ to, label, desc, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={linkClass}
            onClick={() => setMobileOpen(false)}
          >
            <Icon className="w-5 h-5 mt-0.5 shrink-0" />
            <div>
              <span className="block text-sm font-medium">{label}</span>
              <span
                className={`block text-xs mt-0.5 ${
                  pathname === to ? "text-violet-200" : "text-slate-400"
                }`}
              >
                {desc}
              </span>
            </div>
          </NavLink>
        ))}
      </nav>

      
    </>
  );

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-800 flex font-sans">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Yopish"
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-[260px] shrink-0 bg-white border-r border-slate-200 flex flex-col transition-transform duration-200 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          type="button"
          className="lg:hidden absolute top-4 right-4 p-2 text-slate-500"
          onClick={() => setMobileOpen(false)}
          aria-label="Menyuni yopish"
        >
          <HiOutlineX className="w-5 h-5" />  
        </button>
        <SidebarContent />
      </aside>

      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            
            <div className="min-w-0">
              <p>
                Admin
              </p>
            </div>
          </div>

          
        </header>

        <main className="flex-1 p-4 sm:p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminPanel;
