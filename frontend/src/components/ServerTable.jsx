import api from "../services/api";

function ServerTable({ tasks, loading, onEdit, loadTasks }) {
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Apakah kamu yakin ingin menghapus task ini?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/tasks/${id}`);
      await loadTasks();
      alert("Task berhasil dihapus");
    } catch (error) {
      console.error("Gagal menghapus task:", error);
      alert("Gagal menghapus task");
    }
  };

  return (
    <div className="card shadow mt-4">
      <div className="card-header">
        <h5>Task List</h5>
      </div>

      <div className="card-body">
        {loading ? (
          <p>Loading...</p>
        ) : tasks.length === 0 ? (
          <p>Belum ada data task.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td>{task.id}</td>
                    <td>{task.title}</td>
                    <td>{task.description || "-"}</td>
                    <td>
                      {task.completed ? "Completed" : "Pending"}
                    </td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => onEdit(task)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(task.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ServerTable;
