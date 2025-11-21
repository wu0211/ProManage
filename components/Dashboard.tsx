import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell, Sector
} from 'recharts';
import { Project, ProjectStatus } from '../types';
import { CHART_COLORS } from '../constants';
import { DollarSign, Briefcase, Activity, AlertTriangle, Clock, ArrowRight } from 'lucide-react';

interface DashboardProps {
  projects: Project[];
}

// Custom Tooltip Component
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 backdrop-blur-sm p-4 border border-indigo-50 rounded-xl shadow-xl">
        <p className="font-bold text-gray-800 mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm mb-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-gray-500">{entry.name}:</span>
            <span className="font-semibold text-gray-700">{entry.value}%</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export const Dashboard: React.FC<DashboardProps> = ({ projects }) => {
  const stats = {
    totalBudget: projects.reduce((acc, p) => acc + p.budget, 0),
    avgDev: Math.round(projects.reduce((acc, p) => acc + p.devProgress, 0) / projects.length) || 0,
    avgProc: Math.round(projects.reduce((acc, p) => acc + p.procurementProgress, 0) / projects.length) || 0,
    atRisk: projects.filter(p => p.status === ProjectStatus.AT_RISK).length,
  };

  // Data for Charts
  const statusData = Object.values(ProjectStatus).map(status => ({
    name: status,
    value: projects.filter(p => p.status === status).length
  })).filter(item => item.value > 0);

  const progressComparisonData = projects.map(p => ({
    name: p.name.length > 8 ? p.name.substring(0, 6) + '...' : p.name,
    开发进度: p.devProgress,
    采购进度: p.procurementProgress,
    fullName: p.name
  }));

  // Filter In-Progress Projects for the new section
  const inProgressProjects = projects.filter(p => p.status === ProjectStatus.IN_PROGRESS);

  // Enhanced Colors for Pie Chart
  const PIE_COLORS = [
    '#6366f1', // Indigo
    '#0ea5e9', // Sky
    '#22c55e', // Green
    '#f59e0b', // Amber
    '#ef4444', // Red
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4 transition-transform hover:-translate-y-1 duration-300">
          <div className="p-4 bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-600 rounded-2xl shadow-inner">
            <DollarSign size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">总预算</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">${stats.totalBudget.toLocaleString()}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4 transition-transform hover:-translate-y-1 duration-300">
          <div className="p-4 bg-gradient-to-br from-sky-50 to-sky-100 text-sky-600 rounded-2xl shadow-inner">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">平均开发进度</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">{stats.avgDev}%</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4 transition-transform hover:-translate-y-1 duration-300">
          <div className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-600 rounded-2xl shadow-inner">
            <Briefcase size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">平均采购进度</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">{stats.avgProc}%</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4 transition-transform hover:-translate-y-1 duration-300">
          <div className="p-4 bg-gradient-to-br from-red-50 to-red-100 text-red-600 rounded-2xl shadow-inner">
            <AlertTriangle size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">风险项目</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">{stats.atRisk}</h3>
          </div>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress Comparison */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-800">开发与采购进度对比</h3>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progressComparisonData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }} barGap={8}>
                <defs>
                  <linearGradient id="colorDev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0.3}/>
                  </linearGradient>
                  <linearGradient id="colorProc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0.3}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }} 
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
                <Legend 
                  iconType="circle" 
                  wrapperStyle={{ paddingTop: '20px' }}
                  formatter={(value) => <span style={{ color: '#64748b', fontSize: '14px', fontWeight: 500 }}>{value}</span>}
                />
                <Bar 
                  name="开发进度"
                  dataKey="开发进度" 
                  fill="url(#colorDev)" 
                  radius={[6, 6, 0, 0]} 
                  barSize={12}
                  animationDuration={1500}
                />
                <Bar 
                  name="采购进度"
                  dataKey="采购进度" 
                  fill="url(#colorProc)" 
                  radius={[6, 6, 0, 0]} 
                  barSize={12}
                  animationDuration={1500}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <h3 className="text-lg font-bold text-gray-800 mb-2">项目状态分布</h3>
          {/* Removed flex-1 and ensured explicit height for mobile compatibility */}
          <div className="h-80 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                  cornerRadius={5}
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontWeight: 600, color: '#374151' }}
                />
                <Legend 
                  verticalAlign="bottom" 
                  height={36} 
                  iconType="circle" 
                  iconSize={8} 
                  formatter={(value) => <span style={{ color: '#64748b', fontSize: '12px' }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center Text for Donut Chart */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -mt-4 text-center pointer-events-none">
              <p className="text-3xl font-bold text-gray-800">{projects.length}</p>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">项目总数</p>
            </div>
          </div>
        </div>
      </div>

      {/* Latest In-Progress Updates List */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 mb-6">
            <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
              <Activity size={20} />
            </div>
            <h3 className="text-lg font-bold text-gray-800">进行中项目最新动态</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {inProgressProjects.length > 0 ? (
            inProgressProjects.map(project => {
                // Find the latest weekly update
                const sortedUpdates = [...project.weeklyUpdates].sort((a, b) => 
                    new Date(b.date).getTime() - new Date(a.date).getTime()
                );
                const latestUpdate = sortedUpdates[0];

                return (
                    <div key={project.id} className="group flex flex-col p-5 border border-gray-100 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-lg hover:border-indigo-100 transition-all duration-300 h-full">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h4 className="font-bold text-gray-800 text-base group-hover:text-indigo-600 transition-colors">{project.name}</h4>
                                <p className="text-xs text-gray-500">{project.client}</p>
                            </div>
                            <span className="text-xs font-bold bg-white border border-gray-100 text-indigo-600 px-2 py-1 rounded-lg shadow-sm">
                                {project.devProgress}%
                            </span>
                        </div>

                        <div className="w-full bg-gray-200/50 rounded-full h-1.5 mb-5 overflow-hidden">
                            <div className="bg-indigo-500 h-1.5 rounded-full group-hover:bg-indigo-600 transition-colors" style={{ width: `${project.devProgress}%` }}></div>
                        </div>

                        <div className="flex-1">
                            {latestUpdate ? (
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs text-gray-400 flex items-center gap-1 bg-white px-2 py-1 rounded-md border border-gray-50">
                                            <Clock size={12} /> {latestUpdate.date}
                                        </span>
                                        <span className={`text-xs px-2 py-0.5 rounded border font-medium ${
                                            latestUpdate.riskLevel === '高' ? 'bg-red-50 text-red-600 border-red-100' :
                                            latestUpdate.riskLevel === '中' ? 'bg-yellow-50 text-yellow-600 border-yellow-100' :
                                            'bg-green-50 text-green-600 border-green-100'
                                        }`}>
                                            {latestUpdate.riskLevel} 风险
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                                        {latestUpdate.summary}
                                    </p>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-20 text-gray-400 bg-white/50 rounded-xl border border-dashed border-gray-200">
                                    <span className="text-xs italic">暂无周报记录</span>
                                </div>
                            )}
                        </div>
                        
                        <div className="mt-4 pt-3 border-t border-gray-100 flex justify-end">
                             <span className="text-xs text-indigo-600 font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                查看详情 <ArrowRight size={12} />
                             </span>
                        </div>
                    </div>
                );
            })
          ) : (
            <div className="col-span-full text-center py-12 text-gray-400 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                目前没有正在进行中的项目。
            </div>
          )}
        </div>
      </div>
    </div>
  );
};