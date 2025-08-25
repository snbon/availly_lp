import { Typography } from '@mui/material';
import { Link, Shield, Scissors, Globe, Lock, FileText, Clock, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

const Features = () => {
  const features = [
    {
      icon: Link,
      title: "Shareable availability link",
      description: "One simple URL that shows your real-time availability"
    },
    {
      icon: Shield,
      title: "Events always hidden (privacy-first)",
      description: "Your meeting details, titles, and attendees stay completely private"
    },
    {
      icon: Scissors,
      title: "Auto-split around busy events",
      description: "Available time blocks automatically adjust around your commitments"
    },
    {
      icon: Globe,
      title: "Time-zone detection",
      description: "Visitors see your availability in their local timezone automatically"
    },
    {
      icon: Lock,
      title: "Read-only calendar connection (secure)",
      description: "We only read your calendar—never write or modify anything"
    },
    {
      icon: FileText,
      title: "Optional notes/instructions on your public page",
      description: "Add context or special instructions for your visitors"
    },
    {
      icon: Clock,
      title: "Buffers & minimum notice",
      description: "Prevent last-minute bookings and add prep time between meetings"
    },
    {
      icon: AlertTriangle,
      title: "No last-minute surprises",
      description: "Set minimum advance notice to maintain your schedule integrity"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="section-padding bg-white">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <Typography 
            variant="h2" 
            className="text-3xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            Feature <span className="heading-gradient">highlights</span>
          </Typography>
          <Typography 
            className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto"
          >
            Everything you need to share your availability professionally while keeping your calendar private
          </Typography>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05, 
                y: -5,
                transition: { duration: 0.2 }
              }}
              className="card p-6 text-center group"
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-gradient-to-br from-brand-100 to-brand-200 border border-brand-300 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:from-brand-200 group-hover:to-brand-300 transition-colors duration-200">
                <feature.icon className="w-6 h-6 text-brand-600" />
              </div>
              
              {/* Title */}
              <Typography 
                variant="h4" 
                className="text-lg font-semibold text-slate-900 mb-3 leading-tight"
              >
                {feature.title}
              </Typography>
              
              {/* Description */}
              <Typography className="text-sm text-slate-600 leading-relaxed">
                {feature.description}
              </Typography>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional feature callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="mt-20"
        >
          <div className="card p-8 md:p-12 bg-gradient-to-br from-brand-50 to-indigo-50 border-brand-200">
            <div className="text-center max-w-3xl mx-auto">
              <div className="w-16 h-16 bg-gradient-to-br from-brand-500 to-brand-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              
              <Typography 
                variant="h3" 
                className="text-2xl md:text-3xl font-bold text-slate-900 mb-4"
              >
                Privacy by Design
              </Typography>
              
              <Typography className="text-lg text-slate-600 mb-6">
                Unlike traditional booking tools, Availly never exposes your private events, meeting titles, or attendee information. 
                We show availability windows, not your life.
              </Typography>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center justify-center space-x-2 p-3 bg-white/50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-slate-700">Read-only access</span>
                </div>
                <div className="flex items-center justify-center space-x-2 p-3 bg-white/50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-slate-700">Zero event details</span>
                </div>
                <div className="flex items-center justify-center space-x-2 p-3 bg-white/50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-slate-700">Real-time sync</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
