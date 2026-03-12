import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function AppLayout() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  const linkClasses = ({ isActive }) =>
    `p-3 rounded-lg transition flex items-center gap-2 ${
      isActive
        ? "bg-gray-700 font-semibold"
        : "hover:bg-gray-700"
    }`;

  return (
    <div className="flex min-h-screen bg-gray-100">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col justify-between shadow-xl">
        
        <div>
          <h2 className="text-2xl font-bold p-6 border-b border-gray-700">
            AgendaPro
          </h2>

          <nav className="flex flex-col p-4 gap-2">

            <NavLink to="/dashboard" className={linkClasses}>
              📊 <span>Dashboard</span>
            </NavLink>

            <NavLink to="/clients" className={linkClasses}>
              👥 <span>Clientes</span>
            </NavLink>

            <NavLink to="/services" className={linkClasses}>
              ✂️ <span>Servicios</span>
            </NavLink>

            <NavLink to="/appointments" className={linkClasses}>
              📅 <span>Citas</span>
            </NavLink>

          </nav>
        </div>

        {/* LOGOUT */}
        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 hover:bg-red-600 p-3 rounded-lg transition font-medium"
          >
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* CONTENIDO */}
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>

    </div>
  );
}