import { Project, ProjectStatus, RequirementStatus, Priority } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    name: '企业 ERP 系统迁移',
    client: 'Acme 集团',
    budget: 150000,
    startDate: '2023-10-01',
    deadline: '2024-06-30',
    status: ProjectStatus.IN_PROGRESS,
    devProgress: 65,
    procurementProgress: 80,
    teamSize: 12,
    description: '将旧有系统迁移至云端 ERP 解决方案。',
    weeklyUpdates: [
      {
        id: 'u1',
        date: '2023-12-10',
        summary: '后端模块已完成。前端集成工作已开始。',
        riskLevel: '低',
        nextSteps: '开始对模块 A 进行 QA 测试。',
        devProgress: 45,
        procurementProgress: 60
      },
      {
        id: 'u2',
        date: '2024-01-05',
        summary: '模块 A QA 测试完成，发现 3 个非阻断性 bug。',
        riskLevel: '中',
        nextSteps: '修复 bug 并开始采购服务器许可证。',
        devProgress: 55,
        procurementProgress: 70
      }
    ],
    requirements: [
      {
        id: 'r1',
        title: '数据库架构设计',
        startDate: '2023-10-05',
        endDate: '2023-11-01',
        status: RequirementStatus.COMPLETED,
        priority: Priority.HIGH,
        owner: '张工'
      },
      {
        id: 'r2',
        title: '财务模块后端开发',
        startDate: '2023-11-05',
        endDate: '2024-02-15',
        status: RequirementStatus.IN_PROGRESS,
        priority: Priority.HIGH,
        owner: '李工'
      },
      {
        id: 'r3',
        title: '服务器硬件采购',
        startDate: '2024-01-10',
        endDate: '2024-03-01',
        status: RequirementStatus.IN_PROGRESS,
        priority: Priority.MEDIUM,
        owner: '采购部'
      },
      {
        id: 'r4',
        title: '用户培训手册编写',
        startDate: '2024-04-01',
        endDate: '2024-05-15',
        status: RequirementStatus.PENDING,
        priority: Priority.LOW,
        owner: '文档组'
      }
    ]
  },
  {
    id: '2',
    name: '智慧城市物联网仪表盘',
    client: '市政委员会',
    budget: 320000,
    startDate: '2024-01-15',
    deadline: '2024-12-01',
    status: ProjectStatus.AT_RISK,
    devProgress: 25,
    procurementProgress: 10,
    teamSize: 8,
    description: '用于城市传感器的实时监控仪表盘。',
    weeklyUpdates: [],
    requirements: [
      {
        id: 'r2-1',
        title: '传感器接口协议定义',
        startDate: '2024-01-20',
        endDate: '2024-02-20',
        status: RequirementStatus.COMPLETED,
        priority: Priority.HIGH
      },
      {
        id: 'r2-2',
        title: '实时数据流引擎',
        startDate: '2024-02-25',
        endDate: '2024-06-30',
        status: RequirementStatus.DELAYED,
        priority: Priority.HIGH
      }
    ]
  },
  {
    id: '3',
    name: '电商移动端 App 重构',
    client: 'ShopStyle',
    budget: 85000,
    startDate: '2024-02-01',
    deadline: '2024-05-15',
    status: ProjectStatus.PLANNING,
    devProgress: 5,
    procurementProgress: 100,
    teamSize: 5,
    description: 'iOS 和 Android 原生应用重新设计与开发。',
    weeklyUpdates: [],
    requirements: []
  },
  {
    id: '4',
    name: '物流 AI 路径优化',
    client: '全球货运',
    budget: 210000,
    startDate: '2023-11-20',
    deadline: '2024-08-20',
    status: ProjectStatus.IN_PROGRESS,
    devProgress: 45,
    procurementProgress: 50,
    teamSize: 6,
    description: '利用机器学习进行路线优化算法开发。',
    weeklyUpdates: [],
    requirements: []
  },
  {
    id: '5',
    name: '内部 HR 门户系统',
    client: '内部项目',
    budget: 45000,
    startDate: '2024-03-01',
    deadline: '2024-06-01',
    status: ProjectStatus.COMPLETED,
    devProgress: 100,
    procurementProgress: 100,
    teamSize: 4,
    description: '员工自助服务门户网站。',
    weeklyUpdates: [],
    requirements: []
  }
];

export const CHART_COLORS = {
  primary: '#4f46e5', // Indigo 600
  secondary: '#0ea5e9', // Sky 500
  success: '#22c55e', // Green 500
  warning: '#eab308', // Yellow 500
  danger: '#ef4444', // Red 500
};