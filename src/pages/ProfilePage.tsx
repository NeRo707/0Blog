import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Mail } from "lucide-react";
import { PostCard } from "@/components/PostCard";
import { useAuthStore } from "@/store/authStore";
import { useUserBlogs } from "@/hooks/useUserBlogs";
import { useEffect, useState } from "react";
import { fetchCommentCountByBlogId } from "@/services/blogService";
import type { Blog } from "@/types/blog";

export function ProfilePage() {
  const { user } = useAuthStore();
  const { data: userBlogs = [], isPending, isError } = useUserBlogs(user?.id);
  const [blogsWithCounts, setBlogsWithCounts] = useState<Blog[]>([]);

  // Fetch comment counts for all blogs
  useEffect(() => {
    const fetchCommentCounts = async () => {
      if (userBlogs.length > 0) {
        const blogsWithCommentCounts = await Promise.all(
          userBlogs.map(async (blog) => {
            const count = await fetchCommentCountByBlogId(blog.$id);
            return { ...blog, commentCount: count };
          })
        );
        setBlogsWithCounts(blogsWithCommentCounts);
      } else {
        setBlogsWithCounts([]);
      }
    };
    fetchCommentCounts();
  }, [userBlogs]);
  if (!user) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-gray-600 dark:text-gray-400">User not found</p>
      </main>
    );
  }

  if (isPending) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-gray-600 dark:text-gray-400">Loading...</p>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-gray-600 dark:text-gray-400">Error loading user posts</p>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <Card className="p-8 mb-8">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <Avatar className="w-24 h-24">
            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah`} alt={user.name} />
            <AvatarFallback className="text-2xl">{user.name[0]}</AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <h1 className="text-gray-900 dark:text-gray-100 mb-2">
              {user.name}
            </h1>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-4">
              <Mail className="w-4 h-4" />
              <span>{user.email}</span>
            </div>
            <p className="text-gray-700 dark:text-gray-300">{user.name}</p>
          </div>
        </div>
      </Card>
      
      <div className="mb-6">
        <h2 className="text-gray-900 dark:text-gray-100">
          Posts by {user.name.split(" ")[0]}
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          {blogsWithCounts.length} published posts
        </p>
      </div>

      <div className="space-y-6">
        {blogsWithCounts.length > 0 ? (
          blogsWithCounts.map((post) => <PostCard key={post.$id} post={post} commentCount={post.commentCount} />)
        ) : (
          <Card className="p-8 text-center">
            <p className="text-gray-600 dark:text-gray-400">No posts yet</p>
          </Card>
        )}
      </div>
    </main>
  );
}
