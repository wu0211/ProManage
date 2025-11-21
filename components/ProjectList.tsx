import React, { useState } from 'react';
import { Project, ProjectStatus } from '../types';
import { MoreVertical, Edit, Trash2, ArrowUpRight, Search } from 'lucide-react';

interface ProjectListProps {
  projects: Project[];
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
  onSelect: (project: Project) => void;
}

export const ProjectList: React.FC<ProjectListProps> = ({ projects, onEdit, onDelete, onSelect }) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.client.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.COMPLETED: return 'bg-green-100 text-green-700';
      case ProjectStatus.IN_PROGRESS: return 'bg-blue-100 text-blue-700';
      case ProjectStatus.AT_RISK: return 'bg-red-100 text-red-700';
      case ProjectStatus.PLANNING: return 'bg-gray-100 text-gray-700';
      case ProjectStatus.ON_HOLD: return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Filters */}
      <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">所有项目</h2>
        
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-initial">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="搜索项目..." 
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <select 
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">所有状态</option>
            {Object.values(ProjectStatus).map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-5 text-gray-500 text-xs uppercase tracking-wider">
              <th className="px-6 py-4 font-medium">项目名称</th>
              <th className="px-6 py-4 font-medium">客户</th>
              <th className="px-6 py-4 font-medium">预算</th>
              <th className="px-6 py-4 font-medium">进度 (开发 / 采购)</th>
              <th className="px-6 py-4 font-medium">状态</th>
              <th className="px-6 py-4 font-medium text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredProjects.map(project => (
              <tr 
                key={project.id} 
                className="hover:bg-gray-50 transition-colors cursor-pointer"
                onClick={() => onSelect(project)}
              >
                <td className="px-6 py-4">
                  <div className="font-semibold text-gray-800">{project.name}</div>
                  <div className="text-xs text-gray-400">{project.deadline}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{project.client}</td>
                <td className="px-6 py-4 text-sm text-gray-800 font-medium">
                  ${project.budget.toLocaleString()}
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1 w-32">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-indigo-600">开发</span>
                      <span className="font-bold">{project.devProgress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500" style={{ width: `${project.devProgress}%` }}></div>
                    </div>
                    <div className="flex items-center justify-between text-xs mt-1">
                      <span className="text-emerald-600">采购</span>
                      <span className="font-bold">{project.procurementProgress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500" style={{ width: `${project.procurementProgress}%` }}></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                     <button 
                      onClick={() => onSelect(project)}
                      className="p-2 hover:bg-indigo-50 text-gray-400 hover:text-indigo-600 rounded-lg transition-colors"
                      title="查看详情"
                    >
                      <ArrowUpRight size={18} />
                    </button>
                    <button 
                      onClick={() => onEdit(project)}
                      className="p-2 hover:bg-blue-50 text-gray-400 hover:text-blue-600 rounded-lg transition-colors"
                      title="编辑"
                    >
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => onDelete(project.id)}
                      className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-600 rounded-lg transition-colors"
                      title="删除"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredProjects.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-10 text-center text-gray-500">
                  没有找到符合条件的项目。
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};