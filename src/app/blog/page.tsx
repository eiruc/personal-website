import { getAllPosts, getAllTags } from '@/lib/posts';
import BlogCard from '@/components/BlogCard';
import Link from 'next/link';
import { Tag, Search } from 'lucide-react';

export default function BlogPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">进化记录</h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            记录智能体发展的每一步，从概念到实现，从失败到成功。
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {posts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {posts.map((post) => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">暂无文章</h3>
                <p className="text-gray-500 mb-6">开始记录你的智能体进化之旅吧！</p>
                <p className="text-sm text-gray-400">
                  在 <code className="bg-gray-100 px-2 py-1 rounded">src/content/posts/</code> 目录下创建 Markdown 文件
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="w-full lg:w-80">
            {/* Tags */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Tag className="w-4 h-4 mr-2" />
                标签
              </h3>
              {tags.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/blog/tag/${tag}`}
                      className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-sm">暂无标签</p>
              )}
            </div>

            {/* Stats */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
              <h3 className="font-semibold mb-4">博客统计</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-indigo-100">文章总数</span>
                  <span className="font-semibold">{posts.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-indigo-100">标签数量</span>
                  <span className="font-semibold">{tags.length}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
