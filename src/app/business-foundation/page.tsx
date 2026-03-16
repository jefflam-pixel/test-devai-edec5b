"use client";

import React from "react";
import { useState } from "react";

const mockData = [
  { id: "BUS-001", title: "Define business problems and challenges", description: "Document specific problems custody of AI initiative solves", category: "Business", priority: "P1", status: "Approved", confidence: 75, owner: "Product Strategy" },
  { id: "BUS-002", title: "Identify real business needs", description: "Articulate business needs driving custody of AI initiative", category: "Business", priority: "P1", status: "Approved", confidence: 73, owner: "Business Analysis" },
  { id: "BUS-003", title: "Establish business goals and success criteria", description: "Clear goals and success metrics for testing DevAI functionality", category: "Business", priority: "P2", status: "Approved", confidence: 70, owner: "Program Management" },
  { id: "BUS-004", title: "Define AI integration scope and objectives", description: "Scope and objectives of AI integration within custody framework", category: "Business", priority: "P2", status: "Approved", confidence: 65, owner: "Technical Architecture" },
  { id: "BUS-005", title: "Risk assessment and mitigation", description: "Identify potential risks in AI custody implementation", category: "Business", priority: "P2", status: "In Progress", confidence: 68, owner: "Risk Management" },
  { id: "BUS-006", title: "Stakeholder alignment", description: "Ensure all stakeholders understand business objectives", category: "Business", priority: "P3", status: "Pending", confidence: 62, owner: "Change Management" }
];

export default function BusinessFoundationPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [data] = useState(mockData);
  
  const filtered = data.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) || item.id.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || item.priority === filter || item.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Business Foundation</h1>
          <p className="text-gray-500 mt-1">Core business requirements defining problems, needs, and objectives driving the AI custody initiative</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">+ Add Requirement</button>
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">📊 Export BRD</button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <p className="text-sm text-gray-500 mb-2">Total Requirements</p>
          <p className="text-3xl font-bold text-blue-600">📋 {data.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <p className="text-sm text-gray-500 mb-2">Approved</p>
          <p className="text-3xl font-bold text-green-600">✅ {data.filter(d => d.status === 'Approved').length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <p className="text-sm text-gray-500 mb-2">Avg Confidence</p>
          <p className="text-3xl font-bold text-purple-600">📈 {Math.round(data.reduce((sum, d) => sum + d.confidence, 0) / data.length)}%</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <p className="text-sm text-gray-500 mb-2">P1 Priority</p>
          <p className="text-3xl font-bold text-orange-600">⚡ {data.filter(d => d.priority === 'P1').length}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-4 flex-1">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search requirements..."
              className="border border-gray-300 rounded-lg px-4 py-2 w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Status</option>
              <option value="Approved">Approved</option>
              <option value="In Progress">In Progress</option>
              <option value="Pending">Pending</option>
              <option value="P1">P1 Priority</option>
              <option value="P2">P2 Priority</option>
              <option value="P3">P3 Priority</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button className="text-gray-500 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-100">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left p-4 font-semibold text-gray-900">ID</th>
                <th className="text-left p-4 font-semibold text-gray-900">Requirement</th>
                <th className="text-left p-4 font-semibold text-gray-900">Priority</th>
                <th className="text-left p-4 font-semibold text-gray-900">Status</th>
                <th className="text-left p-4 font-semibold text-gray-900">Confidence</th>
                <th className="text-left p-4 font-semibold text-gray-900">Owner</th>
                <th className="text-left p-4 font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <span className="font-mono text-sm font-medium text-blue-600">{item.id}</span>
                  </td>
                  <td className="p-4">
                    <div>
                      <p className="font-medium text-gray-900 mb-1">{item.title}</p>
                      <p className="text-sm text-gray-500">{item.description}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.priority === 'P1' ? 'bg-red-100 text-red-800' :
                      item.priority === 'P2' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {item.priority}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.status === 'Approved' ? 'bg-green-100 text-green-800' :
                      item.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center">
                      <div className={`w-2 h-2 rounded-full mr-2 ${
                        item.confidence >= 70 ? 'bg-green-500' :
                        item.confidence >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}></div>
                      <span className="text-sm font-medium">{item.confidence}%</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-gray-600">{item.owner}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium hover:underline">View</button>
                      <button className="text-gray-600 hover:text-gray-800 text-sm font-medium hover:underline">Edit</button>
                      <button className="text-red-600 hover:text-red-800 text-sm font-medium hover:underline">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}