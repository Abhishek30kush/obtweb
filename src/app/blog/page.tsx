'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  readTime: number;
  image: string;
  tags: string[];
}

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Mock blog posts data
    const mockPosts: BlogPost[] = [
      {
        id: '1',
        title: 'Understanding BMI: Your Guide to Healthy Weight Management',
        excerpt: 'Learn what BMI really means and how to use it as part of your overall health assessment. Discover the limitations and benefits of this common health metric.',
        author: 'Dr. Sarah Wilson',
        date: '2024-01-15',
        category: 'Weight Management',
        readTime: 5,
        image: '/blog/bmi-guide.jpg',
        tags: ['BMI', 'Weight Loss', 'Health Metrics']
      },
      {
        id: '2',
        title: 'Diabetes Management: Latest Research and Treatment Options',
        excerpt: 'Stay updated with the most recent advances in diabetes care. From new medications to lifestyle interventions, learn what works best for managing this condition.',
        author: 'Dr. Michael Chen',
        date: '2024-01-12',
        category: 'Diabetes',
        readTime: 7,
        image: '/blog/diabetes-research.jpg',
        tags: ['Diabetes', 'Research', 'Treatment']
      },
      {
        id: '3',
        title: 'The Mediterranean Diet: Science-Backed Benefits for Heart Health',
        excerpt: 'Explore why the Mediterranean diet is consistently ranked as one of the healthiest eating patterns. Learn how to incorporate these principles into your daily meals.',
        author: 'Nutrition Team',
        date: '2024-01-10',
        category: 'Nutrition',
        readTime: 6,
        image: '/blog/mediterranean-diet.jpg',
        tags: ['Mediterranean Diet', 'Heart Health', 'Nutrition']
      },
      {
        id: '4',
        title: 'Stress Management Techniques for Better Metabolic Health',
        excerpt: 'Discover how chronic stress affects your metabolism and blood sugar levels. Learn practical techniques to reduce stress and improve your overall health.',
        author: 'Dr. Emily Rodriguez',
        date: '2024-01-08',
        category: 'Mental Health',
        readTime: 4,
        image: '/blog/stress-management.jpg',
        tags: ['Stress', 'Mental Health', 'Metabolism']
      },
      {
        id: '5',
        title: 'Intermittent Fasting: Does It Really Work for Weight Loss?',
        excerpt: 'Examine the scientific evidence behind intermittent fasting. Learn about different fasting protocols and whether they might be right for your health goals.',
        author: 'Dr. James Park',
        date: '2024-01-05',
        category: 'Weight Management',
        readTime: 8,
        image: '/blog/intermittent-fasting.jpg',
        tags: ['Intermittent Fasting', 'Weight Loss', 'Research']
      },
      {
        id: '6',
        title: 'Sleep and Diabetes: The Critical Connection',
        excerpt: 'Understand how sleep quality affects blood sugar control and diabetes management. Get practical tips for improving your sleep hygiene.',
        author: 'Sleep Specialist Team',
        date: '2024-01-03',
        category: 'Diabetes',
        readTime: 5,
        image: '/blog/sleep-diabetes.jpg',
        tags: ['Sleep', 'Diabetes', 'Blood Sugar']
      }
    ];

    setPosts(mockPosts);
    setFilteredPosts(mockPosts);
  }, []);

  useEffect(() => {
    filterPosts();
  }, [posts, selectedCategory, searchTerm]);

  const filterPosts = () => {
    let filtered = posts;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(post => post.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    setFilteredPosts(filtered);
  };

  const categories = ['all', ...Array.from(new Set(posts.map(post => post.category)))];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-poppins font-bold text-gray-900 sm:text-5xl">
              Health Blog
            </h1>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
              Expert insights, research updates, and practical advice for your health journey.
              Stay informed with the latest in wellness and medical science.
            </p>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Search */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-700">Category:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Blog Posts */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-lg shadow-sm border overflow-hidden hover:shadow-md transition-shadow">
                {/* Post Image */}
                <div className="aspect-w-16 aspect-h-9 bg-gray-200 flex items-center justify-center">
                  <div className="text-4xl text-gray-400">📰</div>
                </div>

                {/* Post Content */}
                <div className="p-6">
                  {/* Category Badge */}
                  <div className="mb-3">
                    <span className="inline-block bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium">
                      {post.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-xl font-poppins font-bold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Meta Information */}
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>{post.author}</span>
                    <span>{post.readTime} min read</span>
                  </div>

                  {/* Date */}
                  <div className="text-sm text-gray-500 mb-4">
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Read More Link */}
                  <Link
                    href={`/blog/${post.id}`}
                    className="text-red-600 hover:text-red-700 font-medium text-sm"
                  >
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Newsletter Signup */}
      <div className="bg-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h2 className="text-2xl font-poppins font-bold text-white mb-4">
              Stay Updated with Health Insights
            </h2>
            <p className="text-red-100 mb-6 max-w-2xl mx-auto">
              Get the latest health articles, research updates, and wellness tips delivered to your inbox.
            </p>
            <div className="max-w-md mx-auto flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg border-0 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-red-600"
              />
              <button className="bg-white text-red-600 px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-poppins font-bold text-gray-900">
            Explore Topics
          </h2>
          <p className="mt-2 text-gray-600">
            Dive deeper into specific health topics
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'Weight Management', count: 12, icon: '⚖️' },
            { name: 'Diabetes', count: 8, icon: '🩸' },
            { name: 'Nutrition', count: 15, icon: '🥗' },
            { name: 'Mental Health', count: 6, icon: '🧠' },
            { name: 'Exercise', count: 10, icon: '🏃‍♂️' },
            { name: 'Heart Health', count: 7, icon: '❤️' },
            { name: 'Sleep', count: 5, icon: '😴' },
            { name: 'Research', count: 9, icon: '🔬' },
          ].map((category) => (
            <div
              key={category.name}
              className="bg-white rounded-lg shadow-sm border p-6 text-center hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedCategory(category.name)}
            >
              <div className="text-3xl mb-3">{category.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
              <p className="text-sm text-gray-600">{category.count} articles</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
