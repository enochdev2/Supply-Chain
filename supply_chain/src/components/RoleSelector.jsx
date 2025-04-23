const roles = ["Farmer", "Distributor", "Retailer", "Consumer"];

const RoleSelector = ({ selectedRole, setSelectedRole }) => {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-gray-700 mb-2">Select Role</h3>
      <div className="flex gap-2 flex-wrap">
        {roles.map((role) => (
          <button
            key={role}
            onClick={() => setSelectedRole(role)}
            className={`px-4 py-2 rounded ${
              selectedRole === role
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            {role}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RoleSelector;
