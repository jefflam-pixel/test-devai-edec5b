"use client";

import React from "react";
import { useState } from "react";

const mockProcesses = [
  { id: "PROC-001", name: "DevAI Testing Integration Process", category: "Testing", status: "Active", owner: "Sarah Chen", lastUpdated: "2024-01-15", compliance: 92, priority: "High" },
  { id: "PROC-002", name: "Business Requirements Documentation", category: "Documentation", status: "Under Review", owner: "Mike Rodriguez", lastUpdated: "2024-01-14", compliance: 87, priority: "Medium" },
  { id: "PROC-003", name: "AI Data Custody Management", category: "Custody", status: "Draft", owner: "Lisa Wang", lastUpdated: "2024-01-12", compliance: 78, priority: "High" },
  { id: "PROC-004", name: "System Integration Validation", category: "Testing", status: "Active", owner: "David Kim", lastUpdated: "2024-01-10", compliance: 94, priority: "Medium" },
  { id: "PROC-005", name: "Requirements Gathering Framework", category: "Documentation", status: "Active", owner: "Emily Johnson", lastUpdated: "2024-01-08", compliance: 89, priority: "Low" },
  { id: "PROC-006", name: "AI Governance Protocols", category: "Custody", status: "Pending Approval", owner: "Alex Thompson", lastUpdated: "2024-01-06", compliance: 85, priority: "High" },
  { id: "PROC-007", name: "Quality Assurance Standards", category: "Testing", status: "Active", owner: "Jennifer Lee", lastUpdated: "2024-01-05", compliance: 91, priority: "Medium" }
];

export default function ProcessManagementPage() {
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [data] = useState(mockProcesses);

  const filtered = data.filter(process => {
    const matchesSearch = process.name.toLowerCase().includes(search.toLowerCase()) || process.id.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filterCategory === "All" || process.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status) => {
    switch(status) {
      case "Active": return "bg-green-100 text-green-800";
      case "Under Review": return "bg-yellow-100 text-yellow-800";
      case "Draft": return "bg-gray-100 text-gray-800";
      case "Pending Approval": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case "High": return "bg-red-100 text-red-800";
      case "Medium": return "bg-yellow-100 text-yellow-800";
      case "Low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Process Management</h1>
          <p className="text-gray-500 mt-1">Operational processes for testing, documentation, and custody management of AI systems</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            📤 Export
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
            ➕ Add New Process
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Processes</p>
              <p className="text-3xl font-bold text-gray-900">47</p>
            </div>
            <div className="text-4xl">📋</div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Active Processes</p>
              <p className="text-3xl font-bold text-green-600">32</p>
            </div>
            <div className="text-4xl">✅</div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Avg Compliance</p>
              <p className="text-3xl font-bold text-blue-600">89%</p>
            </div>
            <div className="text-4xl">📊</div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Pending Review</p>
              <p className="text-3xl font-bold text-orange-600">8</p>
            </div>
            <div className="text-4xl">⏳</div>
          </div>
        </div>
      </div>

      {/* Controls and Data Table */}
      <div className="bg-white rounded-xl shadow-lg">
        {/* Search and Filter Controls */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search processes by name or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Categories</option>
              <option value="Testing">Testing</option>
              <option value="Documentation">Documentation</option>
              <option value="Custody">Custody</option>
            </select>
            <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center gap-2">
              🔄 Sort
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left p-4 font-semibold text-gray-900">Process ID</th>
                <th className="text-left p-4 font-semibold text-gray-900">Process Name</th>
                <th className="text-left p-4 font-semibold text-gray-900">Category</th>
                <th className="text-left p-4 font-semibold text-gray-900">Status</th>
                <th className="text-left p-4 font-semibold text-gray-900">Priority</th>
                <th className="text-left p-4 font-semibold text-gray-900">Owner</th>
                <th className="text-left p-4 font-semibold text-gray-900">Compliance</th>
                <th className="text-left p-4 font-semibold text-gray-900">Last Updated</th>
                <th className="text-left p-4 font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((process) => (
                <tr key={process.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-4">
                    <span className="font-mono text-sm text-blue-600">{process.id}</span>
                  </td>
                  <td className="p-4">
                    <div className="font-medium text-gray-900">{process.name}</div>
                  </td>
                  <td className="p-4">
                    <span className="text-gray-600">{process.category}</span>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(process.status)}`}>
                      {process.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(process.priority)}`}>
                      {process.priority}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="text-gray-900">{process.owner}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-medium text-gray-900">{process.compliance}%</div>
                      <div className="w-16 h-2 bg-gray-200 rounded-full">
                        <div 
                          className="h-2 bg-blue-600 rounded-full" 
                          style={{width: `${process.compliance}%`}}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-gray-500">{process.lastUpdated}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium px-2 py-1 rounded hover:bg-blue-50">
                        View
                      </button>
                      <button className="text-gray-600 hover:text-gray-800 text-sm font-medium px-2 py-1 rounded hover:bg-gray-50">
                        Edit
                      </button>
                      <button className="text-red-600 hover:text-red-800 text-sm font-medium px-2 py-1 rounded hover:bg-red-50">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="p-4 border-t border-gray-200 bg-gray-50 rounded-b-xl">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">
              Showing {filtered.length} of {data.length} processes
            </span>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700">Previous</button>
              <button className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700">Next</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}