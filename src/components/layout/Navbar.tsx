import { Link } from "react-router";

import { ThemeToggle } from "../ThemeToggle";
import { Button } from "../ui/button";
import { useAuthStore } from "@/store/authStore";

export default function Navbar() {
  const { isAuthenticated, signout } = useAuthStore();

  const handleLogout = async () => {
    try {
      await signout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <header className="bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-between gap-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-900 dark:bg-gray-100 rounded-lg flex items-center justify-center">
                <span className="text-white dark:text-gray-900">🗿</span>
              </div>
              <Button variant="link">Blogify</Button>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link
                to="/blog"
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
              >
                <Button variant="ghost">Blog</Button>
              </Link>
              <Link
                to="/about"
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
              >
                <Button variant="ghost">About</Button>
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            {isAuthenticated ? (
              <>
                <Link to="/blogs/create">
                  <Button size="sm">Create</Button>
                </Link>
                <Link to="/dashboard">
                  <Button variant="ghost" size="sm">
                    Profile
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  Log Out
                </Button>
              </>
            ) : (
              <>
                <Link to="/sign-in">
                  <Button variant="ghost" size="sm">
                    Log In
                  </Button>
                </Link>
                <Link to="/sign-up">
                  <Button size="sm">Sign Up</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
