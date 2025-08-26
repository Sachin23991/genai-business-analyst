import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles, TrendingUp, Brain, Zap, BarChart3 } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  const floatingElements = [
    { icon: TrendingUp, position: { top: '20%', left: '8%' }, delay: 0 },
    { icon: Brain, position: { top: '25%', right: '10%' }, delay: 0.5 },
    { icon: BarChart3, position: { bottom: '30%', left: '6%' }, delay: 1 },
    { icon: Sparkles, position: { bottom: '25%', right: '8%' }, delay: 1.5 }
  ];

  return (
    <section className="hero-container">
      {/* Floating Elements */}
      {floatingElements.map(({ icon: Icon, position, delay }, index) => (
        <motion.div
          key={index}
          className="floating-element"
          style={position}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0.3, 0.7, 0.3], 
            scale: [0.8, 1.1, 0.8],
            y: [-10, 10, -10]
          }}
          transition={{
            delay,
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Icon size={28} />
        </motion.div>
      ))}

      {/* Main Content */}
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Announcement Badge */}
        <motion.div
          variants={itemVariants}
          className="announcement-badge"
          whileHover={{ scale: 1.05 }}
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="badge-icon" />
          </motion.div>
          <span>🚀 Improved Version: Now with AI-Powered Insights</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          variants={itemVariants}
          className="hero-title"
        >
          <span className="title-gradient">GenAI Business</span>
          <span className="title-dark">Analyst Pro</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="hero-subtitle"
        >
          Transform your business data into{' '}
          <span className="highlight-text">actionable insights</span>{' '}
          with our AI-powered analytics platform. Get{' '}
          <span className="highlight-text">real-time predictions</span>, automated reports, 
          and conversational analytics that speak your language.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="cta-buttons"
        >
          <motion.button
            className="btn-primary"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Start Free Trial</span>
            <ArrowRight size={18} />
          </motion.button>

          <motion.button
            className="btn-secondary"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="play-icon">
              <Play size={14} fill="currentColor" />
            </div>
            <span>Watch Demo</span>
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="stats-container"
        >
          {[
            { number: '10x', label: 'Faster Analysis', icon: TrendingUp },
            { number: '95%', label: 'Accuracy Rate', icon: Brain },
            { number: '1000+', label: 'Companies Trust Us', icon: BarChart3 },
            { number: '24/7', label: 'AI Assistant', icon: Zap }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="stat-item"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="stat-icon">
                <stat.icon size={20} />
              </div>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
