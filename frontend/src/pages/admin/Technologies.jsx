import AdminLayout from '@components/admin/AdminLayout';
import { FaPlus } from 'react-icons/fa';
import Button from '@components/common/Button';

const Technologies = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-display font-bold">Manage Technologies</h1>
          <Button variant="primary" icon={<FaPlus />}>
            Add Technology
          </Button>
        </div>

        <div className="glass p-8 rounded-xl text-center">
          <p className="text-gray-400">
            Technologies management interface - implement CRUD functionality here
          </p>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Technologies;
