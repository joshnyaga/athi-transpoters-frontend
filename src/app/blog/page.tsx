import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Read our latest articles about logistics and freight industry insights.',
};

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-navy mb-8 text-4xl font-bold">Blog</h1>
      <p className="text-grey text-lg">This page will contain blog posts and industry insights.</p>
    </div>
  );
}
