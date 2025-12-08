import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postComment, deleteComment } from '../services/blogService';

interface PostCommentParams {
  blogId: string;
  userId: string;
  commentText: string;
  parentCommentId?: string | null;
}

interface DeleteCommentParams {
  commentId: string;
  blogId: string;
}

/**
 * Hook to post a new comment or reply
 * Automatically invalidates the comments query to refresh the UI
 */
export function usePostCommentMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ blogId, userId, commentText, parentCommentId }: PostCommentParams) =>
      postComment(blogId, userId, commentText, parentCommentId),
    onSuccess: (_, variables) => {
      // Invalidate the comments query for this specific blog to refresh the UI
      queryClient.invalidateQueries({ queryKey: ['comments', variables.blogId] });
      queryClient.invalidateQueries({ queryKey: ['commentCount', variables.blogId] });
    },
    onError: (error) => {
      console.error('Error posting comment:', error);
    },
  });
}

/**
 * Hook to delete a comment
 * Automatically invalidates the comments query to refresh the UI
 */
export function useDeleteCommentMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ commentId }: DeleteCommentParams) => deleteComment(commentId),
    onSuccess: (_, variables) => {
      // Invalidate the comments query for this specific blog to refresh the UI
      queryClient.invalidateQueries({ queryKey: ['comments', variables.blogId] });
      queryClient.invalidateQueries({ queryKey: ['commentCount', variables.blogId] });
    },
    onError: (error) => {
      console.error('Error deleting comment:', error);
    },
  });
}
