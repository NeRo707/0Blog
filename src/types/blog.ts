export interface Blog {
  $id: string;
  title: string;
  excerpt: string;
  content?: string; // Full blog content/body
  image: string;
  author: string;
  authorId: string; // Unique user ID from Appwrite Account
  date: string;
  category: string;
  readTime: string;
  commentCount?: number; // Optional comment count
}

export interface User {
  userId: string;
  name: string;
  email: string;
  createdAt: string;
  $id: string;
  $sequence?: number;
  $createdAt: string;
  $updatedAt: string;
  $permissions?: string[];
  $databaseId?: string;
  $collectionId?: string;
}

export interface BlogComment {
  $id: string;
  blogId: string;
  userId: string | User;
  commentText: string;
  parentCommentId?: string | null;
  $createdAt: string;
  $updatedAt: string;
}