import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Search, FileText, Video, HelpCircle, ExternalLink, TrendingUp, X, Clock } from 'lucide-react';

interface Article {
  id: number;
  title: string;
  category: string;
  type: 'article' | 'video' | 'faq';
  description: string;
  readTime?: string;
  duration?: string;
  content: string[];
  takeaways: string[];
}

export default function KnowledgeBase() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  useEffect(() => {
    if (!selectedArticle) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedArticle(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedArticle]);

  const articles: Article[] = [
    {
      id: 1,
      title: 'Understanding Traffic Risk Scores',
      category: 'basics',
      type: 'article',
      description: 'Learn how TRAAP calculates and interprets traffic risk scores for accident prediction.',
      readTime: '5 min read',
      content: [
        'A traffic risk score is an estimate produced from the traffic and weather inputs available to the prediction model. It helps operators prioritize attention; it is not a guarantee that an accident will or will not happen.',
        'In the current dashboard, the displayed score is derived from the model confidence returned by the backend. A higher score means the model estimates greater risk for the supplied conditions.',
        'Use the score together with its context, such as traffic speed, traffic density, weather, and prediction time. Review high-risk areas first, then confirm conditions with trusted operational sources before taking action.',
      ],
      takeaways: [
        'Treat scores as decision support, not certainty.',
        'Compare the score with its traffic and weather inputs.',
        'The current project uses mock traffic and weather feeds.',
      ],
    },
    {
      id: 2,
      title: 'Setting Up WhatsApp Alerts',
      category: 'setup',
      type: 'video',
      description: 'Step-by-step guide to configure WhatsApp notifications for critical traffic alerts.',
      duration: '3:45',
      content: [
        'This tutorial overview describes how the project sends WhatsApp alerts. The backend uses Twilio to deliver messages, so a valid Twilio account and WhatsApp-enabled sender are required.',
        'Add the Twilio account SID, authentication token, WhatsApp sender number, and recipient number to the backend environment file. Keep these values private and do not commit real credentials.',
        'Start the backend after configuring the environment, then use the application’s test-alert action. Check the backend response and service logs if delivery fails.',
      ],
      takeaways: [
        'Configure the Twilio settings in the backend environment.',
        'Use the test-alert action to check setup.',
        'Never place account credentials in frontend code.',
      ],
    },
    {
      id: 3,
      title: 'Weather Impact on Traffic Safety',
      category: 'analysis',
      type: 'article',
      description: 'How weather conditions affect traffic patterns and accident probability.',
      readTime: '8 min read',
      content: [
        'Weather can change visibility, road grip, braking distance, and driver behavior. Rain may reduce traction and create standing water; fog limits sight distance; severe weather can disrupt traffic flow.',
        'The TRAAP prediction flow combines a weather condition with traffic inputs when requesting a model prediction. The returned estimate reflects the model and inputs; it should not be read as a measured causal effect of weather.',
        'For operational decisions, combine current weather observations with road closures, local advisories, and traffic reports. Avoid comparing scores across different conditions without considering the other inputs.',
      ],
      takeaways: [
        'Poor visibility and wet roads can increase driving risk.',
        'A model estimate is not proof of weather causation.',
        'Use trusted current observations for real-world response.',
      ],
    },
    {
      id: 4,
      title: 'Frequently Asked Questions',
      category: 'support',
      type: 'faq',
      description: 'Common questions about TRAAP features and troubleshooting.',
      readTime: '2 min read',
      content: [
        'Why are some values illustrative? Several overview pages use sample values for demonstration. The Accident Prediction page requests predictions from the local backend, whose traffic and weather endpoints are currently mock feeds.',
        'Why are predictions unavailable? Confirm that the Node backend is running on port 5000 and that its ML prediction service is available on port 5001. The prediction page displays an error and retry option if the request fails.',
        'Are risk scores guarantees? No. A prediction is an estimate from a model and supplied inputs. It cannot guarantee that an incident will or will not occur.',
      ],
      takeaways: [
        'Start the backend and ML service to load predictions.',
        'Sample dashboard figures are not live verified data.',
        'Use predictions as estimates, not guarantees.',
      ],
    },
    {
      id: 5,
      title: 'AI Prediction Model Overview',
      category: 'technical',
      type: 'article',
      description: 'Technical overview of the machine learning models used for accident prediction.',
      readTime: '12 min read',
      content: [
        'The backend prediction route gathers traffic and weather inputs, transforms them into model features, and sends those features to the Python ML service. The service loads the trained model and returns a risk classification and confidence value.',
        'The current feature set includes average speed, normalized traffic density, a numeric weather category, and the hour of day. The backend maps model output into a risk label and returns the input features with the prediction.',
        'The project currently supplies mock traffic and weather data to this flow. Model confidence and prediction accuracy are different concepts: confidence applies to a prediction, while accuracy requires comparison against labeled outcomes over an evaluation set.',
      ],
      takeaways: [
        'Inputs: speed, density, weather category, and hour.',
        'Node backend coordinates requests to the Python model service.',
        'Confidence is not the same as measured model accuracy.',
      ],
    },
    {
      id: 6,
      title: 'Dashboard Navigation Tutorial',
      category: 'basics',
      type: 'video',
      description: 'Complete walkthrough of the TRAAP dashboard and its features.',
      duration: '7:20',
      content: [
        'This tutorial overview walks through the main parts of the TRAAP dashboard. Use the sidebar to switch between Dashboard, Cities, Live Traffic, Accident Prediction, Weather Conditions, Alerts, Reports, and Knowledge Base.',
        'On the Dashboard, review the traffic risk summary, traffic analysis, risk zones, and weather cards. The Cities section supports searching, sorting, filtering, comparison, and city details.',
        'Use Accident Prediction to inspect model output and its inputs. Reports provides interactive sample analytics and report exports; check each page’s data notes to understand whether figures are illustrative or produced by a local service.',
      ],
      takeaways: [
        'Use the sidebar to move between project sections.',
        'City cards and charts provide drill-down interactions.',
        'Check data notes before interpreting displayed metrics.',
      ],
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
          <button
            type="button"
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            aria-haspopup="dialog"
            className="w-full rounded-xl border border-gray-100 bg-white p-6 text-left shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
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
          </button>
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-10 text-center text-sm text-gray-500">
          No resources match your search and category. Try changing your filters.
        </div>
      )}

      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/60 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedArticle(null);
            }}
          >
            <motion.article
              role="dialog"
              aria-modal="true"
              aria-labelledby="knowledge-article-title"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-gray-100 bg-white/95 p-6 backdrop-blur">
                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-purple-700">
                      {selectedArticle.category}
                    </span>
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                      {selectedArticle.type === 'video' ? 'Tutorial guide' : selectedArticle.type}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock size={13} aria-hidden="true" />
                      {selectedArticle.readTime || selectedArticle.duration}
                    </span>
                  </div>
                  <h3 id="knowledge-article-title" className="text-2xl font-bold text-gray-900">
                    {selectedArticle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{selectedArticle.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  aria-label="Close article"
                  className="shrink-0 rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6 p-6">
                <section aria-label="Article content" className="space-y-4">
                  {selectedArticle.content.map((paragraph, index) => (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 + index * 0.06, duration: 0.2 }}
                      className="text-sm leading-7 text-gray-700"
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </section>

                <section className="rounded-xl border border-purple-100 bg-purple-50/70 p-5">
                  <h4 className="mb-3 flex items-center gap-2 font-semibold text-gray-900">
                    <BookOpen size={17} className="text-purple-700" aria-hidden="true" />
                    Key takeaways
                  </h4>
                  <ul className="space-y-2">
                    {selectedArticle.takeaways.map((takeaway) => (
                      <li key={takeaway} className="flex gap-2 text-sm leading-relaxed text-gray-700">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-600" aria-hidden="true" />
                        {takeaway}
                      </li>
                    ))}
                  </ul>
                </section>

                <div className="flex justify-end border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(null)}
                    className="rounded-lg bg-purple-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-purple-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2"
                  >
                    Done reading
                  </button>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}