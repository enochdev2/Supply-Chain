import { NavLink } from "react-router-dom";
import {
  Home,
  Tractor,
  Truck,
  Store,
  UserCheck,
  LayoutDashboard
} from "lucide-react";

const Sidebar = () => {
  const baseClass = "flex items-center gap-2 p-2 rounded-lg";
  const activeClass = "bg-blue-950 text-white";
  const inactiveClass = "text-blue-300 hover:bg-gray-600";

  return (
    <nav className="bg-[url('/bg5.png')] bg-cover bg-center w-64 pt-16 p-4 min-h-screen shadow-lg">
      <ul className="space-y-2">
        <li>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/farmer"
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            <Tractor size={18} />
            <span>Farmer</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/distributor"
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            <Truck size={18} />
            <span>Distributor</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/retailer"
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            <Store size={18} />
            <span>Retailer</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/consumer"
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            <UserCheck size={18} />
            <span>Consumer</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Sidebar;

















// import { Link, useLocation } from "react-router-dom";
// import { Leaf, Truck, Store, User } from "lucide-react";

// const Sidebar = () => {
//   const location = useLocation();

//   const navItems = [
//     { name: "Farmer", path: "/farmer", icon: <Leaf size={20} /> },
//     { name: "Distributor", path: "/distributor", icon: <Truck size={20} /> },
//     { name: "Retailer", path: "/retailer", icon: <Store size={20} /> },
//     { name: "Consumer", path: "/consumer", icon: <User size={20} /> },
//   ];

//   return (
//     <nav className="bg-gray-800 w-64 min-h-screen p-6 shadow-md text-white">
//       <h2 className="text-xl font-semibold text-blue-400 mb-8 tracking-wide">Supply Chain</h2>
//       <ul className="space-y-4">
//         {navItems.map(({ name, path, icon }) => {
//           const isActive = location.pathname === path;

//           return (
//             <li key={name}>
//               <Link
//                 to={path}
//                 className={`flex items-center space-x-3 p-2 rounded-md transition ${
//                   isActive
//                     ? "bg-blue-600 text-white font-semibold shadow-md"
//                     : "hover:bg-gray-700 hover:text-blue-300 text-gray-300"
//                 }`}
//               >
//                 {icon}
//                 <span>{name}</span>
//               </Link>
//             </li>
//           );
//         })}
//       </ul>
//     </nav>
//   );
// };

// export default Sidebar;
