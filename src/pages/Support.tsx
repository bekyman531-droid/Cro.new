import { useState } from 'react';

const Support = () => {
  const [activeTab, setActiveTab] = useState<'chat' | 'faq' | 'ticket'>('chat');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello! How can I help you today?', sender: 'agent', time: '10:30 AM' },
  ]);

  const faqs = [
    {
      question: 'How do I deposit funds?',
      answer: 'Go to Wallet > Deposit, select your payment method, and follow the instructions. Minimum deposit is $10.',
    },
    {
      question: 'How long do withdrawals take?',
      answer: 'Withdrawals are processed within 24-48 hours. The actual transfer time depends on your payment method.',
    },
    {
      question: 'How do I verify my account?',
      answer: 'Go to Profile > KYC and upload your ID document. Verification usually takes 24 hours.',
    },
    {
      question: 'What is the minimum bet?',
      answer: 'Minimum bet varies by game but is typically $1 for most games.',
    },
    {
      question: 'Are bonuses withdrawable?',
      answer: 'Bonuses must meet wagering requirements before withdrawal. Check the specific bonus terms.',
    },
    {
      question: 'How do I use a promo code?',
      answer: 'Enter the promo code in the Wallet section or during deposit to claim your bonus.',
    },
  ];

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const sendMessage = () => {
    if (message.trim()) {
      setMessages([
        ...messages,
        { id: messages.length + 1, text: message, sender: 'user', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      ]);
      setMessage('');
      
      setTimeout(() => {
        setMessages(prev => [
          ...prev,
          {
            id: prev.length + 1,
            text: 'Thank you for your message. An agent will respond shortly.',
            sender: 'agent',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          },
        ]);
      }, 1000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-dark-card rounded-xl p-6 border border-gold/20">
        <h1 className="text-3xl font-bold text-white mb-2">💬 Support Center</h1>
        <p className="text-gray-400">We're here to help 24/7</p>
      </div>

      <div className="bg-dark-card rounded-xl border border-gold/20 overflow-hidden">
        <div className="flex border-b border-gold/20">
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex-1 px-6 py-4 font-semibold transition-colors ${
              activeTab === 'chat'
                ? 'bg-gold text-dark-bg'
                : 'text-gray-400 hover:text-white hover:bg-dark-hover'
            }`}
          >
            💬 Live Chat
          </button>
          <button
            onClick={() => setActiveTab('faq')}
            className={`flex-1 px-6 py-4 font-semibold transition-colors ${
              activeTab === 'faq'
                ? 'bg-gold text-dark-bg'
                : 'text-gray-400 hover:text-white hover:bg-dark-hover'
            }`}
          >
            ❓ FAQ
          </button>
          <button
            onClick={() => setActiveTab('ticket')}
            className={`flex-1 px-6 py-4 font-semibold transition-colors ${
              activeTab === 'ticket'
                ? 'bg-gold text-dark-bg'
                : 'text-gray-400 hover:text-white hover:bg-dark-hover'
            }`}
          >
            🎫 Submit Ticket
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'chat' && (
            <div className="animate-fadeIn">
              <div className="bg-dark-hover rounded-lg p-4 mb-4 h-96 overflow-y-auto space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-3 rounded-lg ${
                        msg.sender === 'user'
                          ? 'bg-gold text-dark-bg'
                          : 'bg-dark-card border border-gold/20 text-white'
                      }`}
                    >
                      <p className="mb-1">{msg.text}</p>
                      <p className="text-xs opacity-70">{msg.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                />
                <button
                  onClick={sendMessage}
                  className="px-6 py-3 bg-gold text-dark-bg font-bold rounded-lg hover:bg-gold-dark transition-colors"
                >
                  Send
                </button>
              </div>

              <div className="mt-4 flex items-center gap-2 text-sm text-gray-400">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Average response time: 2 minutes
              </div>
            </div>
          )}

          {activeTab === 'faq' && (
            <div className="space-y-3 animate-fadeIn">
              <div className="mb-6">
                <input
                  type="text"
                  placeholder="Search FAQs..."
                  className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                />
              </div>

              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-dark-hover rounded-lg border border-gold/20 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-6 py-4 flex justify-between items-center hover:bg-dark-hover/80 transition-colors"
                  >
                    <span className="font-semibold text-white text-left">{faq.question}</span>
                    <span className="text-gold text-xl">
                      {openFaq === index ? '−' : '+'}
                    </span>
                  </button>
                  {openFaq === index && (
                    <div className="px-6 py-4 border-t border-gold/20 text-gray-400 animate-fadeIn">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'ticket' && (
            <div className="space-y-4 animate-fadeIn">
              <div>
                <label className="block text-white font-semibold mb-2">Subject</label>
                <input
                  type="text"
                  placeholder="Brief description of your issue"
                  className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Category</label>
                <select className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold">
                  <option>Select a category</option>
                  <option>Account Issues</option>
                  <option>Deposit/Withdrawal</option>
                  <option>Betting Issues</option>
                  <option>Technical Support</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Priority</label>
                <select className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold">
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Urgent</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Description</label>
                <textarea
                  rows={6}
                  placeholder="Please describe your issue in detail..."
                  className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold resize-none"
                ></textarea>
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Attachments (Optional)</label>
                <input
                  type="file"
                  multiple
                  className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                />
              </div>

              <button className="w-full bg-gold text-dark-bg font-bold py-3 rounded-lg hover:bg-gold-dark transition-colors">
                Submit Ticket
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-dark-card p-6 rounded-xl border border-gold/20 text-center">
          <div className="text-4xl mb-3">📧</div>
          <h3 className="font-bold text-white mb-2">Email Support</h3>
          <p className="text-sm text-gray-400 mb-3">support@betgold.com</p>
          <a href="mailto:support@betgold.com" className="text-gold hover:text-gold-light text-sm">
            Send Email
          </a>
        </div>

        <div className="bg-dark-card p-6 rounded-xl border border-gold/20 text-center">
          <div className="text-4xl mb-3">📱</div>
          <h3 className="font-bold text-white mb-2">Phone Support</h3>
          <p className="text-sm text-gray-400 mb-3">+1 (800) 123-4567</p>
          <a href="tel:+18001234567" className="text-gold hover:text-gold-light text-sm">
            Call Now
          </a>
        </div>

        <div className="bg-dark-card p-6 rounded-xl border border-gold/20 text-center">
          <div className="text-4xl mb-3">⏰</div>
          <h3 className="font-bold text-white mb-2">Support Hours</h3>
          <p className="text-sm text-gray-400">24/7 Live Support</p>
          <p className="text-sm text-gold mt-2">Always Available</p>
        </div>
      </div>
    </div>
  );
};

export default Support;
