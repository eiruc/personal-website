import EvolutionTimeline from '@/components/EvolutionTimeline';

export const metadata = {
  title: '进化时间线 | 智能体进化之路',
  description: '智能体从简单脚本到自主系统的完整进化历程',
};

export default function TimelinePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            进化时间线
          </h1>
          <p className="text-xl text-gray-600">
            从最初的概念到现在的实现，记录智能体发展的每一个重要阶段。
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <EvolutionTimeline />
      </div>

      {/* Info Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">关于这个时间线</h2>
          <p className="text-indigo-100 leading-relaxed">
            这个时间线记录了 AI 智能体的发展历程。每个阶段都代表着技术的重大进步，
            从最初简单的自动化脚本，到能够自主决策和学习的智能系统。
            点击每个阶段可以查看更多详细信息。
          </p>
        </div>
      </div>
    </div>
  );
}
