import { useQuery } from '@tanstack/react-query';
import { fetchBlogById, fetchBlogs, fetchBlogsByCategory, fetchCommentsByBlogId, fetchCommentCountByBlogId, searchBlogs } from '../services/blogService';
import type { Blog, BlogComment } from '../types/blog';

/**
 * Hook to fetch all blogs
 * Public access - no authentication required
 */
export const useBlogs = () => {
  return useQuery<Blog[]>({
    queryKey: ['blogs'],
    queryFn: fetchBlogs,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
  });
};

/**
 * Hook to fetch blogs by category
 * Public access - no authentication required
 */
export const useBlogsByCategory = (category: string | null) => {
  return useQuery<Blog[]>({
    queryKey: ['blogs', 'category', category],
    queryFn: () => fetchBlogsByCategory(category || ''),
    enabled: category !== null,
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });
};

/**
 * Hook to search blogs
 * Public access - no authentication required
 */
export const useSearchBlogs = (query: string | null) => {
  return useQuery<Blog[]>({
    queryKey: ['blogs', 'search', query],
    queryFn: () => searchBlogs(query || ''),
    enabled: query !== null && query.length > 0,
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });
};


export const useBlog = (id: string | null) => {
  return useQuery<Blog>({
    queryKey: ['blog', id],
    queryFn: () => fetchBlogById(id as string),
    enabled: id !== null,
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });
}

export const useCommentsByBlogId = (blogId: string | null) => {
  return useQuery<BlogComment[]>({
    queryKey: ['comments', blogId],
    queryFn: () => fetchCommentsByBlogId(blogId as string),
    enabled: blogId !== null,
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });
}

export const useCommentCountByBlogId = (blogId: string | null) => {
  return useQuery<number>({
    queryKey: ['commentCount', blogId],
    queryFn: () => fetchCommentCountByBlogId(blogId as string),
    enabled: blogId !== null,
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });
}