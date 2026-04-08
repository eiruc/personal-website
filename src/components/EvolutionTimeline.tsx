'use client';

import { useState } from 'react';
import { ChevronDown, Cpu, Brain, Sparkles, Zap, Rocket } from 'lucide-react';

interface EvolutionStage {
  id: number;
  title: string;
  description: string;
  date: string;
  icon: React.ReactNode;
  features: string[];
  status: 'completed' | 'current' | 'future';
}

const evolutionStages: EvolutionStage[] = [
  {
    id: 1,
    title: '基础脚本阶段',
    description: '最初的智能体形式，简单的自动化脚本，执行预设任务',
    date: '2023年初',
    icon: <Cpu className="w-6 h-6" />,
    features: ['简单命令执行', '固定工作流程', '无自主决策能力'],
    status: 'completed',
  },
  {
    id: 2,
    title: '规则引擎阶段',
    description: '引入规则引擎，能够根据条件执行不同操作',
    date: '2023年中',
    icon: <Zap className="w-6 h-6" />,
    features: ['条件判断', '规则匹配', '有限状态机'],
    status: 'completed',
  },
  {
    id: 3,
    title: 'LLM 集成阶段',
    description: '整合大语言模型，获得理解和生成能力',
    date: '2024年初',
    icon: <Brain className="w-6 h-6" />,
    features: ['自然语言理解', '上下文记忆', '多轮对话'],
    status: 'completed',
  },
  {
    id: 4,
    title: '工具使用阶段',
    description: '智能体学会使用外部工具，扩展能力边界',
    date: '2024年中',
    icon: <Sparkles className="w-6 h-6" />,
    features: ['API 调用', '工具链编排', '多步骤规划'],
    status: 'current',
  },
  {
    id: 5,
    title: '自主智能阶段',
    description: '具备自主决策和持续学习能力的目标导向智能体',
    date: '未来展望',
    icon: <Rocket className="w-6 h-6" />,
    features: ['自主学习', '目标分解', '长期规划', '自我改进'],
    status: 'future',
  },
];

export default function EvolutionTimeline() {
  const [expandedStage, setExpandedStage] = useState<number | null>(4);

  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-200 via-indigo-400 to-indigo-600" />

      <div className="space-y-8">
        {evolutionStages.map((stage) => (
          <div key={stage.id} className="relative">
            {/* Icon */}
            <div
              className={`absolute left-0 w-16 h-16 rounded-full flex items-center justify-center border-4 transition-all ${
                stage.status === 'completed'
                  ? 'bg-green-500 border-green-200 text-white'
                  : stage.status === 'current'
                  ? 'bg-indigo-600 border-indigo-200 text-white animate-pulse'
                  : 'bg-gray-100 border-gray-200 text-gray-400'
              }`}
            >
              {stage.icon}
            </div>

            {/* Content */}
            <div className="ml-24">
              <button
                onClick={() => setExpandedStage(expandedStage === stage.id ? null : stage.id)}
                className="w-full text-left"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className={`text-sm font-medium ${
                      stage.status === 'current' ? 'text-indigo-600' : 'text-gray-500'
                    }`}>
                      {stage.date}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mt-1">
                      {stage.title}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform ${
                      expandedStage === stage.id ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              {expandedStage === stage.id && (
                <div className="mt-4 bg-gray-50 rounded-xl p-4 animate-in slide-in-from-top-2">
                  <p className="text-gray-600 mb-4">{stage.description}</p>
                  <ul className="space-y-2">
                    {stage.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-700">
                        <span className="w-2 h-2 bg-indigo-400 rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
