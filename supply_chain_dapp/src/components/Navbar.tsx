import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAccount } from "wagmi";
import { Account } from "./accounts";
import { WalletOptions } from "./wallet-options";

function ConnectWallet() {
  const { isConnected } = useAccount();
  if (isConnected) return <Account />;
  return <WalletOptions />;
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-[url('/bg4.png')] bg-cover bg-center shadow-md px-4 py-3 flex items-center justify-between">
      <Link to="/">
        <div className="text-xl font-bold text-blue-600">SupplyChain DApp</div>
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex space-x-6 text-gray-700 font-bold">
        <Link to="/" className="text-gray-300 hover:text-blue-400">
          Home
        </Link>
        <Link to="/dashboard" className="text-gray-300 hover:text-blue-600">
         Dashboard
        </Link>
        <Link to="/batches" className="text-gray-300 hover:text-blue-600">
          Batches
        </Link>
        <Link to="/products" className="hover:text-blue-600 text-gray-300 ">
          Products
        </Link>
      </div>

      {/* Wallet Button */}
      <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 text-sm">
        <ConnectWallet />
        Connect Wallet
      </button>

      {/* Mobile Menu Button */}
      <div className="md:hidden ml-4">
        <button onClick={toggleMenu}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md py-4 px-6 space-y-4 md:hidden z-50">
          <Link to="/dashboard" className="block text-gray-700 hover:text-blue-600">
            General Dashboard
          </Link>
          <Link to="/batches" className="block text-gray-700 hover:text-blue-600">
            Batches
          </Link>
          <Link to="/products" className="block text-gray-700 hover:text-blue-600">
            Products
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;























// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { Menu, X } from "lucide-react";
// import { useAccount } from "wagmi";
// import { Account } from "./accounts";
// import { WalletOptions } from "./wallet-options";

// function ConnectWallet() {
//   const { isConnected } = useAccount();
//   if (isConnected) return <Account />;
//   return <WalletOptions />;
// }

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const toggleMenu = () => setIsOpen(!isOpen);

//   return (
//     <nav className="bg-white shadow-md px-4 py-3 flex items-center justify-between">
//       <Link to="/">
//         {/* Logo / Brand */}
//         <div className="text-xl font-bold text-blue-600">SupplyChain DApp</div>
//       </Link>

//       {/* Desktop Nav */}
//       <div className="hidden md:flex space-x-6 text-gray-700 font-medium">
//         <Link to="/" className="text-gray-300 hover:text-blue-400">
//           Home
//         </Link>
//         <Link to="/farmer" className="text-gray-300 hover:text-blue-400">
//           Dashboard
//         </Link>
//         <a href="#dashboard" className="hover:text-blue-600">
//           Dashboard
//         </a>
//         <a href="#batches" className="hover:text-blue-600">
//           Batches
//         </a>
//         <a href="#products" className="hover:text-blue-600">
//           Products
//         </a>
//       </div>

//       {/* Wallet Button */}
//       <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 text-sm">
//         <ConnectWallet />
//         Connect Wallet
//       </button>

//       {/* Mobile menu button */}
//       <div className="md:hidden ml-4">
//         <button onClick={toggleMenu}>
//           {isOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>
//       </div>

//       {/* Mobile Nav */}
//       {isOpen && (
//         <div className="absolute top-16 left-0 w-full bg-white shadow-md py-4 px-6 space-y-4 md:hidden z-50">
//           <a
//             href="#dashboard"
//             className="block text-gray-700 hover:text-blue-600"
//           >
//             Dashboard
//           </a>
//           <a
//             href="#batches"
//             className="block text-gray-700 hover:text-blue-600"
//           >
//             Batches
//           </a>
//           <a
//             href="#products"
//             className="block text-gray-700 hover:text-blue-600"
//           >
//             Products
//           </a>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;
