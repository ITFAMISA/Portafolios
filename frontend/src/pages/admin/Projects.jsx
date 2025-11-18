import AdminLayout from '@components/admin/AdminLayout';
import { FaPlus } from 'react-icons/fa';
import Button from '@components/common/Button';

const Projects = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-display font-bold">Manage Projects</h1>
          <Button variant="primary" icon={<FaPlus />}>
            Add Project
          </Button>
        </div>

        <div className="glass p-8 rounded-xl text-center">
          <p className="text-gray-400">
            Projects management interface - implement CRUD functionality here
          </p>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Projects;
