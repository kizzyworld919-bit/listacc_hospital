import { Link, Outlet } from "react-router-dom";
import { AuthProvider } from "../providers/AuthProvider";

const AdminDashboard = () => {
  
  const menuItems = [
    { name: "Overview", path: "/admin", icon: "📊" },
    { name: "Patients", path: "/admin/patients", icon: "👤" },
    { name: "Doctors", path: "/admin/doctors", icon: "👨‍⚕️" },
    { name: "Nurses", path: "/admin/nurses", icon: "👩‍⚕️" },
    { name: "Diagnosis", path: "/admin/diagnosis", icon: "📝" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
     
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-slate-700">
          Admin Panel
        </div>
        <nav className="flex-grow mt-6">
          <ul className="space-y-2 px-4">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-blue-600 transition-colors"
                >
                  <span>{item.icon}</span>
                  <span className="font-medium">{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
       
      </aside>

     
      <main className="flex-grow p-10">
        <header className="mb-8 flex justify-between items-center bg-white p-6 rounded-xl shadow-sm">
          <h1 className="text-2xl font-bold text-slate-800">
            Hospital Management
          </h1>
          <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
            Logout
          </button>
        </header>

        
        <div className="bg-white p-8 rounded-xl shadow-sm min-h-[70vh]">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
