import { PostCard } from '@/components/PostCard';
import { useState, useMemo, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Loader2 } from 'lucide-react';
import { useBlogs } from '@/hooks/useBlogs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { fetchCommentCountByBlogId } from '@/services/blogService';
import type { Blog } from '@/types/blog';

export function BlogsPage() {
  const [selectedTag, setSelectedTag] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { data: blogs = [], isPending, isError, error } = useBlogs();
  const [blogsWithCounts, setBlogsWithCounts] = useState<Blog[]>([]);

  // Fetch comment counts for all blogs
  useEffect(() => {
    const fetchCommentCounts = async () => {
      if (blogs.length > 0) {
        const blogsWithCommentCounts = await Promise.all(
          blogs.map(async (blog) => {
            const count = await fetchCommentCountByBlogId(blog.$id);
            return { ...blog, commentCount: count };
          })
        );
        setBlogsWithCounts(blogsWithCommentCounts);
      }
    };
    fetchCommentCounts();
  }, [blogs]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    blogsWithCounts.forEach(blog => tags.add(blog.category));
    return ['All', ...Array.from(tags)];
  }, [blogsWithCounts]);

  const filteredPosts = useMemo(() => {
    return blogsWithCounts.filter((blog) => {
      const matchesTag = selectedTag === 'All' || blog.category === selectedTag;
      const matchesSearch =
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.author.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTag && matchesSearch;
    });
  }, [blogsWithCounts, selectedTag, searchQuery]);

  if (isPending) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
        </div>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Alert variant="destructive">
          <AlertDescription>
            {error instanceof Error ? error.message : 'Failed to load blogs'}
          </AlertDescription>
        </Alert>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-gray-900 dark:text-gray-100 mb-2">Latest Posts</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Thoughts, tutorials, and insights on web development and design
        </p>
      </div>

      <div className="mb-6 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search posts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <Button
              key={tag}
              variant={selectedTag === tag ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedTag(tag)}
            >
              {tag}
            </Button>
          ))}
        </div>
      </div>
      
      {filteredPosts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">
            No posts found matching your criteria.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredPosts.map((post) => (
            <PostCard key={post.$id} post={post} commentCount={post.commentCount} />
          ))}
        </div>
      )}
    </main>
  );
}
