import React, { useState } from 'react';
import { BookOpen, Search, FileText, Video, HelpCircle, ExternalLink, TrendingUp } from 'lucide-react';

interface Article {
  id: number;
  title: string;
  category: string;
  type: 'article' | 'video' | 'faq';
  description: string;
  readTime?: string;
  duration?: string;
}

export default function KnowledgeBase() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const articles: Article[] = [
    {
      id: 1,
      title: 'Understanding Traffic Risk Scores',
      category: 'basics',
      type: 'article',
      description: 'Learn how TRAAP calculates and interprets traffic risk scores for accident prediction.',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Setting Up WhatsApp Alerts',
      category: 'setup',
      type: 'video',
      description: 'Step-by-step guide to configure WhatsApp notifications for critical traffic alerts.',
      duration: '3:45'
    },
    {
      id: 3,
      title: 'Weather Impact on Traffic Safety',
      category: 'analysis',
      type: 'article',
      description: 'How weather conditions affect traffic patterns and accident probability.',
      readTime: '8 min read'
    },
    {
      id: 4,
      title: 'Frequently Asked Questions',
      category: 'support',
      type: 'faq',
      description: 'Common questions about TRAAP features and troubleshooting.',
      readTime: '2 min read'
    },
    {
      id: 5,
      title: 'AI Prediction Model Overview',
      category: 'technical',
      type: 'article',
      description: 'Technical overview of the machine learning models used for accident prediction.',
      readTime: '12 min read'
    },
    {
      id: 6,
      title: 'Dashboard Navigation Tutorial',
      category: 'basics',
      type: 'video',
      description: 'Complete walkthrough of the TRAAP dashboard and its features.',
      duration: '7:20'
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'basics', label: 'Getting Started' },
    { value: 'setup', label: 'Setup & Configuration' },
    { value: 'analysis', label: 'Traffic Analysis' },
    { value: 'technical', label: 'Technical Docs' },
    { value: 'support', label: 'Support' }
  ];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video size={20} className="text-red-500" />;
      case 'faq': return <HelpCircle size={20} className="text-blue-500" />;
      default: return <FileText size={20} className="text-green-500" />;
    }
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <BookOpen size={32} className="text-purple-600" />
          <h2 className="text-3xl font-bold text-gray-900">Knowledge Base</h2>
        </div>
        <p className="text-gray-600">Documentation, tutorials, and support resources</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            {categories.map(category => (
              <option key={category.value} value={category.value}>{category.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <FileText size={20} className="text-blue-600" />
            <span className="text-sm font-medium text-gray-600">Total Articles</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{articles.length}</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <Video size={20} className="text-red-600" />
            <span className="text-sm font-medium text-gray-600">Video Tutorials</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{articles.filter(a => a.type === 'video').length}</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <HelpCircle size={20} className="text-green-600" />
            <span className="text-sm font-medium text-gray-600">FAQ Sections</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{articles.filter(a => a.type === 'faq').length}</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp size={20} className="text-purple-600" />
            <span className="text-sm font-medium text-gray-600">Categories</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{categories.length - 1}</p>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map((article) => (
          <div key={article.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 group cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                {getTypeIcon(article.type)}
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  {article.category}
                </span>
              </div>
              <ExternalLink size={16} className="text-gray-400 group-hover:text-purple-600 transition-colors" />
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
              {article.title}
            </h3>
            
            <p className="text-gray-600 text-sm mb-4 line-clamp-3">
              {article.description}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">
                {article.readTime || article.duration}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                article.type === 'video' ? 'bg-red-100 text-red-600' :
                article.type === 'faq' ? 'bg-blue-100 text-blue-600' :
                'bg-green-100 text-green-600'
              }`}>
                {article.type.toUpperCase()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}