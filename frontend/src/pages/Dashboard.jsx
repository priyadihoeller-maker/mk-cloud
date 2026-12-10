import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import ServerForm from "../components/ServerForm";
import ServerTable from "../components/ServerTable";
import api from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div>
      <h2 className="mb-4">Dashboard Management Server</h2>

      {/* Dashboard Cards */}
      <div className="row">
        <DashboardCard
          title="Total Tasks"
          value={tasks.length}
          color="primary"
        />

        <DashboardCard
          title="Completed"
          value={tasks.filter((task) => task.completed).length}
          color="success"
        />

        <DashboardCard
          title="Pending"
          value={tasks.filter((task) => !task.completed).length}
          color="danger"
        />

        <DashboardCard
          title="Total Server"
          value="12"
          color="warning"
        />
      </div>

      {/* Form */}
      <ServerForm
        editingTask={editingTask}
        setEditingTask={setEditingTask}
        loadTasks={loadTasks}
      />

      {/* Table */}
      <ServerTable
        tasks={tasks}
        loading={loading}
        onEdit={setEditingTask}
        loadTasks={loadTasks}
      />
    </div>
  );
}

export default Dashboard;
