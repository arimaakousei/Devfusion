function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-2xl shadow">
          <h2 className="text-zinc-500">Total Projects</h2>
          <p className="text-3xl font-bold mt-3">12</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <h2 className="text-zinc-500">Tasks Completed</h2>
          <p className="text-3xl font-bold mt-3">86</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <h2 className="text-zinc-500">Team Members</h2>
          <p className="text-3xl font-bold mt-3">24</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;