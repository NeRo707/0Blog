import { Card } from "../components/ui/card";
import { Avatar, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import {
  PenSquare,
  Users,
  Sparkles,
  BookOpen,
  Heart,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { useBlogs } from "@/hooks/useBlogs";

export function LandingPage() {
  const { data: posts = [], isPending, isError, error } = useBlogs();

  const featuredPosts = posts.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 py-20 md:py-32 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Welcome to Blogify</span>
          </div>

          <h1 className="text-gray-900 dark:text-gray-100 mb-6">
            Share Your Stories with the World
          </h1>

          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto text-lg">
            Create, read, and connect through blogs. A minimal platform for
            writers and readers to share knowledge and inspiration.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/create">
              <Button size="lg" className="gap-2">
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/blog">
              <Button size="lg" variant="outline" className="gap-2">
                Explore Blogs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white dark:bg-gray-950">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 dark:text-gray-100 mb-4">
              Why Choose Blogify?
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Everything you need to share your voice
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow border-2">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <PenSquare className="w-7 h-7 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-gray-900 dark:text-gray-100 mb-2">
                Write & Publish
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Create beautiful posts with our simple editor
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow border-2">
              <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-7 h-7 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-gray-900 dark:text-gray-100 mb-2">
                Discover Content
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Find inspiring stories from talented writers
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow border-2">
              <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-gray-900 dark:text-gray-100 mb-2">
                Follow & Engage
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Connect with writers and join discussions
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow border-2">
              <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-7 h-7 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="text-gray-900 dark:text-gray-100 mb-2">
                Grow Your Reach
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Build your audience and make an impact
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Posts Preview Section */}
      <section className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-gray-900 dark:text-gray-100 mb-2">
                Popular Stories
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Discover what the community is reading
              </p>
            </div>
            <Link to="/blog">
              <Button variant="outline" className="gap-2">
                View All
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {
              isPending && <p>Loading popular stories...</p>
            }
            {
              isError && <p className="text-red-600">Error: {error.message}</p>
            }
            {featuredPosts.map((post) => (
              <Card
                key={post.$id}
                className="p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-wrap gap-2 mb-4">
                    <Badge key={post.$id} variant="secondary">
                      {post.category}
                    </Badge>
                </div>

                <Link to={`/blog/${post.$id}`}>
                  <h3 className="text-gray-900 dark:text-gray-100 mb-3 hover:text-gray-700 dark:hover:text-gray-300">
                    {post.title}
                  </h3>
                </Link>

                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-2 pt-4 border-t border-gray-200 dark:border-gray-800">
                  <Avatar className="w-8 h-8">
                    <AvatarImage
                      src={"https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"}
                      alt={post.author}
                    />
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-gray-900 dark:text-gray-100">
                      {post.author}
                    </p>
                  </div>
                  {post.commentCount && post.commentCount > 0 && (
                    <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                      <Heart className="w-4 h-4" />
                      <span>{post.commentCount}</span>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-white dark:bg-gray-950">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-gray-900 dark:text-gray-100 mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Join thousands of writers and readers. Share your stories, discover
            new perspectives, and be part of our growing community.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/create">
              <Button size="lg" className="gap-2">
                <PenSquare className="w-5 h-5" />
                Start Writing
              </Button>
            </Link>
            <Link to="/blog">
              <Button size="lg" variant="outline">
                Browse Stories
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
