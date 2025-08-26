import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, TrendingUp, Brain, MessageSquare } from 'lucide-react';
import './ScrollFeatures.css';

const FeatureCard = ({ feature, index, scrollYProgress }) => {
  const y = useTransform(scrollYProgress, [index * 0.2, (index + 1) * 0.2], [50, 0]);
  const opacity = useTransform(scrollYProgress, [index * 0.2, (index + 1) * 0.2], [0, 1]);

  return (
    <motion.div
      className={`feature-card ${feature.reverse ? 'reverse' : ''}`}
      style={{ y, opacity }}
    >
      {/* Text Content */}
      <motion.div 
        className="feature-text"
        initial={{ opacity: 0, x: feature.reverse ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        {/* Icon */}
        <motion.div 
          className={`feature-icon ${feature.gradient}`}
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ duration: 0.3 }}
        >
          <feature.icon className="icon" />
        </motion.div>

        {/* Title */}
        <motion.h3 
          className="feature-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {feature.title}
        </motion.h3>

        {/* Description */}
        <motion.p 
          className="feature-description"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {feature.description}
        </motion.p>

        {/* CTA Button */}
        <motion.button
          className={`feature-button ${feature.gradient}`}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
        >
          Learn More
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowRight size={20} />
          </motion.div>
        </motion.button>
      </motion.div>

      {/* Image */}
      <motion.div 
        className="feature-image-container"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        viewport={{ once: true }}
      >
        <motion.div 
          className="feature-image-card"
          whileHover={{ y: -10, scale: 1.02 }}
          transition={{ duration: 0.4 }}
        >
          {/* Image - NO GRADIENT OVERLAY */}
          <img 
            src={feature.imageUrl}
            alt={feature.title}
            className="feature-image"
          />
          
          {/* Animated Border - Only on border, not covering image */}
          <div className={`animated-border ${feature.gradient}`}></div>
        </motion.div>

        {/* Floating Elements */}
        <motion.div 
          className={`floating-element top-right ${feature.gradient}`}
          animate={{ 
            y: [0, -10, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className={`floating-element bottom-left ${feature.gradient}`}
          animate={{ 
            y: [0, 10, 0],
            rotate: [0, -180, -360]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </motion.div>
    </motion.div>
  );
};

const ScrollFeatures = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const features = [
    {
      id: 1,
      title: "Predictive Analytics & Real-Time Insights",
      description: "Transform your raw business data into powerful predictions. Our AI analyzes sales patterns, forecasts future trends, and identifies growth opportunities before they happen. Watch your revenue projections become reality with 95% accuracy.",
      imageUrl: "https://res.cloudinary.com/db48wri4p/image/upload/v1756227742/Gemini_Generated_Image_h4np09h4np09h4np_iuxgaf.png",
      reverse: false,
      icon: TrendingUp,
      gradient: "blue-purple"
    },
    {
      id: 2,
      title: "Multi-Device Analytics Dashboard",
      description: "Access your business insights anywhere, anytime. Our responsive dashboard adapts perfectly to desktop, tablet, and mobile devices. Monitor KPIs, track performance metrics, and make data-driven decisions whether you're in the boardroom or on the go.",
      imageUrl: "https://res.cloudinary.com/db48wri4p/image/upload/v1756227640/Gemini_Generated_Image_h4np06h4np06h4np_gxcjfq.png",
      reverse: true,
      icon: Brain,
      gradient: "purple-pink"
    },
    {
      id: 3,
      title: "AI-Human Collaboration Interface",
      description: "Experience the perfect blend of artificial intelligence and human intuition. Our platform bridges the gap between AI automation and human creativity, enabling seamless collaboration that amplifies your team's analytical capabilities.",
      imageUrl: "https://res.cloudinary.com/db48wri4p/image/upload/v1756227679/Gemini_Generated_Image_h4np08h4np08h4np_yle3ma.png",
      reverse: false,
      icon: MessageSquare,
      gradient: "green-blue"
    },
    {
      id: 4,
      title: "Complex Data Made Simple",
      description: "Turn chaotic data into crystal-clear insights. Our AI transforms complex business metrics, scattered spreadsheets, and multiple data sources into beautiful, understandable visualizations that tell your business story at a glance.",
      imageUrl: "https://res.cloudinary.com/db48wri4p/image/upload/v1756227446/Gemini_Generated_Image_h4np07h4np07h4np_g3anpv.png",
      reverse: true,
      icon: Sparkles,
      gradient: "orange-red"
    }
  ];

  return (
    <section ref={containerRef} className="scroll-features">
      {/* Background Elements */}
      <div className="background-elements">
        <div className="bg-blob blob-1"></div>
        <div className="bg-blob blob-2"></div>
      </div>

      {/* Section Header */}
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.h2 
          className="section-title"
          animate={{ 
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          See The Magic In Action
        </motion.h2>
        <p className="section-subtitle">
          Experience how our AI transforms your business data into actionable insights
        </p>
      </motion.div>

      {/* Feature Cards */}
      <div className="features-container">
        {features.map((feature, index) => (
          <FeatureCard 
            key={feature.id} 
            feature={feature} 
            index={index} 
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>

      {/* Bottom CTA Section */}
      <motion.div 
        className="bottom-cta"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.h3 
          className="cta-title"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Ready to Transform Your Business?
        </motion.h3>
        <motion.button
          className="cta-button"
          whileHover={{ scale: 1.05, y: -3 }}
          whileTap={{ scale: 0.95 }}
        >
          Start Free Trial Now
        </motion.button>
      </motion.div>
    </section>
  );
};

export default ScrollFeatures;
