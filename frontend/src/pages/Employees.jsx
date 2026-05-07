import { useState, useEffect } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Employees() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [salary, setSalary] = useState("");
  const [employees, setEmployees] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const token = localStorage.getItem("token");

  // Fetch Employees
  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/employees", {
        headers: { Authorization: token },
      });

      setEmployees(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Add or Update Employee
  const addEmployee = async () => {
    const trimmedName = name.trim();
    const trimmedRole = role.trim();
    const trimmedSalary = salary.trim();

    if (!trimmedName || !trimmedRole || !trimmedSalary) {
      alert("All fields are required");
      return;
    }

    if (isNaN(trimmedSalary)) {
      alert("Salary must be a number");
      return;
    }

    try {
      if (editId) {
        await axios.put(
          `http://localhost:5000/employees/${editId}`,
          {
            name: trimmedName,
            role: trimmedRole,
            salary: trimmedSalary,
          },
          {
            headers: { Authorization: token },
          }
        );

        setEditId(null);
      } else {
        await axios.post(
          "http://localhost:5000/employees",
          {
            name: trimmedName,
            role: trimmedRole,
            salary: trimmedSalary,
          },
          {
            headers: { Authorization: token },
          }
        );
      }

      setName("");
      setRole("");
      setSalary("");

      fetchEmployees();
    } catch (err) {
      console.log(err);
    }
  };

  // Delete Employee
  const deleteEmployee = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/employees/${id}`, {
        headers: { Authorization: token },
      });

      fetchEmployees();
    } catch (err) {
      console.log(err);
    }
  };

  // Edit Employee
  const editEmployee = (emp) => {
    setName(emp.name);
    setRole(emp.role);
    setSalary(emp.salary);
    setEditId(emp._id);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  // Dashboard Data
  const totalEmployees = employees.length;

  const totalSalary = employees.reduce(
    (sum, emp) => sum + Number(emp.salary),
    0
  );

  const highestSalary =
    employees.length > 0
      ? Math.max(...employees.map((emp) => Number(emp.salary)))
      : 0;

  // Chart Data
  const chartData = employees.map((emp) => ({
    name: emp.name,
    salary: Number(emp.salary),
  }));

  // Search Filter
  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">
            ERP Employee Management
          </h1>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg shadow"
          >
            Logout
          </button>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

          <div className="bg-blue-500 text-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg">Total Employees</h3>

            <p className="text-4xl font-bold mt-3">
              {totalEmployees}
            </p>
          </div>

          <div className="bg-green-500 text-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg">Total Salary</h3>

            <p className="text-4xl font-bold mt-3">
              ₹ {totalSalary}
            </p>
          </div>

          <div className="bg-purple-500 text-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg">Highest Salary</h3>

            <p className="text-4xl font-bold mt-3">
              ₹ {highestSalary}
            </p>
          </div>

        </div>

        {/* Salary Chart */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-6">
            Employee Salary Chart
          </h2>

          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />

                <Bar dataKey="salary" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search Employee..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-gray-300 rounded-xl p-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-5">
            {editId ? "Update Employee" : "Add Employee"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <input
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Employee Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Employee Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />

            <input
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Salary"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
            />

          </div>

          <button
            onClick={addEmployee}
            className="mt-5 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg shadow"
          >
            {editId ? "Update Employee" : "Add Employee"}
          </button>
        </div>

        {/* Employee List */}
        <div className="space-y-5">
          {filteredEmployees.length > 0 ? (
            filteredEmployees.map((emp) => (
              <div
                key={emp._id}
                className="bg-white rounded-2xl shadow-md p-5 flex flex-col md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <h3 className="text-xl font-bold text-gray-800">
                    {emp.name}
                  </h3>

                  <p className="text-gray-600 mt-1">
                    Role: {emp.role}
                  </p>

                  <p className="text-green-600 font-semibold mt-1">
                    ₹ {emp.salary}
                  </p>
                </div>

                <div className="flex gap-3 mt-4 md:mt-0">

                  <button
                    onClick={() => editEmployee(emp)}
                    className="bg-yellow-400 hover:bg-yellow-500 px-4 py-2 rounded-lg shadow"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteEmployee(emp._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow"
                  >
                    Delete
                  </button>

                </div>
              </div>
            ))
          ) : (
            <div className="bg-white p-6 rounded-xl shadow text-center text-gray-500">
              No Employees Found
            </div>
          )}
        </div>

      </div>
    </div>
  );
}