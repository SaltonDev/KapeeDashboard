

const SettingsPage = () => {
  return (
    <div className="text-black">
      <h1 className="text-3xl font-bold mb-4">Settings</h1>
      <p className="text-gray-600 mb-6">Update application settings and preferences.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold mb-2">General Settings</h2>
          <p className="text-gray-700">Manage site settings, payment options, and notifications.</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold mb-2">User Management</h2>
          <p className="text-gray-700">Add/remove users, roles, and permissions.</p>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
