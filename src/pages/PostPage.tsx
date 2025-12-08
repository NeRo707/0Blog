import { useParams, Link, type Params } from "react-router";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Loader2,
  MessageCircle,
  Reply,
  Trash2,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useBlog, useCommentsByBlogId } from "@/hooks/useBlogs";
import { usePostCommentMutation, useDeleteCommentMutation } from "@/hooks/useCommentMutations";
import { useAuthStore } from "@/store/authStore";
import type { BlogComment } from "@/types/blog";

export function PostPage() {
  const { id }: Readonly<Params<string>> = useParams();
  const [commentText, setCommentText] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [commentToDelete, setCommentToDelete] = useState<string | null>(null);
  const { data: post, isError, isPending } = useBlog(id as string);
  const { data: comments, isLoading: commentsLoading } = useCommentsByBlogId(id as string);
  const postCommentMutation = usePostCommentMutation();
  const deleteCommentMutation = useDeleteCommentMutation();
  const user = useAuthStore((state) => state.user);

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

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!commentText.trim() || !user?.id) {
      return;
    }

    try {
      await postCommentMutation.mutateAsync({
        blogId: post.$id,
        userId: user.id,
        commentText: commentText.trim(),
      });
      setCommentText("");
    } catch (error) {
      console.error("Error posting comment:", error);
    }
  };

  const handleSubmitReply = async (parentCommentId: string) => {
    if (!replyText.trim() || !user?.id) {
      return;
    }

    try {
      await postCommentMutation.mutateAsync({
        blogId: post.$id,
        userId: user.id,
        commentText: replyText.trim(),
        parentCommentId,
      });
      setReplyText("");
      setReplyingTo(null);
    } catch (error) {
      console.error("Error posting reply:", error);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    setCommentToDelete(commentId);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!commentToDelete) return;

    try {
      await deleteCommentMutation.mutateAsync({
        commentId: commentToDelete,
        blogId: post.$id,
      });
      setDeleteDialogOpen(false);
      setCommentToDelete(null);
    } catch (error) {
      console.error("Error deleting comment:", error);
    }
  };

  // Organize comments into a hierarchy
  const organizeComments = (comments: BlogComment[]) => {
    const topLevelComments = comments.filter(c => !c.parentCommentId);
    const replies = comments.filter(c => c.parentCommentId);
    
    // Sort top-level comments by creation date (newest first)
    const sortedTopLevel = topLevelComments.sort((a, b) => 
      new Date(b.$createdAt).getTime() - new Date(a.$createdAt).getTime()
    );
    
    return sortedTopLevel.map(comment => ({
      ...comment,
      // Sort replies by creation date (newest first)
      replies: replies
        .filter(r => r.parentCommentId === comment.$id)
        .sort((a, b) => new Date(b.$createdAt).getTime() - new Date(a.$createdAt).getTime())
    }));
  };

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

        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          {post.title}
        </h1>

        <div className="flex items-center gap-3 mb-6">
          <Avatar className="w-10 h-10">
            <AvatarFallback>{post.author[0]?.toUpperCase()}</AvatarFallback>
          </Avatar>
          <span className="text-gray-900 dark:text-gray-100">
            {post.author}
          </span>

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
          {post.content?.split("\n\n").map((paragraph, index) => (
            <p
              key={index}
              className="text-gray-700 dark:text-gray-300 mb-4 whitespace-pre-wrap"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <Separator className="my-8" />

        <div className="mt-8">
          <div className="flex items-center gap-2 mb-6">
            <MessageCircle className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
              Comments ({comments?.length || 0})
            </h2>
          </div>

          {user && (
            <Card className="p-6 mb-6">
              <form onSubmit={handleSubmitComment}>
                <Textarea
                  placeholder="Share your thoughts..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="mb-4"
                  rows={4}
                />
                <Button 
                  type="submit" 
                  disabled={postCommentMutation.isPending || !commentText.trim()}
                >
                  {postCommentMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Posting...
                    </>
                  ) : (
                    'Post Comment'
                  )}
                </Button>
              </form>
            </Card>
          )}

          {commentsLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
            </div>
          ) : (
            <div className="space-y-4">
              {organizeComments(comments || []).map((comment) => {
                const commentDate = new Date(
                  comment.$createdAt
                ).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                });

                // Handle userId as either string or User object
                const commentUser = typeof comment.userId === 'string' 
                  ? { name: `User ${comment.userId}`, userId: comment.userId }
                  : comment.userId;
                
                const userName = commentUser.name || `User ${commentUser.userId}`;
                const userInitial = userName[0]?.toUpperCase() || 'U';

                return (
                  <div key={comment.$id}>
                    <Card className="p-6">
                      <div className="flex items-start gap-3">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback>
                            {userInitial}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium text-gray-900 dark:text-gray-100">
                              {userName}
                            </span>
                            <span className="text-gray-400 dark:text-gray-600">
                              ·
                            </span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {commentDate}
                            </span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300 mb-3">
                            {comment.commentText}
                          </p>
                          <div className="flex items-center gap-2">
                            {user && (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                                onClick={() => setReplyingTo(replyingTo === comment.$id ? null : comment.$id)}
                              >
                                <Reply className="w-4 h-4" />
                                Reply
                              </Button>
                            )}
                            {user && (typeof comment.userId === 'string' ? comment.userId === user.id : comment.userId.userId === user.id) && (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="gap-2 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                                onClick={() => handleDeleteComment(comment.$id)}
                                disabled={deleteCommentMutation.isPending}
                              >
                                <Trash2 className="w-4 h-4" />
                                Delete
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Reply Form */}
                      {replyingTo === comment.$id && user && (
                        <div className="ml-14 mt-4">
                          <form onSubmit={(e) => {
                            e.preventDefault();
                            handleSubmitReply(comment.$id);
                          }}>
                            <Textarea
                              placeholder="Write a reply..."
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              className="mb-3"
                              rows={3}
                              autoFocus
                            />
                            <div className="flex gap-2">
                              <Button 
                                type="submit" 
                                size="sm"
                                disabled={postCommentMutation.isPending || !replyText.trim()}
                              >
                                {postCommentMutation.isPending ? (
                                  <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Posting...
                                  </>
                                ) : (
                                  'Post Reply'
                                )}
                              </Button>
                              <Button 
                                type="button" 
                                size="sm" 
                                variant="ghost"
                                onClick={() => {
                                  setReplyingTo(null);
                                  setReplyText("");
                                }}
                              >
                                Cancel
                              </Button>
                            </div>
                          </form>
                        </div>
                      )}
                    </Card>

                    {/* Render Replies */}
                    {comment.replies && comment.replies.length > 0 && (
                      <div className="ml-14 mt-2 space-y-2">
                        {comment.replies.map((reply) => {
                          const replyDate = new Date(
                            reply.$createdAt
                          ).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          });

                          const replyUser = typeof reply.userId === 'string' 
                            ? { name: `User ${reply.userId}`, userId: reply.userId }
                            : reply.userId;
                          
                          const replyUserName = replyUser.name || `User ${replyUser.userId}`;
                          const replyUserInitial = replyUserName[0]?.toUpperCase() || 'U';

                          return (
                            <Card key={reply.$id} className="p-4 bg-gray-50 dark:bg-gray-800/50">
                              <div className="flex items-start gap-3">
                                <Avatar className="w-8 h-8">
                                  <AvatarFallback className="text-xs">
                                    {replyUserInitial}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                      {replyUserName}
                                    </span>
                                    <span className="text-gray-400 dark:text-gray-600">
                                      ·
                                    </span>
                                    <span className="text-xs text-gray-600 dark:text-gray-400">
                                      {replyDate}
                                    </span>
                                  </div>
                                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                                    {reply.commentText}
                                  </p>
                                  <div className="flex items-center gap-2">
                                    {user && (
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        className="gap-1 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                                        onClick={() => setReplyingTo(replyingTo === reply.$id ? null : reply.$id)}
                                      >
                                        <Reply className="w-3 h-3" />
                                        Reply
                                      </Button>
                                    )}
                                    {user && (typeof reply.userId === 'string' ? reply.userId === user.id : reply.userId.userId === user.id) && (
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        className="gap-1 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                                        onClick={() => handleDeleteComment(reply.$id)}
                                        disabled={deleteCommentMutation.isPending}
                                      >
                                        <Trash2 className="w-3 h-3" />
                                        Delete
                                      </Button>
                                    )}
                                  </div>

                                  {/* Reply Form for nested reply */}
                                  {replyingTo === reply.$id && user && (
                                    <div className="mt-3">
                                      <form onSubmit={(e) => {
                                        e.preventDefault();
                                        handleSubmitReply(comment.$id);
                                      }}>
                                        <Textarea
                                          placeholder="Write a reply..."
                                          value={replyText}
                                          onChange={(e) => setReplyText(e.target.value)}
                                          className="mb-2"
                                          rows={2}
                                          autoFocus
                                        />
                                        <div className="flex gap-2">
                                          <Button 
                                            type="submit" 
                                            size="sm"
                                            disabled={postCommentMutation.isPending || !replyText.trim()}
                                          >
                                            {postCommentMutation.isPending ? (
                                              <>
                                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                                Posting...
                                              </>
                                            ) : (
                                              'Post Reply'
                                            )}
                                          </Button>
                                          <Button 
                                            type="button" 
                                            size="sm" 
                                            variant="ghost"
                                            onClick={() => {
                                              setReplyingTo(null);
                                              setReplyText("");
                                            }}
                                          >
                                            Cancel
                                          </Button>
                                        </div>
                                      </form>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </Card>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </article>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Comment</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this comment? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={deleteCommentMutation.isPending}
              className="bg-red-600 hover:bg-red-700 focus:ring-red-600"
            >
              {deleteCommentMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Deleting...
                </>
              ) : (
                'Delete'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
