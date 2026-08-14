import React, { useState } from 'react';
import { GUIDE_ARTICLES } from '../data/travelData';
import { GuideArticle, PageView } from '../types';
import { 
  BookOpen, 
  Sun, 
  CreditCard, 
  Shield, 
  Utensils, 
  CheckSquare, 
  ArrowRight, 
  Sparkles, 
  Compass, 
  CheckCircle2 
} from 'lucide-react';

interface TravelGuideViewProps {
  onNavigate: (page: PageView) => void;
}

export const TravelGuideView: React.FC<TravelGuideViewProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Seasons & Weather',
    'Visa & Entry',
    'Culture & Etiquette',
    'Food & Tea',
    'Packing & Essentials'
  ];

  const filteredArticles = selectedCategory === 'All'
    ? GUIDE_ARTICLES
    : GUIDE_ARTICLES.filter((a) => a.category === selectedCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sun': return <Sun className="w-5 h-5 text-[#D99B35]" />;
      case 'CreditCard': return <CreditCard className="w-5 h-5 text-[#0A2F24]" />;
      case 'Shield': return <Shield className="w-5 h-5 text-emerald-700" />;
      case 'Utensils': return <Utensils className="w-5 h-5 text-[#D99B35]" />;
      case 'CheckSquare': return <CheckSquare className="w-5 h-5 text-[#0A2F24]" />;
      default: return <Compass className="w-5 h-5 text-[#0A2F24]" />;
    }
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Header Banner */}
      <div className="relative rounded-3xl overflow-hidden min-h-[300px] sm:min-h-[360px] flex items-center justify-center -mt-4 text-center px-4 sm:px-6">
        <img
          src="https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=2000&q=80"
          alt="Galle Fort Lighthouse Sri Lanka"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/30" />
        <div className="absolute inset-0 bg-[#0A2F24]/30 mix-blend-multiply" />

        <div className="relative z-10 max-w-3xl space-y-3 text-white">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#D99B35] text-[#0A2F24]">
            Essential Travel Knowledge
          </span>
          <h1 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
            Sri Lanka Travel Guide
          </h1>
          <p className="text-stone-200 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Insider advice on monsoon seasons, visa requirements, cultural customs, culinary traditions, and packing tips.
          </p>
        </div>
      </div>

      {/* Category Pills */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start sm:justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                selectedCategory === cat
                  ? 'bg-[#0A2F24] text-white border-[#0A2F24] shadow-xs'
                  : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center">
                    {getIcon(article.icon)}
                  </div>
                  <span className="text-[11px] font-bold tracking-wider uppercase text-[#D99B35] bg-[#D99B35]/10 px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                </div>

                <h3 className="font-serif-display text-2xl font-bold text-[#0A2F24]">
                  {article.title}
                </h3>

                <p className="text-xs text-stone-600 italic leading-relaxed border-l-2 border-[#D99B35] pl-3">
                  {article.summary}
                </p>

                <div className="space-y-2 text-xs text-stone-700">
                  {article.content.map((paragraph, idx) => (
                    <p key={idx} className="leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Practical Tips Box */}
              <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200/80 space-y-2 text-xs">
                <span className="font-bold text-stone-900 block text-[11px] uppercase tracking-wider">
                  Curator Insider Tips:
                </span>
                <div className="space-y-1.5 text-stone-600">
                  {article.tips.map((tip, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Guide CTA Bottom Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0A2F24] rounded-3xl p-8 sm:p-10 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="font-serif-display text-2xl sm:text-3xl font-bold">
              Ready to embark on your Ceylon voyage?
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 max-w-lg">
              Let our team of local travel experts design your custom private journey with 24/7 concierge support.
            </p>
          </div>
          <button
            onClick={() => onNavigate('plan')}
            className="bg-[#D99B35] hover:bg-[#C88D2B] text-[#0A2F24] font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-md shrink-0 flex items-center gap-2 cursor-pointer"
          >
            <span>Plan Your Trip</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
