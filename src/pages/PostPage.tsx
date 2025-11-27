import { useParams, Link } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ArrowLeft, Calendar, Clock, Loader2 } from 'lucide-react';
import { databases } from '../lib/appwrite';
import { APPWRITE_CONFIG } from '../config/constants';
import type { Blog } from '@/types/blog';

export function PostPage() {
  const { id } = useParams();

  const { data: post, isPending, isError } = useQuery<Blog>({
    queryKey: ['blog', id],
    queryFn: async () => {
      const response = await databases.getDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.blogsCollectionId,
        id!
      );
      return {
        $id: response.$id,
        title: response.title,
        excerpt: response.excerpt,
        content: response.content,
        image: response.image,
        author: response.author,
        authorId: response.authorId,
        date: response.date,
        category: response.category,
        readTime: response.readTime,
      } as Blog;
    },
    enabled: !!id,
  });

  if (isPending) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
        </div>
      </main>
    );
  }

  if (isError || !post) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Link to="/blog">
          <Button variant="ghost" size="sm" className="gap-2 mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to Blogs
          </Button>
        </Link>
        <p className="text-gray-600 dark:text-gray-400">Post not found</p>
      </main>
    );
  }

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/blog">
        <Button variant="ghost" size="sm" className="gap-2 mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Blogs
        </Button>
      </Link>

      <article>
        {post.image && (
          <img 
            src={post.image} 
            alt={post.title}
            className="w-full h-96 object-cover rounded-lg mb-8"
          />
        )}

        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">{post.title}</h1>

        <div className="flex items-center gap-3 mb-6">
          <Avatar className="w-10 h-10">
            <AvatarFallback>{post.author[0]?.toUpperCase()}</AvatarFallback>
          </Avatar>
          <span className="text-gray-900 dark:text-gray-100">{post.author}</span>

          <span className="text-gray-400 dark:text-gray-600">·</span>

          <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
            <Calendar className="w-4 h-4" />
            <span>{formattedDate}</span>
          </div>

          {post.readTime && (
            <>
              <span className="text-gray-400 dark:text-gray-600">·</span>
              <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
            </>
          )}
        </div>

        {post.category && (
          <div className="mb-8">
            <Badge variant="secondary">{post.category}</Badge>
          </div>
        )}

        {post.excerpt && (
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 italic">
            {post.excerpt}
          </p>
        )}

        <div className="prose prose-gray dark:prose-invert max-w-none">
          {post.content?.split('\n\n').map((paragraph, index) => (
            <p key={index} className="text-gray-700 dark:text-gray-300 mb-4 whitespace-pre-wrap">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </main>
  );
}
