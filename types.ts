export enum ProjectStatus {
  PLANNING = '规划中',
  IN_PROGRESS = '进行中',
  ON_HOLD = '已暂停',
  COMPLETED = '已完成',
  AT_RISK = '有风险',
}

export enum RequirementStatus {
  PENDING = '待处理',
  IN_PROGRESS = '进行中',
  COMPLETED = '已完成',
  DELAYED = '已延期',
}

export enum Priority {
  LOW = '低',
  MEDIUM = '中',
  HIGH = '高',
}

export interface Requirement {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  status: RequirementStatus;
  priority: Priority;
  owner?: string;
}

export interface WeeklyUpdate {
  id: string;
  date: string;
  summary: string;
  riskLevel: '低' | '中' | '高';
  nextSteps: string;
  devProgress: number;
  procurementProgress: number;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  budget: number;
  startDate: string;
  deadline: string;
  status: ProjectStatus;
  devProgress: number; // 0-100
  procurementProgress: number; // 0-100
  teamSize: number;
  description: string;
  weeklyUpdates: WeeklyUpdate[];
  requirements: Requirement[];
}

export interface DashboardStats {
  totalProjects: number;
  totalBudget: number;
  avgDevProgress: number;
  avgProcurementProgress: number;
  activeProjects: number;
}