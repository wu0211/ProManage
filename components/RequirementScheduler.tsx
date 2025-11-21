import React, { useState } from 'react';
import { Project, Requirement, RequirementStatus, Priority } from '../types';
import { Calendar, List as ListIcon, Plus, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

interface RequirementSchedulerProps {
  project: Project;
  onAddRequirement: (req: Requirement) => void;
}

export const RequirementScheduler: React.FC<RequirementSchedulerProps> = ({ project, onAddRequirement }) => {
  const [viewMode, setViewMode] = useState<'list' | 'gantt'>('gantt');
  const [isAdding, setIsAdding] = useState(false);
  
  // Form State
  const [newReq, setNewReq] = useState<Partial<Requirement>>({
    title: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: RequirementStatus.PENDING,
    priority: Priority.MEDIUM,
    owner: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReq.title && newReq.startDate && newReq.endDate) {
      onAddRequirement({
        id: crypto.randomUUID(),
        ...newReq as Requirement
      });
      setIsAdding(false);
      setNewReq({
        title: '',
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: RequirementStatus.PENDING,
        priority: Priority.MEDIUM,
        owner: ''
      });
    }
  };

  const getStatusColor = (status: RequirementStatus) => {
    switch (status) {
      case RequirementStatus.COMPLETED: return 'bg-green-100 text-green-700 border-green-200';
      case RequirementStatus.IN_PROGRESS: return 'bg-blue-100 text-blue-700 border-blue-200';
      case RequirementStatus.DELAYED: return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case Priority.HIGH: return 'text-red-600 bg-red-50';
      case Priority.MEDIUM: return 'text-yellow-600 bg-yellow-50';
      case Priority.LOW: return 'text-gray-600 bg-gray-50';
    }
  };

  // Gantt Calculation Helpers
  const projectStart = new Date(project.startDate).getTime();
  const projectEnd = new Date(project.deadline).getTime();
  const totalDuration = projectEnd - projectStart;

  const getLeftOffset = (dateStr: string) => {
    const start = new Date(dateStr).getTime();
    const offset = start - projectStart;
    const percent = (offset / totalDuration) * 100;
    return Math.max(0, Math.min(100, percent));
  };

  const getWidth = (startStr: string, endStr: string) => {
    const start = new Date(startStr).getTime();
    const end = new Date(endStr).getTime();
    const duration = end - start;
    const percent = (duration / totalDuration) * 100;
    return Math.max(1, Math.min(100, percent)); // Min width 1%
  };

  const isOverdue = (req: Requirement) => {
    return req.status !== RequirementStatus.COMPLETED && new Date(req.endDate) < new Date();
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <Calendar className="text-indigo-600" size={20} />
          <h3 className="text-lg font-bold text-gray-800">项目排期与需求规划</h3>
          <span className="bg-indigo-50 text-indigo-600 text-xs px-2 py-1 rounded-full font-medium">
            {project.requirements?.length || 0} 个任务
          </span>
        </div>
        
        <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
          <button 
            onClick={() => setViewMode('gantt')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${viewMode === 'gantt' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <Calendar size={14} /> 时间轴
          </button>
          <button 
            onClick={() => setViewMode('list')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${viewMode === 'list' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <ListIcon size={14} /> 列表
          </button>
        </div>

        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          <Plus size={16} /> 新增排期
        </button>
      </div>

      {/* Add Requirement Form */}
      {isAdding && (
        <div className="p-6 bg-indigo-50 border-b border-indigo-100 animate-fade-in">
          <h4 className="text-sm font-bold text-indigo-800 mb-3">新增需求任务</h4>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 items-end">
            <div className="lg:col-span-2">
              <label className="text-xs text-gray-600 block mb-1">任务标题</label>
              <input 
                type="text" required placeholder="输入任务名称..." 
                className="w-full px-3 py-2 border border-indigo-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={newReq.title} onChange={e => setNewReq({...newReq, title: e.target.value})}
              />
            </div>
            <div>
              <label className="text-xs text-gray-600 block mb-1">开始日期</label>
              <input 
                type="date" required
                className="w-full px-3 py-2 border border-indigo-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={newReq.startDate} onChange={e => setNewReq({...newReq, startDate: e.target.value})}
              />
            </div>
            <div>
              <label className="text-xs text-gray-600 block mb-1">结束日期</label>
              <input 
                type="date" required
                className="w-full px-3 py-2 border border-indigo-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={newReq.endDate} onChange={e => setNewReq({...newReq, endDate: e.target.value})}
              />
            </div>
             <div>
              <label className="text-xs text-gray-600 block mb-1">优先级</label>
              <select 
                className="w-full px-3 py-2 border border-indigo-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={newReq.priority} onChange={e => setNewReq({...newReq, priority: e.target.value as Priority})}
              >
                {Object.values(Priority).map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setIsAdding(false)} className="px-3 py-2 text-gray-500 hover:bg-gray-200 rounded-lg text-sm">取消</button>
              <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700">保存</button>
            </div>
          </form>
        </div>
      )}

      {/* Content Views */}
      <div className="p-6">
        {(!project.requirements || project.requirements.length === 0) ? (
          <div className="text-center py-8 text-gray-400">
            <Clock size={32} className="mx-auto mb-2 opacity-50" />
            <p>暂无排期数据，请点击上方按钮添加。</p>
          </div>
        ) : (
          <>
            {viewMode === 'list' ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-xs text-gray-500 border-b border-gray-100">
                      <th className="pb-3 font-medium">任务标题</th>
                      <th className="pb-3 font-medium">负责人</th>
                      <th className="pb-3 font-medium">起止时间</th>
                      <th className="pb-3 font-medium">优先级</th>
                      <th className="pb-3 font-medium">状态</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {project.requirements.map(req => (
                      <tr key={req.id} className="hover:bg-gray-50">
                        <td className="py-3 text-sm font-medium text-gray-800">{req.title}</td>
                        <td className="py-3 text-sm text-gray-500">{req.owner || '-'}</td>
                        <td className="py-3 text-xs text-gray-500">
                          {req.startDate} <span className="mx-1">→</span> {req.endDate}
                        </td>
                        <td className="py-3">
                           <span className={`text-xs px-2 py-0.5 rounded border ${getPriorityColor(req.priority)}`}>
                            {req.priority}
                          </span>
                        </td>
                        <td className="py-3">
                          <span className={`text-xs px-2 py-1 rounded-full border flex items-center w-fit gap-1 ${getStatusColor(req.status)}`}>
                            {req.status === RequirementStatus.COMPLETED && <CheckCircle2 size={12} />}
                            {req.status === RequirementStatus.DELAYED && <AlertCircle size={12} />}
                            {req.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="relative">
                {/* Gantt Header (Months) - Simplified representation */}
                <div className="flex justify-between text-xs text-gray-400 mb-4 border-b border-gray-100 pb-2">
                  <span>{project.startDate} (启动)</span>
                  <span>{project.deadline} (截止)</span>
                </div>

                {/* Gantt Bars */}
                <div className="space-y-4 relative min-h-[200px]">
                  {/* Grid Lines */}
                  <div className="absolute inset-0 flex justify-between pointer-events-none opacity-10">
                    <div className="w-px bg-black h-full"></div>
                    <div className="w-px bg-black h-full"></div>
                    <div className="w-px bg-black h-full"></div>
                    <div className="w-px bg-black h-full"></div>
                  </div>

                  {project.requirements.map(req => {
                    const left = getLeftOffset(req.startDate);
                    const width = getWidth(req.startDate, req.endDate);
                    const overdue = isOverdue(req);
                    
                    return (
                      <div key={req.id} className="relative h-10 flex items-center group">
                        <div className="w-1/4 pr-4 text-sm text-gray-700 truncate hidden md:block" title={req.title}>
                          {req.title}
                        </div>
                        <div className="flex-1 relative h-8 bg-gray-50 rounded-lg w-full">
                          <div 
                            className={`absolute h-6 top-1 rounded-md shadow-sm transition-all duration-500 cursor-pointer flex items-center px-2 overflow-hidden whitespace-nowrap
                              ${req.status === RequirementStatus.COMPLETED ? 'bg-green-500 hover:bg-green-600' : 
                                req.status === RequirementStatus.DELAYED ? 'bg-red-500 hover:bg-red-600' : 
                                'bg-indigo-500 hover:bg-indigo-600'} 
                              text-white text-xs border border-white/20`}
                            style={{ 
                              left: `${left}%`, 
                              width: `${width}%`,
                              opacity: 0.9
                            }}
                          >
                             <span className="font-medium">{req.title}</span>
                          </div>
                          
                          {/* Hover Tooltip */}
                          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 hidden group-hover:block z-10 bg-gray-800 text-white text-xs p-2 rounded shadow-lg whitespace-nowrap">
                            {req.startDate} 至 {req.endDate} ({req.status})
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
                
                <div className="mt-6 text-xs text-gray-400 flex gap-4 justify-center">
                  <div className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded"></div> 已完成</div>
                  <div className="flex items-center gap-1"><div className="w-3 h-3 bg-indigo-500 rounded"></div> 进行中/待处理</div>
                  <div className="flex items-center gap-1"><div className="w-3 h-3 bg-red-500 rounded"></div> 已延期</div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};