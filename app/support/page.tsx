import { HelpCircle, MessageCircle, Phone, Mail, Clock, Search, BookOpen, Users, Shield, FileText, ChevronRight, Send } from 'lucide-react'

const supportCategories = [
  {
    id: 1,
    name: 'Account & Security',
    description: 'Login issues, verification, password reset',
    icon: Shield,
    color: 'from-blue-500 to-cyan-600',
    articles: 24
  },
  {
    id: 2,
    name: 'Deposits & Withdrawals',
    description: 'Payment methods, transaction issues, limits',
    icon: MessageCircle,
    color: 'from-green-500 to-emerald-600',
    articles: 18
  },
  {
    id: 3,
    name: 'Games & Betting',
    description: 'Game rules, technical issues, betting limits',
    icon: BookOpen,
    color: 'from-purple-500 to-pink-600',
    articles: 32
  },
  {
    id: 4,
    name: 'Bonuses & Promotions',
    description: 'Bonus terms, wagering requirements, special offers',
    icon: Users,
    color: 'from-gold-primary to-gold-secondary',
    articles: 15
  }
]

const popularArticles = [
  {
    id: 1,
    title: 'How to verify your account',
    category: 'Account & Security',
    views: 1234,
    helpful: 89
  },
  {
    id: 2,
    title: 'Deposit methods and processing times',
    category: 'Deposits & Withdrawals',
    views: 987,
    helpful: 92
  },
  {
    id: 3,
    title: 'Understanding wagering requirements',
    category: 'Bonuses & Promotions',
    views: 876,
    helpful: 85
  },
  {
    id: 4,
    title: 'How to place a sports bet',
    category: 'Games & Betting',
    views: 765,
    helpful: 88
  }
]

const contactOptions = [
  {
    name: 'Live Chat',
    description: 'Instant support with our team',
    icon: MessageCircle,
    availability: '24/7',
    responseTime: 'Instant',
    color: 'from-green-500 to-emerald-600'
  },
  {
    name: 'Email Support',
    description: 'Detailed assistance via email',
    icon: Mail,
    availability: '24/7',
    responseTime: 'Within 2 hours',
    color: 'from-blue-500 to-cyan-600'
  },
  {
    name: 'Phone Support',
    description: 'Speak directly with our team',
    icon: Phone,
    availability: '9 AM - 11 PM EST',
    responseTime: 'Less than 5 minutes',
    color: 'from-purple-500 to-pink-600'
  }
]

const faqs = [
  {
    question: 'How do I create an account?',
    answer: 'Creating an account is simple! Click on the "Sign Up" button, fill in your personal details, verify your email, and you\'re ready to start playing.'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept credit/debit cards, bank transfers, e-wallets, and cryptocurrencies. All transactions are secure and processed quickly.'
  },
  {
    question: 'How long do withdrawals take?',
    answer: 'Withdrawal times vary by method: e-wallets are instant, cards take 1-3 business days, and bank transfers take 2-5 business days.'
  },
  {
    question: 'Is my personal information secure?',
    answer: 'Yes, we use industry-standard SSL encryption and follow strict data protection policies to keep your information safe.'
  }
]

