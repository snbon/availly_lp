import { Button, Typography } from '@mui/material';
import { Shield, Calendar, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="section-padding bg-gradient-background min-h-screen flex items-center">
      <div className="section-container">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Headlines */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Typography 
              variant="h1" 
              className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-6"
            >
              Availability you can share.{' '}
              <span className="heading-gradient">Privacy you can keep.</span>
            </Typography>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
              <Typography 
                variant="h2" 
                className="text-lg md:text-xl lg:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed"
              >
                Availly turns your real calendar into a clean, public availability view. 
                People see when you're free—never what you're doing.
              </Typography>
            </motion.div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            className="mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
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
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  size="large"
                  className="btn-secondary text-lg px-8 py-4"
                >
                  See how it works
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-slate-500">
              {[
                { icon: Shield, text: "Privacy-first" },
                { icon: Calendar, text: "Works with your calendar" },
                { icon: Globe, text: "Time-zone smart" }
              ].map((item, index) => (
                <motion.div
                  key={item.text}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <item.icon className="w-4 h-4 text-brand-600" />
                  <span>{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* One-liner */}
          <motion.div 
            className="mt-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0, ease: "easeOut" }}
          >
            <motion.div 
              className="card max-w-2xl mx-auto p-6"
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <Typography className="text-slate-700 text-lg font-medium">
                A simple link that shows when you're available—while keeping every meeting and event private.
              </Typography>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
