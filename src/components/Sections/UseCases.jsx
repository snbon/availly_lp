import { Typography } from '@mui/material';
import { Briefcase, Users, TrendingUp, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';

const UseCases = () => {
  const useCases = [
    {
      icon: Briefcase,
      title: "Freelancers & consultants",
      description: "Share when you're free to chat—keep client work private.",
      color: "text-brand-600",
      bgColor: "bg-brand-50",
      borderColor: "border-brand-200",
      features: ["Client privacy protection", "Professional availability sharing", "No scheduling conflicts"]
    },
    {
      icon: Users,
      title: "Agencies & studios",
      description: "Let leads see your next open windows without exposing internal schedules.",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      features: ["Team schedule privacy", "Lead qualification", "Professional image"]
    },
    {
      icon: TrendingUp,
      title: "Sales & partnerships",
      description: "Cut the email tennis; move conversations forward faster.",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      features: ["Faster deal closure", "Reduced back-and-forth", "Professional efficiency"]
    },
    {
      icon: Headphones,
      title: "Support & success",
      description: "Offer office hours customers can actually find.",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
      features: ["Clear availability windows", "Customer self-service", "Reduced support tickets"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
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

  return (
    <section id="use-cases" className="section-padding bg-gradient-background">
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
            Perfect for <span className="heading-gradient">every professional</span>
          </Typography>
          <Typography 
            className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto"
          >
            Whether you're a solo freelancer or part of a growing team, Availly adapts to your workflow
          </Typography>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.title}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.02, 
                y: -8,
                transition: { duration: 0.3 }
              }}
              className={`card p-8 ${useCase.borderColor} border-2 hover:${useCase.bgColor} transition-colors duration-300`}
            >
              {/* Icon and title */}
              <div className="flex items-start space-x-4 mb-6">
                <div className={`w-14 h-14 ${useCase.bgColor} ${useCase.borderColor} border-2 rounded-2xl flex items-center justify-center flex-shrink-0`}>
                  <useCase.icon className={`w-7 h-7 ${useCase.color}`} />
                </div>
                <div className="flex-1">
                  <Typography variant="h3" className="text-xl font-bold text-slate-900 mb-3">
                    {useCase.title}
                  </Typography>
                  <Typography className="text-slate-600 leading-relaxed">
                    {useCase.description}
                  </Typography>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-2">
                {useCase.features.map((feature, featureIndex) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.3 + index * 0.1 + featureIndex * 0.1 
                    }}
                    className="flex items-center space-x-3"
                  >
                    <div className={`w-1.5 h-1.5 ${useCase.color.replace('text-', 'bg-')} rounded-full`}></div>
                    <Typography className="text-sm text-slate-600">
                      {feature}
                    </Typography>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Why Availly section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="mt-20"
        >
          <div className="card p-8 md:p-12 text-center">
            <Typography 
              variant="h3" 
              className="text-2xl md:text-3xl font-bold text-slate-900 mb-8"
            >
              Why <span className="heading-gradient">Availly</span>
            </Typography>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="space-y-6">
                <div>
                  <Typography className="font-semibold text-slate-900 mb-2">
                    Show availability, not your life.
                  </Typography>
                  <Typography className="text-slate-600">
                    Availly reveals only the green "free" windows. Your calendar details never appear.
                  </Typography>
                </div>
                
                <div>
                  <Typography className="font-semibold text-slate-900 mb-2">
                    Real-time clarity.
                  </Typography>
                  <Typography className="text-slate-600">
                    If something pops up, your shared availability adjusts instantly—no manual edits.
                  </Typography>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <Typography className="font-semibold text-slate-900 mb-2">
                    Made for external scheduling.
                  </Typography>
                  <Typography className="text-slate-600">
                    Perfect when coordinating with clients, vendors, or anyone outside your org.
                  </Typography>
                </div>
                
                <div>
                  <Typography className="font-semibold text-slate-900 mb-2">
                    Clean, focused UI.
                  </Typography>
                  <Typography className="text-slate-600">
                    Only the hours that matter. No midnight scroll.
                  </Typography>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default UseCases;