export default function SupportPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-gold-secondary">
          Help & Support
        </h1>
        <p className="text-xl text-dark-muted max-w-2xl mx-auto">
          We&apos;re here to help you with any questions or issues you might have
        </p>
      </section>

      {/* Search Bar */}
      <section className="max-w-2xl mx-auto">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-dark-muted w-5 h-5" />
          <input
            type="text"
            placeholder="Search for help articles, FAQs, or topics..."
            className="w-full pl-12 pr-4 py-4 bg-dark-surface border border-dark-border rounded-xl text-dark-text placeholder-dark-muted focus:outline-none focus:border-gold-primary transition-colors"
          />
        </div>
      </section>

      {/* Quick Contact Options */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {contactOptions.map((option, index) => {
          const Icon = option.icon
          return (
            <div key={option.name} className="card hover:scale-105 transition-all duration-300 animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="text-center space-y-4">
                <div className={`w-16 h-16 bg-gradient-to-r ${option.color} rounded-full flex items-center justify-center mx-auto`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-dark-text">{option.name}</h3>
                  <p className="text-dark-muted text-sm mt-1">{option.description}</p>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-center space-x-2">
                    <Clock className="w-4 h-4 text-dark-muted" />
                    <span className="text-dark-muted">{option.availability}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <Send className="w-4 h-4 text-dark-muted" />
                    <span className="text-green-500">{option.responseTime}</span>
                  </div>
                </div>
                <button className="w-full btn-primary">
                  Contact {option.name.split(' ')[0]}
                </button>
              </div>
            </div>
          )
        })}
      </section>

      {/* Support Categories */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-dark-text">Browse by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {supportCategories.map((category) => {
            const Icon = category.icon
            return (
              <div key={category.id} className="card hover:border-gold-primary/50 transition-all duration-300 cursor-pointer group">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-dark-text group-hover:text-gold-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-dark-muted">{category.description}</p>
                    <div className="text-xs text-dark-muted mt-1">
                      {category.articles} articles
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-dark-muted group-hover:text-gold-primary transition-colors" />
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Popular Articles */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-dark-text">Popular Articles</h2>
        <div className="card">
          <div className="space-y-4">
            {popularArticles.map((article) => (
              <div key={article.id} className="flex items-center justify-between p-4 bg-dark-card rounded-lg hover:bg-dark-surface transition-colors cursor-pointer group">
                <div className="flex-1">
                  <h3 className="font-semibold text-dark-text group-hover:text-gold-primary transition-colors">
                    {article.title}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-dark-muted mt-1">
                    <span>{article.category}</span>
                    <span>•</span>
                    <span>{article.views} views</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-green-500">
                    {article.helpful}% helpful
                  </div>
                  <ChevronRight className="w-4 h-4 text-dark-muted group-hover:text-gold-primary transition-colors mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-dark-text">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="card">
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <HelpCircle className="w-5 h-5 text-gold-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-dark-text">{faq.question}</h3>
                    <p className="text-dark-muted mt-2">{faq.answer}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-dark-text">Send us a Message</h2>
        <div className="card">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-dark-text mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-dark-card border border-dark-border rounded-lg text-dark-text placeholder-dark-muted focus:outline-none focus:border-gold-primary transition-colors"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-text mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-dark-card border border-dark-border rounded-lg text-dark-text placeholder-dark-muted focus:outline-none focus:border-gold-primary transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">
                Subject
              </label>
              <select className="w-full px-4 py-3 bg-dark-card border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-gold-primary transition-colors">
                <option>Select a topic</option>
                <option>Account Issues</option>
                <option>Payment Problems</option>
                <option>Game Questions</option>
                <option>Bonus Inquiries</option>
                <option>Technical Support</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">
                Message
              </label>
              <textarea
                rows={6}
                className="w-full px-4 py-3 bg-dark-card border border-dark-border rounded-lg text-dark-text placeholder-dark-muted focus:outline-none focus:border-gold-primary transition-colors resize-none"
                placeholder="Describe your issue or question in detail..."
              />
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="urgent"
                className="w-4 h-4 text-gold-primary bg-dark-card border-dark-border rounded focus:ring-gold-primary"
              />
              <label htmlFor="urgent" className="text-sm text-dark-text">
                Mark as urgent
              </label>
            </div>

            <button type="submit" className="w-full btn-primary">
              <Send className="w-4 h-4 inline mr-2" />
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Support Stats */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card text-center">
          <div className="text-2xl font-bold text-gold-primary">24/7</div>
          <div className="text-sm text-dark-muted">Support Available</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-500">&lt; 2 min</div>
          <div className="text-sm text-dark-muted">Avg Response Time</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-500">98%</div>
          <div className="text-sm text-dark-muted">Satisfaction Rate</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-purple-500">50K+</div>
          <div className="text-sm text-dark-muted">Tickets Resolved</div>
        </div>
      </section>
    </div>
  )
}