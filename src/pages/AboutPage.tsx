import { Card } from '../../.vscode/project/components/ui/card';

export function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-gray-900 dark:text-gray-100 mb-6">About This Blog</h1>
      
      <Card className="p-8 mb-6">
        <h2 className="text-gray-900 dark:text-gray-100 mb-4">Our Mission</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Welcome to our blog! We're a community of developers and designers passionate about
          creating better web experiences. Our mission is to share knowledge, tutorials, and
          insights that help others grow in their craft.
        </p>
        <p className="text-gray-700 dark:text-gray-300">
          Whether you're just starting your journey in web development or you're a seasoned
          professional, we hope you'll find valuable content here.
        </p>
      </Card>

      <Card className="p-8 mb-6">
        <h2 className="text-gray-900 dark:text-gray-100 mb-4">What We Write About</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
          <li>Frontend development with React, TypeScript, and modern JavaScript</li>
          <li>CSS techniques and responsive design patterns</li>
          <li>Web accessibility and inclusive design</li>
          <li>Developer tools and productivity tips</li>
          <li>UI/UX design principles and best practices</li>
          <li>Code quality and team collaboration</li>
        </ul>
      </Card>

      <Card className="p-8">
        <h2 className="text-gray-900 dark:text-gray-100 mb-4">Join Our Community</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          We'd love to hear from you! Feel free to leave comments on our posts, share your
          own experiences, and connect with other members of the community.
        </p>
        <p className="text-gray-700 dark:text-gray-300">
          Have an idea for a post? Want to contribute? Reach out to any of our authors
          through their profile pages.
        </p>
      </Card>
    </main>
  );
}
