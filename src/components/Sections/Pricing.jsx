import { Typography, Button } from '@mui/material';
import { Check, Star, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const Pricing = () => {
  const plans = [
    {
      name: "Individual",
      price: "Free",
      period: "during beta",
      description: "All core features for individuals during beta.",
      features: [
        "Shareable availability link",
        "Privacy-first calendar sync",
        "Time-zone detection",
        "Auto-split around busy events",
        "Read-only calendar connection",
        "Basic customization",
        "Email support"
      ],
      cta: "Join the beta",
      popular: false,
      color: "border-slate-200",
      bgColor: "bg-white",
      buttonStyle: "btn-primary"
    },
    {
      name: "Pro",
      price: "Coming soon",
      period: "",
      description: "Teams, custom branding, advanced controls.",
      features: [
        "Everything in Individual",
        "Team collaboration",
        "Custom branding",
        "Advanced scheduling rules",
        "Analytics & insights",
        "Priority support",
        "API access",
        "White-label options"
      ],
      cta: "Get notified",
      popular: true,
      color: "border-brand-300",
      bgColor: "bg-gradient-to-br from-brand-50 to-indigo-50",
      buttonStyle: "btn-secondary"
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
    <section id="pricing" className="section-padding bg-gradient-background">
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
            Simple <span className="heading-gradient">pricing</span>
          </Typography>
          <Typography 
            className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto"
          >
            Start free during our beta period. Upgrade when you need team features.
          </Typography>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03, 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className={`card p-8 ${plan.color} border-2 ${plan.bgColor} relative`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-brand-500 to-brand-600 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <Star className="w-4 h-4" />
                    <span>Coming Soon</span>
                  </div>
                </div>
              )}

              {/* Plan header */}
              <div className="text-center mb-8">
                <div className="flex items-center justify-center space-x-2 mb-4">
                  {plan.name === 'Individual' ? (
                    <Users className="w-6 h-6 text-brand-600" />
                  ) : (
                    <Users className="w-6 h-6 text-brand-600" />
                  )}
                  <Typography variant="h3" className="text-2xl font-bold text-slate-900">
                    {plan.name}
                  </Typography>
                </div>
                
                <div className="mb-4">
                  <Typography className="text-3xl md:text-4xl font-bold text-slate-900">
                    {plan.price}
                  </Typography>
                  {plan.period && (
                    <Typography className="text-slate-600 text-sm">
                      {plan.period}
                    </Typography>
                  )}
                </div>
                
                <Typography className="text-slate-600">
                  {plan.description}
                </Typography>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.3 + index * 0.1 + featureIndex * 0.05 
                    }}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-green-600" />
                    </div>
                    <Typography className="text-slate-700">
                      {feature}
                    </Typography>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  fullWidth
                  size="large"
                  className={`${plan.buttonStyle} py-4`}
                  disabled={plan.name === 'Pro'}
                >
                  {plan.cta}
                </Button>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Beta notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="mt-16 text-center"
        >
          <div className="card p-6 max-w-2xl mx-auto bg-blue-50 border-blue-200">
            <Typography className="text-blue-800 font-semibold mb-2">
              🚀 Beta Program
            </Typography>
            <Typography className="text-blue-700">
              We're currently in beta! Join now to get free access to all Individual features 
              and help shape the future of privacy-first scheduling.
            </Typography>
          </div>
        </motion.div>

        {/* Global CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
          className="text-center mt-12"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              size="large"
              className="btn-primary text-lg px-12 py-4"
            >
              Register for free
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
