import AdminLayout from '@components/admin/AdminLayout';

const Education = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-display font-bold">Manage Education</h1>
        <div className="glass p-8 rounded-xl text-center">
          <p className="text-gray-400">Education management interface</p>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Education;
