import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  List, 
  Plus, 
  Sparkles, 
  BarChart3,
  Calendar,
  ChevronLeft,
  BrainCircuit,
  TrendingUp
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { Dashboard } from './components/Dashboard';
import { ProjectList } from './components/ProjectList';
import { ProjectModal } from './components/ProjectModal';
import { WeeklyUpdateModal } from './components/WeeklyUpdateModal';
import { RequirementScheduler } from './components/RequirementScheduler';
import { Project, ProjectStatus, WeeklyUpdate, Requirement } from './types';
import { INITIAL_PROJECTS, CHART_COLORS } from './constants';
import { analyzeProjectRisks, generateWeeklyReport } from './services/geminiService';

enum Tab {
  DASHBOARD = '仪表盘',
  PROJECTS = '项目列表',
  DETAIL = '详情'
}

function App() {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.DASHBOARD);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  
  // Modals
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // AI State
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [aiReport, setAiReport] = useState<string | null>(null);

  const handleAddProject = (project: Project) => {
    if (editingProject) {
      setProjects(projects.map(p => p.id === project.id ? project : p));
      if (selectedProject?.id === project.id) setSelectedProject(project);
    } else {
      setProjects([...projects, project]);
    }
    setEditingProject(null);
  };

  const handleDeleteProject = (id: string) => {
    if (confirm('确定要删除这个项目吗？')) {
      setProjects(projects.filter(p => p.id !== id));
      if (selectedProject?.id === id) {
        setSelectedProject(null);
        setActiveTab(Tab.PROJECTS);
      }
    }
  };

  const handleEditClick = (project: Project) => {
    setEditingProject(project);
    setIsProjectModalOpen(true);
  };

  const handleProjectSelect = (project: Project) => {
    setSelectedProject(project);
    setActiveTab(Tab.DETAIL);
    setAiInsight(null);
  };

  const handleSaveWeeklyUpdate = (update: WeeklyUpdate) => {
    if (!selectedProject) return;

    // Update project progress based on the latest weekly report
    const updatedProject = {
      ...selectedProject,
      devProgress: update.devProgress,
      procurementProgress: update.procurementProgress,
      weeklyUpdates: [update, ...selectedProject.weeklyUpdates]
    };

    setSelectedProject(updatedProject);
    setProjects(projects.map(p => p.id === updatedProject.id ? updatedProject : p));
    setIsUpdateModalOpen(false);
  };

  const handleAddRequirement = (req: Requirement) => {
    if (!selectedProject) return;

    const updatedProject = {
      ...selectedProject,
      requirements: selectedProject.requirements ? [...selectedProject.requirements, req] : [req]
    };

    setSelectedProject(updatedProject);
    setProjects(projects.map(p => p.id === updatedProject.id ? updatedProject : p));
  };

  const runAiAnalysis = async () => {
    if (!selectedProject) return;
    setIsAiLoading(true);
    try {
      const analysis = await analyzeProjectRisks(selectedProject);
      setAiInsight(analysis);
    } finally {
      setIsAiLoading(false);
    }
  };

  const runWeeklyReport = async () => {
    setIsAiLoading(true);
    try {
      const report = await generateWeeklyReport(projects);
      setAiReport(report);
    } finally {
      setIsAiLoading(false);
    }
  };

  // Prepare chart data for Selected Project
  const getProgressHistory = () => {
    if (!selectedProject) return [];
    
    // Start point
    const data = [
      { 
        date: selectedProject.startDate, 
        dev: 0, 
        proc: 0, 
        label: '开始' 
      }
    ];

    // Add updates
    const updates = [...selectedProject.weeklyUpdates].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    updates.forEach(u => {
      data.push({
        date: u.date,
        dev: u.devProgress,
        proc: u.procurementProgress,
        label: u.date.substring(5) // MM-DD
      });
    });
    
    return data;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 bg-white border-r border-gray-200 flex-shrink-0 fixed lg:static h-full z-20">
        <div className="p-6 flex items-center gap-3 justify-center lg:justify-start border-b border-gray-100 h-20">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <BarChart3 className="text-white" size={24} />
          </div>
          <span className="font-bold text-xl text-gray-800 hidden lg:block">ProManage</span>
        </div>

        <nav className="p-4 space-y-2">
          <button 
            onClick={() => setActiveTab(Tab.DASHBOARD)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeTab === Tab.DASHBOARD ? 'bg-indigo-50 text-indigo-600 shadow-sm' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
          >
            <LayoutDashboard size={20} />
            <span className="hidden lg:block font-medium">仪表盘</span>
          </button>
          <button 
            onClick={() => setActiveTab(Tab.PROJECTS)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeTab === Tab.PROJECTS || activeTab === Tab.DETAIL ? 'bg-indigo-50 text-indigo-600 shadow-sm' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
          >
            <List size={20} />
            <span className="hidden lg:block font-medium">项目管理</span>
          </button>
        </nav>

        {/* AI Assistant Removed as requested */}
        {/* <div className="absolute bottom-0 w-full p-4">
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-4 text-white hidden lg:block">
                <div className="flex items-center gap-2 mb-2">
                    <Sparkles size={16} />
                    <span className="font-semibold text-sm">AI 助手</span>
                </div>
                <p className="text-xs opacity-80 mb-3">获取即时风险分析和报告。</p>
                <button 
                    onClick={() => { setActiveTab(Tab.DASHBOARD); runWeeklyReport(); }}
                    disabled={isAiLoading}
                    className="w-full bg-white/20 hover:bg-white/30 text-xs font-medium py-2 rounded-lg transition-colors"
                >
                    {isAiLoading ? '思考中...' : '生成周报'}
                </button>
            </div>
        </div> */}
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-20 lg:ml-0 min-w-0">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-200 sticky top-0 z-10 flex items-center justify-between px-6 lg:px-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 capitalize">
              {activeTab === Tab.DETAIL ? selectedProject?.name : activeTab}
            </h1>
            <p className="text-sm text-gray-500 hidden sm:block">
              {activeTab === Tab.DASHBOARD && `概览：${projects.length} 个活跃项目`}
              {activeTab === Tab.PROJECTS && "管理您的项目组合"}
              {activeTab === Tab.DETAIL && `客户：${selectedProject?.client}`}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => { setEditingProject(null); setIsProjectModalOpen(true); }}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg shadow-md shadow-indigo-200 transition-colors text-sm font-medium"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">新建项目</span>
            </button>
          </div>
        </header>

        <div className="p-6 lg:p-8 max-w-7xl mx-auto">
          
          {/* Global AI Report Modal/Overlay */}
          {activeTab === Tab.DASHBOARD && aiReport && (
            <div className="mb-8 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 p-6 rounded-xl relative animate-fade-in">
                <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2 text-indigo-700 font-bold">
                        <BrainCircuit size={20} />
                        <h3>每周高层汇报摘要</h3>
                    </div>
                    <button onClick={() => setAiReport(null)} className="text-gray-400 hover:text-gray-600"><Plus className="rotate-45" /></button>
                </div>
                <div className="prose prose-sm text-gray-700 max-w-none whitespace-pre-wrap">
                    {aiReport}
                </div>
            </div>
          )}

          {activeTab === Tab.DASHBOARD && (
            <Dashboard projects={projects} />
          )}

          {activeTab === Tab.PROJECTS && (
            <ProjectList 
              projects={projects} 
              onEdit={handleEditClick} 
              onDelete={handleDeleteProject}
              onSelect={handleProjectSelect}
            />
          )}

          {activeTab === Tab.DETAIL && selectedProject && (
            <div className="space-y-6 animate-fade-in">
              <button 
                onClick={() => setActiveTab(Tab.PROJECTS)}
                className="flex items-center gap-1 text-sm text-gray-500 hover:text-indigo-600 transition-colors mb-2"
              >
                <ChevronLeft size={16} /> 返回列表
              </button>

              {/* Top Info Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 className="text-xl font-bold text-gray-800 mb-2">{selectedProject.name}</h2>
                            <p className="text-gray-600 mb-4">{selectedProject.description}</p>
                            <div className="flex flex-wrap gap-3">
                                <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm flex items-center gap-2">
                                    <Calendar size={14} /> 截止日期: {selectedProject.deadline}
                                </span>
                                <span className={`px-3 py-1 rounded-full text-sm font-medium 
                                    ${selectedProject.status === ProjectStatus.COMPLETED ? 'bg-green-100 text-green-700' : 
                                      selectedProject.status === ProjectStatus.AT_RISK ? 'bg-red-100 text-red-700' : 
                                      'bg-blue-100 text-blue-700'}`}>
                                    {selectedProject.status}
                                </span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-500">预算</p>
                            <p className="text-2xl font-bold text-gray-800">${selectedProject.budget.toLocaleString()}</p>
                        </div>
                    </div>
                 </div>

                 <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center gap-2 text-indigo-700 font-semibold mb-2">
                            <Sparkles size={18} />
                            <h3>AI 洞察</h3>
                        </div>
                        <div className="text-sm text-gray-700 min-h-[100px]">
                            {isAiLoading ? (
                                <div className="flex items-center gap-2 text-gray-500 animate-pulse">
                                    正在分析数据...
                                </div>
                            ) : aiInsight ? (
                                <div className="whitespace-pre-wrap">{aiInsight}</div>
                            ) : (
                                <p className="text-gray-500 italic">点击分析以获取基于当前指标的风险评估。</p>
                            )}
                        </div>
                    </div>
                    <button 
                        onClick={runAiAnalysis}
                        disabled={isAiLoading}
                        className="mt-4 w-full py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50"
                    >
                        分析项目
                    </button>
                 </div>
              </div>

              {/* Requirement & Schedule Module (NEW) */}
              <RequirementScheduler 
                project={selectedProject} 
                onAddRequirement={handleAddRequirement} 
              />

              {/* Progress & Trends */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Current Status */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
                    <h3 className="font-semibold text-gray-800 mb-6">当前总体进度</h3>
                    <div className="space-y-6">
                        <div>
                            <div className="flex justify-between items-end mb-2">
                                <span className="text-sm text-gray-600">开发进度</span>
                                <span className="text-2xl font-bold text-indigo-600">{selectedProject.devProgress}%</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-3">
                                <div className="bg-indigo-600 h-3 rounded-full transition-all duration-500" style={{width: `${selectedProject.devProgress}%`}}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-end mb-2">
                                <span className="text-sm text-gray-600">采购进度</span>
                                <span className="text-2xl font-bold text-emerald-600">{selectedProject.procurementProgress}%</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-3">
                                <div className="bg-emerald-500 h-3 rounded-full transition-all duration-500" style={{width: `${selectedProject.procurementProgress}%`}}></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Trend Chart */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <TrendingUp size={18} className="text-gray-500" />
                        进度趋势
                    </h3>
                    <div className="h-48 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={getProgressHistory()} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis dataKey="label" tick={{fontSize: 12, fill: '#9ca3af'}} axisLine={false} tickLine={false} />
                                <YAxis tick={{fontSize: 12, fill: '#9ca3af'}} axisLine={false} tickLine={false} domain={[0, 100]} />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Legend />
                                <Line type="monotone" dataKey="dev" name="开发" stroke={CHART_COLORS.primary} strokeWidth={2} dot={{r: 3}} activeDot={{r: 5}} />
                                <Line type="monotone" dataKey="proc" name="采购" stroke={CHART_COLORS.success} strokeWidth={2} dot={{r: 3}} activeDot={{r: 5}} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
              </div>

              {/* Weekly Updates List */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-lg text-gray-800">每周进展记录</h3>
                    <button 
                        onClick={() => setIsUpdateModalOpen(true)}
                        className="text-sm px-3 py-1.5 bg-indigo-50 text-indigo-600 font-medium rounded-lg hover:bg-indigo-100 transition-colors flex items-center gap-1"
                    >
                        <Plus size={16} /> 添加进展
                    </button>
                </div>
                
                <div className="space-y-6">
                    {selectedProject.weeklyUpdates.length > 0 ? (
                        selectedProject.weeklyUpdates.map(update => (
                            <div key={update.id} className="relative pl-8 border-l-2 border-gray-100 pb-2">
                                <div className={`absolute left-[-9px] top-0 w-4 h-4 rounded-full border-2 border-white ${update.riskLevel === '高' ? 'bg-red-500' : update.riskLevel === '中' ? 'bg-yellow-500' : 'bg-green-500'}`}></div>
                                <div className="flex flex-wrap gap-4 justify-between items-start mb-2">
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-bold text-gray-800">{update.date}</span>
                                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium 
                                            ${update.riskLevel === '高' ? 'bg-red-100 text-red-700' : update.riskLevel === '中' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                                            {update.riskLevel} 风险
                                        </span>
                                    </div>
                                    <div className="flex gap-3 text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded">
                                        <span>开发: <b>{update.devProgress}%</b></span>
                                        <span>采购: <b>{update.procurementProgress}%</b></span>
                                    </div>
                                </div>
                                <p className="text-gray-800 mb-3">{update.summary}</p>
                                <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-600 border border-gray-100">
                                    <span className="font-semibold text-gray-700">下一步:</span> {update.nextSteps}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-10 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                            <p className="text-gray-400 mb-2">暂无每周进展记录</p>
                            <button 
                                onClick={() => setIsUpdateModalOpen(true)}
                                className="text-indigo-600 text-sm font-medium hover:underline"
                            >
                                立即添加第一条进展
                            </button>
                        </div>
                    )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <ProjectModal 
        isOpen={isProjectModalOpen} 
        onClose={() => { setIsProjectModalOpen(false); setEditingProject(null); }} 
        onSave={handleAddProject}
        project={editingProject}
      />

      <WeeklyUpdateModal
        isOpen={isUpdateModalOpen}
        onClose={() => setIsUpdateModalOpen(false)}
        onSave={handleSaveWeeklyUpdate}
        currentDevProgress={selectedProject?.devProgress || 0}
        currentProcProgress={selectedProject?.procurementProgress || 0}
      />
    </div>
  );
}

export default App;