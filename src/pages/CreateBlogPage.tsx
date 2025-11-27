import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import { databases, storage } from '../lib/appwrite';
import { APPWRITE_CONFIG } from '../config/constants';
import { ID } from 'appwrite';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';

const CATEGORIES = ['React', 'TypeScript', 'JavaScript', 'Design', 'Backend', 'CSS', 'Performance', 'AI/ML'];

export default function CreateBlogPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState('');

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const formData = new FormData(e.currentTarget);
      const title = formData.get('title') as string;
      const excerpt = formData.get('excerpt') as string;
      const content = formData.get('content') as string;
      const category = formData.get('category') as string;
      const readTime = formData.get('readTime') as string;

      // Validate
      if (!title || !excerpt || !content) {
        setError('Please fill in all required fields');
        setIsSubmitting(false);
        return;
      }

      if (!imageFile) {
        setError('Please select an image');
        setIsSubmitting(false);
        return;
      }

      // Upload image
      const uploadedFile = await storage.createFile(
        APPWRITE_CONFIG.bucketId,
        ID.unique(),
        imageFile
      );

      const imageUrl = storage.getFileView(APPWRITE_CONFIG.bucketId, uploadedFile.$id).toString();

      // Create blog
      await databases.createDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.blogsCollectionId,
        ID.unique(),
        {
          title,
          excerpt,
          content,
          category,
          readTime,
          image: imageUrl,
          author: user?.name || 'Anonymous',
          authorId: user?.id || '',
          date: new Date().toISOString().split('T')[0],
        }
      );

      alert('Blog created successfully!');
      navigate('/blogs');
    } catch (err) {
      console.error('Error creating blog:', err);
      setError(err instanceof Error ? err.message : 'Failed to create blog');
      setIsSubmitting(false);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Create New Blog Post
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Share your thoughts and ideas with the world
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Card className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Blog Title *</Label>
            <Input
              id="title"
              name="title"
              placeholder="Enter your blog title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="excerpt">Excerpt *</Label>
            <Textarea
              id="excerpt"
              name="excerpt"
              placeholder="Brief description of your blog"
              rows={3}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <select
                id="category"
                name="category"
                defaultValue="React"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="readTime">Read Time</Label>
              <Input
                id="readTime"
                name="readTime"
                placeholder="e.g., 5 min read"
                defaultValue="5 min read"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Blog Content *</Label>
            <Textarea
              id="content"
              name="content"
              placeholder="Write the full content of your blog post here..."
              rows={12}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="image">Blog Image *</Label>
            <Input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              required
            />
            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview"
                className="mt-4 w-full max-h-64 object-cover rounded-lg"
              />
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Publishing...' : 'Publish Blog'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/blogs')}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </main>
  );
}
