import React from 'react';
import BlogHero from '@/components/blog/BlogHero';
import FeaturedPost from '@/components/blog/FeaturedPost';
import BlogGrid from '@/components/blog/BentoGrid';

export const metadata = {
  title: "Blog & Actualités - Be Bright Bilingual Academy",
  description: "Suivez les dernières nouvelles et événements de notre communauté éducative.",
};

const BlogPage = () => {
  return (
    <main className="min-h-screen bg-white pb-24">
      {/* 1. Titre de page */}
      <BlogHero />
     

      {/* 3. Reste des articles (Mosaïque Bento) */}
      <BlogGrid />
      
    </main>
  );
};

export default BlogPage;