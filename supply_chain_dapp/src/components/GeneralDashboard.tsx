import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
} from 'recharts';

const pieData = [
  { name: 'Active', value: 90 },
  { name: 'Inactive', value: 30 },
];

const barData = [
  { name: 'Q1', value: 15 },
  { name: 'Q2', value: 20 },
  { name: 'Q3', value: 10 },
  { name: 'Q4', value: 13 },
];

const lineData = [
  { name: 'Jan', consumers: 300 },
  { name: 'Feb', consumers: 320 },
  { name: 'Mar', consumers: 410 },
  { name: 'Apr', consumers: 430 },
];

const COLORS = ['#38bdf8', '#1e293b']; // Blue and Dark

const GeneralDashboard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Farmer - Pie Chart */}
      <div className="bg-black/60 p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold text-blue-400 mb-4">Farmers</h3>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              outerRadius={60}
              label
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
        <p className="text-center text-gray-300 mt-2">Active vs Inactive Farmers</p>
      </div>

      {/* Distributor - Bar Chart */}
      <div className="bg-black/60 p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold text-blue-400 mb-4">Distributors</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={barData}>
            <XAxis dataKey="name" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
            <Bar dataKey="value" fill="#38bdf8" />
          </BarChart>
        </ResponsiveContainer>
        <p className="text-center text-gray-300 mt-2">Quarterly Registrations</p>
      </div>

      {/* Retailer - Raw Stats */}
      <div className="bg-black/60 p-6 rounded-xl shadow-lg text-center">
        <h3 className="text-xl font-semibold text-blue-400 mb-2">Retailers</h3>
        <p className="text-5xl font-bold text-white">78</p>
        <p className="text-gray-400">Retail Stores Participating</p>
      </div>

      {/* Consumer - Line Chart */}
      <div className="bg-black/60 p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold text-blue-400 mb-4">Consumers</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={lineData}>
            <XAxis dataKey="name" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <CartesianGrid stroke="#374151" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="consumers" stroke="#38bdf8" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
        <p className="text-center text-gray-300 mt-2">Monthly Consumer Growth</p>
      </div>
    </div>
  );
};

export default GeneralDashboard;




























// const GeneralDashboard = () => {
//     return (
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Farmer metric card */}
//         <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
//           <h3 className="text-xl font-semibold text-blue-400 mb-2">Farmers</h3>
//           <p className="text-4xl font-bold text-white">120</p>
//           <p className="text-gray-400">Registered Farmers</p>
//         </div>
  
//         {/* Distributor metric card */}
//         <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
//           <h3 className="text-xl font-semibold text-blue-400 mb-2">Distributors</h3>
//           <p className="text-4xl font-bold text-white">58</p>
//           <p className="text-gray-400">Registered Distributors</p>
//         </div>
  
//         {/* Retailer metric card */}
//         <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
//           <h3 className="text-xl font-semibold text-blue-400 mb-2">Retailers</h3>
//           <p className="text-4xl font-bold text-white">78</p>
//           <p className="text-gray-400">Retail Stores Participating</p>
//         </div>
  
//         {/* Consumer metric card */}
//         <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
//           <h3 className="text-xl font-semibold text-blue-400 mb-2">Consumers</h3>
//           <p className="text-4xl font-bold text-white">430</p>
//           <p className="text-gray-400">Verified Buyers</p>
//         </div>
//       </div>
//     );
//   };
  
//   export default GeneralDashboard;
   