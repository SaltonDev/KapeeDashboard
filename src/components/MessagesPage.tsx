

const MessagesPage = () => {
  return (
    <div className="text-black">
      <h1 className="text-3xl font-bold mb-4">Messages</h1>
      <p className="text-gray-600 mb-6">View and manage customer inquiries or notifications.</p>

      <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold mb-2">Inbox</h2>
          <p className="text-gray-700">List of messages will appear here.</p>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
