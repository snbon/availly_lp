import { Typography, Button } from '@mui/material';
import { Settings, Share2, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const HowItWorks = () => {
  const steps = [
    {
      icon: Settings,
      title: "Connect & set hours",
      description: "Choose the days/times you're open for meetings.",
      color: "text-brand-600",
      bgColor: "bg-brand-50",
      borderColor: "border-brand-200",
      step: "01"
    },
    {
      icon: Share2,
      title: "Share your link",
      description: "Post it on your site, email signature, or DMs.",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      step: "02"
    },
    {
      icon: MessageSquare,
      title: "Visitors propose times",
      description: "Inside your free windows. No more back-and-forth.",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      step: "03"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: {
        duration: 1,
        delay: 0.5,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section id="how-it-works" className="section-padding bg-gradient-background">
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
            How it <span className="heading-gradient">works</span>
          </Typography>
          <Typography 
            className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto"
          >
            Three simple steps to start sharing your availability privately
          </Typography>
        </motion.div>

        <div className="relative">
          {/* Connection lines for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5">
            <motion.div
              variants={lineVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="h-full bg-gradient-to-r from-brand-200 via-blue-200 to-green-200 origin-left"
            />
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 relative z-10"
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                className="text-center"
              >
                <div className="card p-8 mb-6 relative">
                  {/* Step number */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className={`w-8 h-8 ${step.bgColor} ${step.borderColor} border-2 rounded-full flex items-center justify-center`}>
                      <span className={`text-sm font-bold ${step.color}`}>
                        {step.step}
                      </span>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className={`w-16 h-16 ${step.bgColor} ${step.borderColor} border-2 rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                    <step.icon className={`w-8 h-8 ${step.color}`} />
                  </div>

                  {/* Content */}
                  <Typography variant="h3" className="text-xl font-bold text-slate-900 mb-4">
                    {step.title}
                  </Typography>
                  
                  <Typography className="text-slate-600 leading-relaxed">
                    {step.description}
                  </Typography>
                </div>

                {/* Mobile connector */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center py-4">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: 32 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.2 }}
                      className={`w-0.5 ${step.bgColor} rounded-full`}
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="text-center mt-16"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              size="large"
              className="btn-primary text-lg px-8 py-4"
            >
              Register for free
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
