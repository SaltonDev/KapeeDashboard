

const ProfilePage = () => {
  return (
    <div className="text-black">
      <h1 className="text-3xl font-bold mb-4">Profile</h1>
      <p className="text-gray-600 mb-6">Manage your personal information and settings.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold mb-2">Personal Info</h2>
          <p className="text-gray-700">Name, Email, Phone, Address...</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold mb-2">Account Settings</h2>
          <p className="text-gray-700">Change password, preferences, notifications...</p>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
