import { Globe, MessageCircle, Mail, Bot, Code, Heart } from 'lucide-react';

export const metadata = {
  title: '关于 | 智能体进化之路',
  description: '关于这个网站和我的智能体探索之旅',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Bot className="w-12 h-12" />
          </div>
          <h1 className="text-4xl font-bold mb-4">关于我</h1>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
            一个对 AI 智能体充满热情的探索者，记录技术演进的每一步
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Column */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              为什么是智能体？
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                在 AI 技术快速发展的今天，智能体（Agent）代表了人工智能应用的新范式。
                它们不仅仅是回答问题，而是能够自主规划、使用工具、完成复杂任务的系统。
              </p>
              <p>
                创建这个网站的初衷是记录我在探索智能体技术过程中的学习、思考和实践。
                从最初接触 LangChain，到构建自己的智能体框架，每一步都充满挑战和收获。
              </p>
              <p>
                希望通过分享这些经验，能够帮助更多人了解和参与到智能体技术的发展中来。
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              技术栈
            </h2>
            <div className="space-y-3">
              {[
                { name: 'Next.js 15', desc: 'React 全栈框架' },
                { name: 'TypeScript', desc: '类型安全的 JavaScript' },
                { name: 'Tailwind CSS', desc: '实用优先的 CSS 框架' },
                { name: 'Vercel', desc: '部署和托管平台' },
              ].map((tech) => (
                <div
                  key={tech.name}
                  className="flex items-center p-4 bg-white rounded-xl border border-gray-100"
                >
                  <Code className="w-5 h-5 text-indigo-600 mr-3" />
                  <div>
                    <div className="font-medium text-gray-900">{tech.name}</div>
                    <div className="text-sm text-gray-500">{tech.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-16 bg-white rounded-2xl border border-gray-100 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
            联系我
          </h2>
          <p className="text-gray-600 text-center mb-8 max-w-xl mx-auto">
            如果你对智能体技术感兴趣，或者有任何问题和建议，欢迎通过以下方式联系我
          </p>
          <div className="flex justify-center space-x-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-6 py-3 rounded-xl bg-gray-900 text-white hover:bg-gray-800 transition-colors"
            >
              <Globe className="w-5 h-5 mr-2" />
              GitHub
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-6 py-3 rounded-xl bg-blue-500 text-white hover:bg-blue-600 transition-colors"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Twitter
            </a>
            <a
              href="mailto:your@email.com"
              className="flex items-center px-6 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
            >
              <Mail className="w-5 h-5 mr-2" />
              邮件
            </a>
          </div>
        </div>

        {/* Quote */}
        <div className="mt-16 text-center">
          <blockquote className="text-xl text-gray-600 italic">
            "The best way to predict the future is to create it."
          </blockquote>
          <p className="mt-2 text-gray-500">
            — 创造未来最好的方式就是去实现它
          </p>
        </div>
      </div>

      {/* Footer Note */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-center text-gray-400 text-sm">
          <Heart className="w-4 h-4 mr-2 text-red-500" />
          用热情和代码构建
        </div>
      </div>
    </div>
  );
}
