import React from 'react';
import { useDesignStore } from '../../store/useDesignStore';
import { 
  Star, Zap, Briefcase, Check, ArrowRight, Play, Shield, Sparkles, Users, TrendingUp
} from 'lucide-react';

import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

export default function LivePreview() {
  const { colors, typography, spacing, radius, shadows } = useDesignStore();
  
  const styles = {
    fontFamily: typography.bodyFont,
    color: colors.text,
    backgroundColor: colors.background
  };
  
  const headingStyle = {
    fontFamily: typography.headingFont,
    fontWeight: typography.weights.heading,
    letterSpacing: `${typography.letterSpacing}em`
  };
  
  return (
    <div style={styles} className="min-h-screen">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b" style={{ backgroundColor: colors.background, borderColor: colors.border }}>
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <span className="text-lg font-bold" style={headingStyle}>Logo</span>
          <div className="hidden md:flex items-center gap-6">
            {['Home', 'Features', 'Pricing', 'About'].map(item => (
              <a key={item} href="#" className="text-sm" style={{ color: colors.mutedText }}>{item}</a>
            ))}
          </div>
          <button 
            className="px-4 py-2 text-sm font-medium rounded text-white"
            style={{ backgroundColor: colors.primary, borderRadius: radius.medium }}
          >
            Get Started
          </button>
        </div>
      </nav>
      
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full text-white mb-4" style={{ backgroundColor: colors.accent, borderRadius: radius.full }}>
            <Sparkles size={12} /> Premium Design System
          </span>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4" style={headingStyle}>
            Build Better Products Faster
          </h1>
          <p className="text-lg mb-6" style={{ color: colors.mutedText }}>
            A complete design system generator that helps you create consistent, accessible, and beautiful interfaces.
          </p>
          <div className="flex flex-wrap gap-3">
            <button 
              className="px-6 py-3 text-sm font-semibold rounded text-white flex items-center gap-2"
              style={{ backgroundColor: colors.primary, borderRadius: radius.medium, boxShadow: shadows.soft }}
            >
              Start Building <ArrowRight size={16} />
            </button>
            <button 
              className="px-6 py-3 text-sm font-semibold rounded border flex items-center gap-2"
              style={{ borderColor: colors.border, color: colors.text, borderRadius: radius.medium }}
            >
              <Play size={16} /> Watch Demo
            </button>
          </div>
        </div>
        <div className="p-6 rounded-lg border" style={{ backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.large, boxShadow: shadows.medium }}>
          <div className="flex gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <div className="space-y-3">
            <div className="h-4 rounded w-3/4" style={{ backgroundColor: colors.border, borderRadius: radius.small }} />
            <div className="h-4 rounded w-1/2" style={{ backgroundColor: colors.border, borderRadius: radius.small }} />
            <div className="h-4 rounded w-2/3" style={{ backgroundColor: colors.border, borderRadius: radius.small }} />
            <div className="h-8 rounded w-32 mt-4" style={{ backgroundColor: colors.primary, borderRadius: radius.medium }} />
          </div>
        </div>
      </section>
      
      {/* Features */}
      <section className="border-t py-16" style={{ borderColor: colors.border, backgroundColor: colors.surface }}>
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12" style={headingStyle}>Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Zap, title: 'Fast', desc: 'Optimized for performance' },
              { icon: Shield, title: 'Secure', desc: 'Built with security in mind' },
              { icon: Users, title: 'Collaborative', desc: 'Work together seamlessly' },
              { icon: TrendingUp, title: 'Scalable', desc: 'Grows with your needs' }
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-lg border" style={{ backgroundColor: colors.background, borderColor: colors.border, borderRadius: radius.large, boxShadow: shadows.soft }}>
                <div className="w-10 h-10 rounded flex items-center justify-center mb-4 text-white" style={{ backgroundColor: colors.accent, borderRadius: radius.medium }}>
                  <feature.icon size={20} />
                </div>
                <h3 className="font-semibold mb-1" style={headingStyle}>{feature.title}</h3>
                <p className="text-sm" style={{ color: colors.mutedText }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Buttons Showcase */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold mb-6" style={headingStyle}>Buttons</h2>
        <div className="flex flex-wrap gap-4">
          <button className="px-5 py-2.5 text-sm font-medium rounded text-white" style={{ backgroundColor: colors.primary, borderRadius: radius.medium }}>
            Primary
          </button>
          <button className="px-5 py-2.5 text-sm font-medium rounded border" style={{ borderColor: colors.primary, color: colors.primary, borderRadius: radius.medium }}>
            Secondary
          </button>
          <button className="px-5 py-2.5 text-sm font-medium rounded border" style={{ borderColor: colors.border, color: colors.text, borderRadius: radius.medium }}>
            Outline
          </button>
          <button className="px-5 py-2.5 text-sm font-medium rounded" style={{ color: colors.primary, borderRadius: radius.medium }}>
            Ghost
          </button>
          <button className="px-5 py-2.5 text-sm font-medium rounded text-white" style={{ backgroundColor: colors.error, borderRadius: radius.medium }}>
            Danger
          </button>
        </div>
        
        <div className="flex flex-wrap gap-4 mt-4">
          <button className="px-4 py-2 text-xs font-medium rounded text-white" style={{ backgroundColor: colors.primary, borderRadius: radius.small }}>
            Small
          </button>
          <button className="px-6 py-3 text-sm font-medium rounded text-white" style={{ backgroundColor: colors.primary, borderRadius: radius.medium }}>
            Medium
          </button>
          <button className="px-8 py-4 text-base font-medium rounded text-white" style={{ backgroundColor: colors.primary, borderRadius: radius.large }}>
            Large
          </button>
        </div>
      </section>
      
      {/* Form Elements */}
      <section className="max-w-6xl mx-auto px-4 py-16 border-t" style={{ borderColor: colors.border }}>
        <h2 className="text-2xl font-bold mb-6" style={headingStyle}>Form Elements</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-2xl">
          <div>
            <label className="text-sm font-medium mb-1 block">Email</label>
            <input 
              type="email" 
              placeholder="Enter your email"
              className="w-full px-3 py-2 text-sm border rounded"
              style={{ borderColor: colors.border, backgroundColor: colors.background, color: colors.text, borderRadius: radius.medium }}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Select</label>
            <select 
              className="w-full px-3 py-2 text-sm border rounded"
              style={{ borderColor: colors.border, backgroundColor: colors.background, color: colors.text, borderRadius: radius.medium }}
            >
              <option>Select option</option>
              <option>Option 1</option>
              <option>Option 2</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" className="w-4 h-4" style={{ accentColor: colors.primary }} />
            <span className="text-sm">Remember me</span>
          </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2">
              <input type="radio" name="radio" className="w-4 h-4" style={{ accentColor: colors.primary }} />
              <span className="text-sm">Option A</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="radio" className="w-4 h-4" style={{ accentColor: colors.primary }} />
              <span className="text-sm">Option B</span>
            </label>
          </div>
        </div>
      </section>
      
      {/* Cards */}
      <section className="max-w-6xl mx-auto px-4 py-16 border-t" style={{ borderColor: colors.border }}>
        <h2 className="text-2xl font-bold mb-6" style={headingStyle}>Cards</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="p-6 rounded-lg border" style={{ backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.large, boxShadow: shadows.soft }}>
              <div className="w-12 h-12 rounded flex items-center justify-center mb-4 text-white" style={{ backgroundColor: colors.primary, borderRadius: radius.medium }}>
                <Briefcase size={20} />
              </div>
              <h3 className="font-semibold mb-2" style={headingStyle}>Card Title {i}</h3>
              <p className="text-sm" style={{ color: colors.mutedText }}>
                Card description with some sample text to demonstrate how content will look.
              </p>
            </div>
          ))}
        </div>
      </section>
      
      {/* Badges & Alerts */}
      <section className="max-w-6xl mx-auto px-4 py-16 border-t" style={{ borderColor: colors.border }}>
        <h2 className="text-2xl font-bold mb-6" style={headingStyle}>Badges & Alerts</h2>
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {['primary', 'secondary', 'accent', 'success', 'warning', 'error', 'info'].map(key => (
              <span 
                key={key}
                className="px-3 py-1 text-xs font-medium rounded-full text-white"
                style={{ backgroundColor: colors[key] || colors.primary, borderRadius: radius.full }}
              >
                {key}
              </span>
            ))}
          </div>
          <div className="space-y-3">
            {[
              { type: 'success', message: 'Success! Your changes have been saved.' },
              { type: 'warning', message: 'Warning: This action cannot be undone.' },
              { type: 'error', message: 'Error: Something went wrong.' },
              { type: 'info', message: 'Info: A new version is available.' }
            ].map((alert, i) => (
              <div 
                key={i}
                className="p-4 rounded-lg border flex items-center gap-3"
                style={{ 
                  backgroundColor: colors.surface, 
                  borderColor: colors[alert.type] || colors.primary,
                  borderRadius: radius.medium
                }}
              >
                <Check size={16} style={{ color: colors[alert.type] || colors.primary }} />
                <span className="text-sm">{alert.message}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Pricing */}
      <section className="border-t py-16" style={{ borderColor: colors.border, backgroundColor: colors.surface }}>
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12" style={headingStyle}>Pricing</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Starter', price: '$0', features: ['Basic features', 'Community support', '1 project'] },
              { name: 'Pro', price: '$29', features: ['Advanced features', 'Priority support', 'Unlimited projects'], popular: true },
              { name: 'Enterprise', price: 'Custom', features: ['All features', 'Dedicated support', 'SLA'] }
            ].map((plan, i) => (
              <div 
                key={i}
                className={`p-6 rounded-lg border ${plan.popular ? 'relative' : ''}`}
                style={{ 
                  backgroundColor: colors.background, 
                  borderColor: plan.popular ? colors.primary : colors.border,
                  borderRadius: radius.large,
                  boxShadow: plan.popular ? shadows.medium : shadows.soft
                }}
              >
                {plan.popular && (
                  <span 
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-xs font-bold rounded-full text-white"
                    style={{ backgroundColor: colors.primary, borderRadius: radius.full }}
                  >
                    POPULAR
                  </span>
                )}
                <h3 className="font-semibold mb-2" style={headingStyle}>{plan.name}</h3>
                <div className="text-3xl font-bold mb-4">{plan.price}</div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <Check size={14} style={{ color: colors.success }} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button 
                  className="w-full px-4 py-2 text-sm font-medium rounded text-white"
                  style={{ 
                    backgroundColor: plan.popular ? colors.primary : colors.text,
                    borderRadius: radius.medium
                  }}
                >
                  Choose Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12" style={headingStyle}>Testimonials</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[1, 2].map(i => (
            <div key={i} className="p-6 rounded-lg border" style={{ backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.large }}>
              <div className="flex items-center gap-2 mb-3">
                {[1,2,3,4,5].map(star => (
                  <Star key={star} size={14} style={{ color: colors.accent }} fill={colors.accent} />
                ))}
              </div>
              <p className="text-sm mb-4" style={{ color: colors.mutedText }}>
                "This is an amazing testimonial from a satisfied customer. The product exceeded our expectations."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: colors.primary, borderRadius: radius.full }}>
                  JD
                </div>
                <div>
                  <div className="text-sm font-medium">John Doe</div>
                  <div className="text-xs" style={{ color: colors.mutedText }}>CEO, Company</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Footer */}
      <footer className="border-t py-8" style={{ borderColor: colors.border, backgroundColor: colors.surface }}>
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-bold" style={headingStyle}>Logo</span>
          <p className="text-xs" style={{ color: colors.mutedText }}>© 2026 All rights reserved.</p>
          <div className="flex gap-4">
            <FaTwitter size={16} style={{ color: colors.mutedText }} />
            <FaGithub size={16} style={{ color: colors.mutedText }} />
            <FaLinkedin size={16} style={{ color: colors.mutedText }} />
          </div>
        </div>
      </footer>
    </div>
  );
}