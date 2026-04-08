import Link from 'next/link';
import { ArrowRight, Sparkles, Zap, Brain, Rocket } from 'lucide-react';
import BlogCard from '@/components/BlogCard';
import { getAllPosts } from '@/lib/posts';

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 text-white py-24 sm:py-32">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm font-medium mb-8 animate-in fade-in slide-in-from-bottom-4">
              <Sparkles className="w-4 h-4 mr-2" />
              探索 AI 智能体的无限可能
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-in fade-in slide-in-from-bottom-6 delay-100">
              记录
              <span className="bg-gradient-to-r from-yellow-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                智能体进化
              </span>
              之路
            </h1>

            <p className="text-xl text-gray-300 mb-10 max-w-2xl animate-in fade-in slide-in-from-bottom-8 delay-200">
              从简单的自动化脚本到具备自主决策能力的 AI 系统，
              见证智能体技术的演进与未来。
            </p>

            <div className="flex flex-wrap gap-4 animate-in fade-in slide-in-from-bottom-10 delay-300">
              <Link
                href="/blog"
                className="inline-flex items-center px-6 py-3 rounded-xl bg-white text-indigo-900 font-semibold hover:bg-gray-100 transition-colors group"
              >
                开始探索
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/timeline"
                className="inline-flex items-center px-6 py-3 rounded-xl border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors"
              >
                查看时间线
              </Link>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 animate-in fade-in slide-in-from-bottom-12 delay-500">
            {[
              { icon: <Zap className="w-6 h-6" />, title: '工具使用', desc: '掌握外部 API 和工具链' },
              { icon: <Brain className="w-6 h-6" />, title: '自主规划', desc: '多步骤任务分解与执行' },
              { icon: <Rocket className="w-6 h-6" />, title: '持续进化', desc: '自我学习与能力提升' },
            ].map((item, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-pink-500 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Posts Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">最新进化记录</h2>
              <p className="text-gray-600 mt-2">探索智能体发展的每一个里程碑</p>
            </div>
            <Link
              href="/blog"
              className="hidden sm:inline-flex items-center text-indigo-600 font-medium hover:text-indigo-700"
            >
              查看全部
              <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.length > 0 ? (
              posts.map((post) => <BlogCard key={post.slug} post={post} />)
            ) : (
              <div className="col-span-3 text-center py-20">
                <div className="text-gray-400 mb-4">暂无文章，开始记录你的智能体进化之旅吧！</div>
                <Link
                  href="/blog"
                  className="inline-flex items-center px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
                >
                  前往博客页面
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 sm:p-16">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                开始你的智能体之旅
              </h2>
              <p className="text-indigo-100 text-lg mb-8">
                无论是想了解智能体的基础知识，还是探索最新的技术进展，这里都有你需要的内容。
              </p>
              <Link
                href="/about"
                className="inline-flex items-center px-6 py-3 rounded-xl bg-white text-indigo-600 font-semibold hover:bg-gray-100 transition-colors"
              >
                了解更多
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
