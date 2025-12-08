import { Link } from "react-router";
import { Card } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Calendar, MessageCircle } from "lucide-react";
import type { Blog } from "@/types/blog";

interface PostCardProps {
  post: Blog;
  commentCount?: number;
}

export function PostCard({ post, commentCount = 0 }: PostCardProps) {
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Card className="p-6 hover:shadow-md transition-shadow">
      <div className="flex gap-6">
        <div className="flex-1">
          <Link to={`/blog/${post.$id}`}>
            <h2 className="text-gray-900 dark:text-gray-100 mb-2 hover:text-gray-700 dark:hover:text-gray-300">
              {post.title}
            </h2>
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <Link
              to={`/profile/${post.authorId}`}
              className="flex items-center gap-2 hover:opacity-80"
            >
              <Avatar className="w-8 h-8">
                <AvatarImage
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah`}
                  alt={post.author}
                />
                <AvatarFallback>{post.author}</AvatarFallback>
              </Avatar>
              <span className="text-gray-900 dark:text-gray-100">
                {post.author}
              </span>
            </Link>

            <span className="text-gray-400 dark:text-gray-600">·</span>

            <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
              <Calendar className="w-4 h-4" />
              <span>{formattedDate}</span>
            </div>

            {commentCount > 0 && (
              <>
                <span className="text-gray-400 dark:text-gray-600">·</span>
                <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                  <MessageCircle className="w-4 h-4" />
                  <span>{commentCount}</span>
                </div>
              </>
            )}
          </div>

          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap gap-2">
            <Badge key={post.category} variant="secondary">
              {post.category}
            </Badge>
          </div>
        </div>

        {post.image && (
          <Link to={`/blog/${post.$id}`} className="flex-shrink-0">
            <img
              src={post.image}
              alt={post.title}
              className="w-48 h-32 object-cover rounded-lg hover:opacity-90 transition-opacity"
            />
          </Link>
        )}
      </div>
    </Card>
  );
}
