"use client";

import React from "react";
import { useState } from "react";

const mockData = [
  { id: "SYS-001", component: "DevAI Core Engine", type: "AI Processing", status: "Active", version: "v2.1.3", lastUpdated: "2024-03-15", integration: "API Gateway" },
  { id: "SYS-002", component: "Custody Management System", type: "Data Management", status: "Active", version: "v1.8.2", lastUpdated: "2024-03-14", integration: "Database Cluster" },
  { id: "SYS-003", component: "AI Model Registry", type: "Model Management", status: "Pending", version: "v1.5.1", lastUpdated: "2024-03-13", integration: "Container Registry" },
  { id: "SYS-004", component: "Legacy Integration Layer", type: "Integration", status: "Active", version: "v3.2.0", lastUpdated: "2024-03-12", integration: "Message Queue" },
  { id: "SYS-005", component: "Monitoring & Analytics", type: "Observability", status: "Critical", version: "v2.0.5", lastUpdated: "2024-03-11", integration: "Metrics Pipeline" },
  { id: "SYS-006", component: "Security Gateway", type: "Security", status: "Active", version: "v1.9.7", lastUpdated: "2024-03-10", integration: "Identity Provider" },
  { id: "SYS-007", component: "Document Processing", type: "AI Processing", status: "Pending", version: "v1.3.4", lastUpdated: "2024-03-09", integration: "File Storage" },
  { id: "SYS-008", component: "Workflow Engine", type: "Process Management", status: "Active", version: "v2.4.1", lastUpdated: "2024-03-08", integration: "Event Bus" }
];

export default function SystemArchitecturePage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [data] = useState(mockData);
  
  const filtered = data.filter(item => {
    const matchesSearch = item.component.toLowerCase().includes(search.toLowerCase()) || 
                         item.type.toLowerCase().includes(search.toLowerCase()) ||
                         item.id.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || item.status.toLowerCase() === filter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const totalComponents = data.length;
  const activeComponents = data.filter(item => item.status === "Active").length;
  const pendingComponents = data.filter(item => item.status === "Pending").length;
  const criticalComponents = data.filter(item => item.status === "Critical").length;

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">System Architecture</h1>
          <p className="text-gray-500 mt-1">DevAI components and existing system integration catalog</p>
        </div>
        <div className="space-x-3">
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium">+ Add Component</button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium">📊 Export</button>
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <p className="text-sm text-gray-500 mb-1">Total Components</p>
          <p className="text-3xl font-bold text-gray-900">📦 {totalComponents}</p>
          <p className="text-xs text-gray-400 mt-1">System components</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <p className="text-sm text-gray-500 mb-1">Active Systems</p>
          <p className="text-3xl font-bold text-green-600">✅ {activeComponents}</p>
          <p className="text-xs text-gray-400 mt-1">Operational status</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <p className="text-sm text-gray-500 mb-1">Pending Updates</p>
          <p className="text-3xl font-bold text-yellow-600">⚠️ {pendingComponents}</p>
          <p className="text-xs text-gray-400 mt-1">Require attention</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <p className="text-sm text-gray-500 mb-1">Critical Issues</p>
          <p className="text-3xl font-bold text-red-600">🔔 {criticalComponents}</p>
          <p className="text-xs text-gray-400 mt-1">Need immediate action</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input 
              type="text"
              value={search} 
              onChange={e => setSearch(e.target.value)} 
              placeholder="Search components, types, or system IDs..." 
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-3">
            <select 
              value={filter} 
              onChange={e => setFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="critical">Critical</option>
            </select>
            <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 font-medium">🔄 Sort</button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left p-4 font-semibold text-gray-900">System ID</th>
                <th className="text-left p-4 font-semibold text-gray-900">Component</th>
                <th className="text-left p-4 font-semibold text-gray-900">Type</th>
                <th className="text-left p-4 font-semibold text-gray-900">Status</th>
                <th className="text-left p-4 font-semibold text-gray-900">Version</th>
                <th className="text-left p-4 font-semibold text-gray-900">Integration</th>
                <th className="text-left p-4 font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(item => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-mono text-sm text-blue-600">{item.id}</td>
                  <td className="p-4">
                    <div className="font-medium text-gray-900">{item.component}</div>
                    <div className="text-xs text-gray-500">Updated {item.lastUpdated}</div>
                  </td>
                  <td className="p-4 text-gray-700">{item.type}</td>
                  <td className="p-4">
                    <span className={"px-3 py-1 rounded-full text-xs font-medium " + 
                      (item.status === "Active" ? "bg-green-100 text-green-800" : 
                       item.status === "Pending" ? "bg-yellow-100 text-yellow-800" : 
                       "bg-red-100 text-red-800")}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 font-mono text-sm text-gray-600">{item.version}</td>
                  <td className="p-4 text-gray-700">{item.integration}</td>
                  <td className="p-4">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium px-2 py-1 rounded hover:bg-blue-50 transition-colors">View</button>
                      <button className="text-gray-600 hover:text-gray-800 text-sm font-medium px-2 py-1 rounded hover:bg-gray-50 transition-colors">Edit</button>
                      <button className="text-red-600 hover:text-red-800 text-sm font-medium px-2 py-1 rounded hover:bg-red-50 transition-colors">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filtered.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No system components found matching your criteria.</p>
          </div>
        )}
      </div>
    </main>
  );
}