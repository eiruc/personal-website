import Link from 'next/link';
import { Calendar, Tag, ArrowRight } from 'lucide-react';
import type { Post } from '@/lib/posts';

interface BlogCardProps {
  post: Post;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-indigo-100/50 transition-all duration-300">
      <Link href={`/blog/${post.slug}`}>
        <div className="p-6">
          {/* Category & Date */}
          <div className="flex items-center justify-between mb-4">
            <span className="px-3 py-1 text-xs font-medium text-indigo-600 bg-indigo-50 rounded-full">
              {post.category}
            </span>
            <div className="flex items-center text-gray-400 text-sm">
              <Calendar className="w-4 h-4 mr-1" />
              {new Date(post.date).toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </div>
          </div>

          {/* Title */}
          <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">
            {post.title}
          </h2>

          {/* Description */}
          <p className="text-gray-600 mb-4 line-clamp-2">
            {post.description}
          </p>

          {/* Tags & Read More */}
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center text-xs text-gray-500"
                >
                  <Tag className="w-3 h-3 mr-1" />
                  {tag}
                </span>
              ))}
            </div>
            <span className="inline-flex items-center text-indigo-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
              阅读更多
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
