import { GoogleGenAI } from "@google/genai";
import { Project } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeProjectRisks = async (project: Project): Promise<string> => {
  try {
    const prompt = `
      作为一名高级技术项目经理，请用中文分析以下项目状态，并提供 3 句简明的风险评估和 3 个建议的后续步骤（要点形式）。
      
      项目数据：
      名称：${project.name}
      预算：$${project.budget}
      状态：${project.status}
      开发进度：${project.devProgress}%
      采购进度：${project.procurementProgress}%
      团队规模：${project.teamSize}
      截止日期：${project.deadline}

      请重点关注开发进度与采购进度之间的差异，或预算与状态之间的关系。
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "暂时无法生成分析。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI 分析服务当前不可用，请检查您的 API 密钥。";
  }
};

export const generateWeeklyReport = async (projects: Project[]): Promise<string> => {
  try {
    const projectSummaries = projects.map(p => 
      `- ${p.name}: ${p.status}, 开发 ${p.devProgress}%, 采购 ${p.procurementProgress}%`
    ).join('\n');

    const prompt = `
      基于以下项目组合，用中文生成一份简短的每周高层汇报摘要（最多 200 字）。
      请重点突出表现最好的项目和风险最大的项目。
      
      项目列表：
      ${projectSummaries}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "无法生成报告。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "生成周报失败。";
  }
};