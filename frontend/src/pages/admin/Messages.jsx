import AdminLayout from '@components/admin/AdminLayout';

const Messages = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-display font-bold">Contact Messages</h1>
        <div className="glass p-8 rounded-xl text-center">
          <p className="text-gray-400">Messages management interface</p>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Messages;
