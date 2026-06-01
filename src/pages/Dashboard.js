import Sidebar from "../components/Sidebar";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function Dashboard() {
  const data = [
    { month: "Jan", revenue: 4000 },
    { month: "Feb", revenue: 3000 },
    { month: "Mar", revenue: 5000 },
    { month: "Apr", revenue: 4500 },
    { month: "May", revenue: 6000 },
  ];

  return (
    <div className="flex">
      <Sidebar />

      <div className="p-6 w-full">
        <h1 className="text-4xl font-bold text-blue-600">
          Dashboard
        </h1>

        {/* Cards */}

        <div className="flex gap-6 mt-6">
          <div className="bg-blue-500 text-white p-6 rounded-lg shadow-lg w-56">
            <h3 className="text-lg font-semibold">
              Total Users
            </h3>

            <p className="text-3xl font-bold mt-2">
              100
            </p>
          </div>

          <div className="bg-green-500 text-white p-6 rounded-lg shadow-lg w-56">
            <h3 className="text-lg font-semibold">
              Revenue
            </h3>

            <p className="text-3xl font-bold mt-2">
              ₹50,000
            </p>
          </div>

          <div className="bg-yellow-500 text-white p-6 rounded-lg shadow-lg w-56">
            <h3 className="text-lg font-semibold">
              Orders
            </h3>

            <p className="text-3xl font-bold mt-2">
              250
            </p>
          </div>
        </div>

        {/* Chart */}

        <div className="mt-12 bg-white p-5 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4">
            Revenue Analytics
          </h2>

          <LineChart
            width={700}
            height={300}
            data={data}
          >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#3b82f6"
            />
          </LineChart>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;