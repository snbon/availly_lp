import { Typography } from '@mui/material';
import { Shield, RefreshCw, Clock, Users, Globe2, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

const ValueProps = () => {
  const valueProps = [
    {
      icon: Shield,
      title: "Privacy-first",
      description: "Only your free slots are visible. Your events stay hidden.",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
    {
      icon: RefreshCw,
      title: "Conflict-aware",
      description: "Busy events auto-split your \"available\" blocks so people only see the real gaps.",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      icon: Clock,
      title: "Always accurate",
      description: "Live sync with your calendar so your link never goes stale.",
      color: "text-brand-600",
      bgColor: "bg-brand-50",
      borderColor: "border-brand-200"
    },
    {
      icon: Users,
      title: "Frictionless",
      description: "Visitors don't need an account—just propose a time that fits.",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200"
    },
    {
      icon: Globe2,
      title: "Time-zone smart",
      description: "Everyone sees times in their own locale.",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200"
    },
    {
      icon: Eye,
      title: "Readable hours",
      description: "Default view 07:00–20:00; expands automatically (2h padding on both ends) when your availability runs longer.",
      color: "text-slate-600",
      bgColor: "bg-slate-50",
      borderColor: "border-slate-200"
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
    <section id="features" className="section-padding bg-white">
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
            Built for <span className="heading-gradient">privacy</span> and <span className="heading-gradient">accuracy</span>
          </Typography>
          <Typography 
            className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto"
          >
            Six key features that make Availly the smart choice for sharing your availability
          </Typography>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {valueProps.map((prop, index) => (
            <motion.div
              key={prop.title}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03, 
                y: -5,
                transition: { duration: 0.2 }
              }}
              className={`card p-8 ${prop.borderColor} border-2 hover:${prop.bgColor} transition-colors duration-200`}
            >
              <div className={`w-12 h-12 ${prop.bgColor} ${prop.borderColor} border rounded-xl flex items-center justify-center mb-6`}>
                <prop.icon className={`w-6 h-6 ${prop.color}`} />
              </div>
              
              <Typography variant="h3" className="text-xl font-bold text-slate-900 mb-4">
                {prop.title}
              </Typography>
              
              <Typography className="text-slate-600 leading-relaxed">
                {prop.description}
              </Typography>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ValueProps;
