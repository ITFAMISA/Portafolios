import AdminLayout from '@components/admin/AdminLayout';

const Experiences = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-display font-bold">Manage Experiences</h1>
        <div className="glass p-8 rounded-xl text-center">
          <p className="text-gray-400">Experiences management interface</p>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Experiences;
