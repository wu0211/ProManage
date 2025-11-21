import React, { useState } from 'react';
import { WeeklyUpdate } from '../types';
import { X } from 'lucide-react';

interface WeeklyUpdateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (update: WeeklyUpdate) => void;
  currentDevProgress: number;
  currentProcProgress: number;
}

export const WeeklyUpdateModal: React.FC<WeeklyUpdateModalProps> = ({ 
  isOpen, 
  onClose, 
  onSave, 
  currentDevProgress, 
  currentProcProgress 
}) => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [summary, setSummary] = useState('');
  const [riskLevel, setRiskLevel] = useState<'低' | '中' | '高'>('低');
  const [nextSteps, setNextSteps] = useState('');
  const [devProgress, setDevProgress] = useState(currentDevProgress);
  const [procProgress, setProcProgress] = useState(currentProcProgress);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: crypto.randomUUID(),
      date,
      summary,
      riskLevel,
      nextSteps,
      devProgress,
      procurementProgress: procProgress
    });
    // Reset form slightly but keep date/progress logic natural
    setSummary('');
    setNextSteps('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">添加每周进展</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">汇报日期</label>
            <input 
              type="date" 
              required
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">更新开发进度 (%)</label>
              <input 
                type="number" 
                min="0" max="100"
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                value={devProgress}
                onChange={(e) => setDevProgress(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">更新采购进度 (%)</label>
              <input 
                type="number" 
                min="0" max="100"
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                value={procProgress}
                onChange={(e) => setProcProgress(Number(e.target.value))}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">风险等级</label>
            <div className="flex gap-4">
              {['低', '中', '高'].map((level) => (
                <label key={level} className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="riskLevel"
                    value={level}
                    checked={riskLevel === level}
                    onChange={() => setRiskLevel(level as any)}
                    className="text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className={`text-sm font-medium px-2 py-1 rounded ${
                    level === '低' ? 'bg-green-100 text-green-700' :
                    level === '中' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>{level}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">本周进展摘要</label>
            <textarea 
              required
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none h-20 resize-none"
              placeholder="完成了哪些主要任务？"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">下一步计划</label>
            <textarea 
              required
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none h-20 resize-none"
              placeholder="下周的重点工作是什么？"
              value={nextSteps}
              onChange={(e) => setNextSteps(e.target.value)}
            />
          </div>

          <div className="pt-2">
            <button 
              type="submit" 
              className="w-full py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200"
            >
              提交周报
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};