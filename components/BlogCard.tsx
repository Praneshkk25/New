'use client';

import { BlogPost } from '@/types';
import { Calendar, Clock, Tag } from 'lucide-react';
import Link from 'next/link';

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  // Truncate excerpt to 150 characters
  const truncatedExcerpt =
    post.excerpt.length > 150
      ? post.excerpt.substring(0, 150) + '...'
      : post.excerpt;

  return (
    <Link href={`/blog/${post.slug}`} className="focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg">
      <article className="group h-full bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">
        <div className="p-6 flex flex-col h-full">
          {/* Category Badge */}
          <div className="flex items-center gap-2 mb-3">
            <Tag className="w-4 h-4 text-purple-500" aria-hidden="true" />
            <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
              {post.category}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-gray-600 dark:text-gray-300 mb-4 flex-grow">
            {truncatedExcerpt}
          </p>

          {/* Meta Information */}
          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </time>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Read More Link */}
          <div className="mt-4">
            <span className="text-blue-600 dark:text-blue-400 font-medium group-hover:underline inline-flex items-center gap-1">
              Read More
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
