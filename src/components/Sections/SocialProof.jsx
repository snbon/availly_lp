import { Typography } from '@mui/material';
import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const SocialProof = () => {
  const testimonials = [
    {
      quote: "Finally, I can share when I'm free without exposing client names or meeting titles.",
      author: "Lina M.",
      role: "Independent Consultant",
      avatar: "LM",
      color: "bg-gradient-to-br from-brand-500 to-brand-600"
    },
    {
      quote: "Leads pick a few options, I confirm one. It's faster and I keep control of my calendar.",
      author: "Omar M.",
      role: "Agency Owner",
      avatar: "OM",
      color: "bg-gradient-to-br from-blue-500 to-blue-600"
    },
    {
      quote: "Our partners see real openings, not guesses. Fewer emails, zero oversharing.",
      author: "Sophie D.",
      role: "Partnerships Manager",
      avatar: "SD",
      color: "bg-gradient-to-br from-green-500 to-green-600"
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
            Trusted by <span className="heading-gradient">professionals</span>
          </Typography>
          <Typography 
            className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto"
          >
            See what our users say about sharing availability without compromising privacy
          </Typography>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03, 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="card p-8 relative"
            >
              {/* Quote icon */}
              <div className="absolute -top-4 left-8">
                <div className="w-8 h-8 bg-brand-100 border-2 border-brand-200 rounded-full flex items-center justify-center">
                  <Quote className="w-4 h-4 text-brand-600" />
                </div>
              </div>

              {/* Quote */}
              <Typography 
                className="text-slate-700 text-lg leading-relaxed mb-8 italic"
              >
                "{testimonial.quote}"
              </Typography>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 ${testimonial.color} rounded-xl flex items-center justify-center shadow-lg`}>
                  <span className="text-white font-bold text-sm">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <Typography className="font-semibold text-slate-900">
                    {testimonial.author}
                  </Typography>
                  <Typography className="text-sm text-slate-500">
                    {testimonial.role}
                  </Typography>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="mt-16 text-center"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>100% Privacy Guaranteed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Real-time Calendar Sync</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-brand-500 rounded-full"></div>
              <span>No Account Required for Visitors</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialProof;
