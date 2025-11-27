export interface User {
  id: number;
  name: string;
  email: string;
  avatar: string;
  bio: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  authorId: number;
  authorName: string;
  authorAvatar: string;
  date: string;
  tags: string[];
  comments: Comment[];
}

export interface Comment {
  id: number;
  postId: number;
  authorName: string;
  authorAvatar: string;
  content: string;
  date: string;
}

export const users: User[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    bio: 'Frontend developer and tech writer. Passionate about creating beautiful and functional web experiences.',
  },
  {
    id: 2,
    name: 'Michael Chen',
    email: 'michael@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    bio: 'Full-stack developer with a focus on Node.js and React.',
  },
  {
    id: 3,
    name: 'Emma Davis',
    email: 'emma@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    bio: 'UX designer and occasional blogger. Love exploring design patterns.',
  },
];

export const posts: Post[] = [
  {
    id: 1,
    title: 'Getting Started with React Hooks',
    content: `React Hooks have revolutionized the way we write React components. In this comprehensive guide, we'll explore the most commonly used hooks and how they can simplify your code.

## What are Hooks?

Hooks are functions that let you "hook into" React state and lifecycle features from function components. They were introduced in React 16.8 and have since become the standard way of writing React components.

## useState

The useState hook is the most fundamental hook. It allows you to add state to functional components:

\`\`\`javascript
const [count, setCount] = useState(0);
\`\`\`

## useEffect

The useEffect hook lets you perform side effects in function components. It serves the same purpose as componentDidMount, componentDidUpdate, and componentWillUnmount combined.

\`\`\`javascript
useEffect(() => {
  document.title = \`You clicked \${count} times\`;
}, [count]);
\`\`\`

## Custom Hooks

One of the most powerful features is the ability to create your own hooks, allowing you to extract component logic into reusable functions.

Hooks have made React code more readable and easier to maintain. Start using them in your projects today!`,
    excerpt: 'Learn how React Hooks can transform your code and make your components more efficient and easier to understand.',
    authorId: 1,
    authorName: 'Sarah Johnson',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    date: '2025-11-05',
    tags: ['React', 'JavaScript', 'Hooks'],
    comments: [
      {
        id: 1,
        postId: 1,
        authorName: 'Michael Chen',
        authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
        content: 'Great overview! Hooks really have changed the game for React development.',
        date: '2025-11-06',
      },
      {
        id: 2,
        postId: 1,
        authorName: 'Emma Davis',
        authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
        content: 'Very helpful explanation of useEffect. I always get confused about the dependency array!',
        date: '2025-11-07',
      },
    ],
  },
  {
    id: 2,
    title: 'Building Accessible Web Applications',
    content: `Accessibility should be a priority in every web project. Here's a practical guide to making your applications usable by everyone.

## Why Accessibility Matters

Web accessibility ensures that people with disabilities can perceive, understand, navigate, and interact with the web. It's not just the right thing to do—it's also often a legal requirement.

## Key Principles

1. **Perceivable**: Information must be presentable to users in ways they can perceive
2. **Operable**: User interface components must be operable
3. **Understandable**: Information and operation must be understandable
4. **Robust**: Content must be robust enough for reliable interpretation

## Practical Tips

- Use semantic HTML elements
- Provide alt text for images
- Ensure keyboard navigation works
- Use sufficient color contrast
- Test with screen readers

Building accessible applications benefits everyone, not just users with disabilities. Start incorporating these practices today!`,
    excerpt: 'A comprehensive guide to building web applications that everyone can use, regardless of their abilities.',
    authorId: 2,
    authorName: 'Michael Chen',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    date: '2025-11-04',
    tags: ['Accessibility', 'Web Development', 'Best Practices'],
    comments: [
      {
        id: 3,
        postId: 2,
        authorName: 'Sarah Johnson',
        authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        content: 'This is so important! Every developer should read this.',
        date: '2025-11-05',
      },
    ],
  },
  {
    id: 3,
    title: 'Modern CSS Layout Techniques',
    content: `CSS has evolved tremendously over the years. Let's explore modern layout techniques that make building responsive designs easier than ever.

## CSS Grid

CSS Grid is a two-dimensional layout system that gives you complete control over both rows and columns. It's perfect for complex layouts:

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}
\`\`\`

## Flexbox

Flexbox is ideal for one-dimensional layouts. It's perfect for navigation bars, card layouts, and centering content:

\`\`\`css
.flex-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
\`\`\`

## Container Queries

The newest addition to CSS allows you to style elements based on the size of their container, not just the viewport. This is a game-changer for component-based design.

These tools make it easier than ever to create beautiful, responsive layouts. Experiment with them in your next project!`,
    excerpt: 'Discover the power of CSS Grid, Flexbox, and Container Queries for creating modern, responsive layouts.',
    authorId: 1,
    authorName: 'Sarah Johnson',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    date: '2025-11-03',
    tags: ['CSS', 'Layout', 'Design'],
    comments: [],
  },
  {
    id: 4,
    title: 'The Art of Code Review',
    content: `Code reviews are an essential part of software development. Here's how to make them more effective and constructive.

## Benefits of Code Reviews

- Catch bugs early
- Share knowledge across the team
- Maintain code quality
- Improve team collaboration

## Best Practices for Reviewers

1. Be respectful and constructive
2. Focus on the code, not the person
3. Explain why, not just what
4. Suggest alternatives when pointing out issues
5. Acknowledge good work

## Best Practices for Authors

1. Keep pull requests small and focused
2. Write clear descriptions
3. Respond to feedback promptly
4. Don't take criticism personally
5. Ask questions when feedback is unclear

## Tools and Automation

Use automated tools like linters and formatters to catch trivial issues, so reviewers can focus on logic and architecture.

Great code reviews lead to better code and stronger teams. Make them a priority in your workflow!`,
    excerpt: 'Learn how to conduct effective code reviews that improve code quality and team collaboration.',
    authorId: 2,
    authorName: 'Michael Chen',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    date: '2025-11-02',
    tags: ['Development', 'Best Practices', 'Team'],
    comments: [
      {
        id: 4,
        postId: 4,
        authorName: 'Emma Davis',
        authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
        content: 'Great tips! Code reviews can be intimidating but this makes them feel more approachable.',
        date: '2025-11-03',
      },
    ],
  },
  {
    id: 5,
    title: 'Introduction to TypeScript',
    content: `TypeScript has become increasingly popular in the JavaScript ecosystem. Let's explore why and how to get started.

## What is TypeScript?

TypeScript is a superset of JavaScript that adds static type checking. It helps catch errors during development rather than at runtime.

## Key Benefits

- **Type Safety**: Catch errors before they reach production
- **Better IDE Support**: Autocompletion and intelligent code suggestions
- **Self-Documenting Code**: Types serve as documentation
- **Refactoring Confidence**: Make changes with confidence

## Getting Started

\`\`\`bash
npm install -g typescript
tsc --init
\`\`\`

## Basic Types

\`\`\`typescript
let name: string = "Sarah";
let age: number = 28;
let isActive: boolean = true;
\`\`\`

## Interfaces

\`\`\`typescript
interface User {
  id: number;
  name: string;
  email: string;
}
\`\`\`

TypeScript might seem intimidating at first, but the benefits far outweigh the learning curve. Give it a try in your next project!`,
    excerpt: 'A beginner-friendly introduction to TypeScript and why it\'s become essential for modern JavaScript development.',
    authorId: 1,
    authorName: 'Sarah Johnson',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    date: '2025-11-01',
    tags: ['TypeScript', 'JavaScript', 'Tutorial'],
    comments: [],
  },
  {
    id: 6,
    title: 'Design Systems: A Practical Guide',
    content: `Design systems are crucial for maintaining consistency across large applications. Here's how to build and maintain one effectively.

## What is a Design System?

A design system is a collection of reusable components, guided by clear standards, that can be assembled together to build applications.

## Core Components

1. **Design Tokens**: Colors, typography, spacing
2. **Components**: Buttons, inputs, cards
3. **Patterns**: Common UI patterns and layouts
4. **Guidelines**: Usage instructions and best practices

## Building Your System

Start small with the most commonly used components. Document everything clearly and make it easy for team members to contribute.

## Tools to Consider

- Storybook for component documentation
- Figma for design collaboration
- CSS-in-JS or utility frameworks like Tailwind

## Maintenance

A design system is never "done." Regular updates and community involvement are key to its success.

Design systems improve consistency, speed up development, and create a shared language between designers and developers.`,
    excerpt: 'Everything you need to know about creating and maintaining a design system for your team.',
    authorId: 3,
    authorName: 'Emma Davis',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    date: '2025-10-31',
    tags: ['Design', 'UI/UX', 'Systems'],
    comments: [
      {
        id: 5,
        postId: 6,
        authorName: 'Sarah Johnson',
        authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        content: 'Love this! We just started building our design system at work.',
        date: '2025-11-01',
      },
      {
        id: 6,
        postId: 6,
        authorName: 'Michael Chen',
        authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
        content: 'Storybook has been a game-changer for us. Highly recommend it!',
        date: '2025-11-02',
      },
    ],
  },
];
