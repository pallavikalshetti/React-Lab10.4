export type Post = {
  id: number;
  title: string;
  content: string;
  slug: string;
};

export const posts: Post[] = [
  {
    id: 1,
    title: 'Welcome to the Blog',
    content: 'Thanks for visiting our blog! Stay tuned for updates.',
    slug: 'welcome-to-the-blog',
  },
  {
    id: 2,
    title: 'Getting Started with React Router',
    content: 'React Router helps you navigate between pages in your React apps.',
    slug: 'getting-started-with-react-router',
  },
  {
    id: 3,
    title: 'Creating Dynamic Blog Pages',
    content: 'Learn how to use dynamic routes to display blog posts by slug.',
    slug: 'creating-dynamic-blog-pages',
  },
];