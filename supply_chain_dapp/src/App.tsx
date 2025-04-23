// src/App.js
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import FarmerDashboard from './components/FarmerDashboard';
import DistributorDashboard from './components/DistributorDashboard';
import RetailerDashboard from './components/RetailerDashboard';
import ConsumerDashboard from './components/ConsumerDashboard';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './Home';
import GeneralDashboard from './components/GeneralDashboard'; // import this new component
import Footer from './components/Footer';

function DashboardLayout() {
  return (
    <div className="flex flex-1 bg-[url('/bg5.png')] bg-cover bg-center">
      <Sidebar />
      <div className="flex-1 p-4 overflow-auto">
        <Routes>
          <Route path="/dashboard" element={<GeneralDashboard />} />
          <Route path="/farmer" element={<FarmerDashboard />} />
          <Route path="/distributor" element={<DistributorDashboard />} />
          <Route path="/retailer" element={<RetailerDashboard />} />
          <Route path="/consumer" element={<ConsumerDashboard />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/farmer') || location.pathname.startsWith('/distributor') || location.pathname.startsWith('/retailer') || location.pathname.startsWith('/consumer');
  

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col overflow-hidden">
      <Navbar />
 
      {isDashboard ? <DashboardLayout /> : <Home />}
      <Footer/>
    </div>
  );
}

export default function WrappedApp() {
  return (
    <Router>
      <App />
    </Router>
  );
}































// // src/App.js
// import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
// import FarmerDashboard from './components/FarmerDashboard';
// import DistributorDashboard from './components/DistributorDashboard';
// import RetailerDashboard from './components/RetailerDashboard';
// import ConsumerDashboard from './components/ConsumerDashboard';
// import Navbar from './components/Navbar';
// import Sidebar  from './components/Sidebar';

// function App() {
//   return (
//     <Router>
//       <div className="bg-gray-800 text-white min-h-screen flex flex-col">
//         {/* Header */}
//         <Navbar/>

//         {/* Main layout */}
//         <div className="flex flex-1">
//           <Sidebar/>

//           {/* Main Content Area (Dashboard pages) */}
//           <div className="flex-1 p-4 overflow-auto">
//             <Routes>
//               <Route path="/farmer" element={<FarmerDashboard />} />
//               <Route path="/distributor" element={<DistributorDashboard />} />
//               <Route path="/retailer" element={<RetailerDashboard />} />
//               <Route path="/consumer" element={<ConsumerDashboard />} />
//             </Routes>
//           </div>
//         </div>
//       </div>
//     </Router>
//   );
// }

// export default App;
