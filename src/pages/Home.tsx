import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Truck, Shield, Globe, Fuel, Zap, Star, Users, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const Home = () => {
  const [currentBg, setCurrentBg] = useState(0);
  const backgrounds = ['/background1.jpg', '/background2.jpg', '/background3.webp','/background4.jpg'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgrounds.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: <Fuel className="h-8 w-8" />,
      title: 'Premium Fuels',
      description: 'High-grade petroleum products sourced from certified refineries worldwide',
      gradient: 'from-primary to-accent'
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: 'Global Network',
      description: 'Extensive supply chain covering 50+ countries with reliable logistics',
      gradient: 'from-blue-600 to-blue-400'
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Quality Assured',
      description: 'ISO certified processes with rigorous quality control and testing',
      gradient: 'from-emerald-600 to-emerald-400'
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Fast Delivery',
      description: '24/7 operations ensuring rapid response and timely fuel delivery',
      gradient: 'from-amber-600 to-amber-400'
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-gray-800" />
        {backgrounds.map((bg, index) => (
          <div 
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
              index === currentBg ? 'opacity-50' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url(${bg})` }}
          />
        ))}
        
        {/* Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-5xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mb-6 sm:mb-8"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-4 sm:mb-6 leading-tight">
                <span className="block text-white drop-shadow-2xl mb-2">Trusted Global Supplier</span>
                <span className="block text-white drop-shadow-2xl mb-2">of</span>
                <span className="block text-accent drop-shadow-2xl">
                  EN590 Diesel 10 ppm
                </span>
              </h1>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-lg sm:text-xl md:text-2xl mb-8 sm:mb-10 lg:mb-12 text-white/90 font-light max-w-4xl mx-auto leading-relaxed px-4"
            >
              Authorized dealer and distributor delivering premium quality fuel solutions worldwide from Mexico
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-12"
            >
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 sm:px-10 lg:px-12 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-lg shadow-2xl w-full sm:w-auto">
                <Link to="/contact">
                  Request Quote
                  <ArrowRight className="ml-2 sm:ml-3 h-5 w-5 sm:h-6 sm:w-6" />
                </Link>
              </Button>
              <Link to="/about">
                <Button variant="outline" size="lg" className="border-2 border-white text-white bg-white/10 hover:bg-white hover:text-gray-900 px-8 sm:px-10 lg:px-12 py-3 sm:py-4 text-base sm:text-lg rounded-lg backdrop-blur-sm w-full sm:w-auto">
                  Learn More
                </Button>
              </Link>
              
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-8 sm:gap-12 justify-center items-center text-white/90"
            >
              <div className="flex items-center gap-3">
                <CheckCircle className="h-6 w-6 text-accent" />
                <span className="text-base sm:text-lg font-medium">Authorized Distributor</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="h-6 w-6 text-accent" />
                <span className="text-base sm:text-lg font-medium">Premium Quality Fuel</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="h-6 w-6 text-accent" />
                <span className="text-base sm:text-lg font-medium">Global Delivery</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full"
              style={{
                left: `${10 + (i * 12)}%`,
                top: `${20 + (i * 8)}%`,
              }}
              animate={{
                y: [-10, 10, -10],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3 + (i * 0.5),
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-20 lg:py-32 bg-background relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 bg-blue-500/30 rounded-full blur-sm"
              style={{
                left: `${10 + (i * 10)}%`,
                top: `${20 + (i * 8)}%`,
              }}
              animate={{
                y: [-30, 30, -30],
                x: [-15, 15, -15],
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 5 + (i * 0.5),
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
          <motion.div
            className="absolute w-32 h-32 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-2xl"
            style={{ left: '80%', top: '10%' }}
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, 360],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16 lg:mb-20"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 sm:mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Why Choose EcoFuel?
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
              Industry-leading expertise meets cutting-edge technology to deliver 
              unparalleled fuel solutions across the globe.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover-lift modern-card border-0 group">
                  <CardContent className="p-6 sm:p-8 text-center">
                    <motion.div 
                      className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-accent text-white rounded-2xl mb-6 shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {feature.icon}
                    </motion.div>
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 group-hover:text-primary transition-colors">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 sm:py-20 lg:py-32 bg-gradient-to-br from-primary/5 to-accent/5 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute w-96 h-96 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-3xl"
            style={{ left: '10%', top: '20%' }}
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          <motion.div
            className="absolute w-64 h-64 bg-gradient-to-r from-accent/10 to-primary/10 rounded-full blur-3xl"
            style={{ right: '10%', bottom: '20%' }}
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [360, 180, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16 lg:mb-20"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 sm:mb-6">
              About <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">EcoFuel</span>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
              Leading supplier of premium Diesel EN590 with uncompromising quality and reliability.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="modern-card border-0 p-8">
                <CardContent className="p-0">
                  <div className="flex items-center mb-4 sm:mb-6">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mr-3 sm:mr-4">
                      <Fuel className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold">Diesel EN590</h3>
                      <p className="text-sm sm:text-base text-muted-foreground">Ultra Low Sulfur Diesel</p>
                    </div>
                  </div>
                  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4 sm:mb-6">
                    We specialize exclusively in Diesel EN590, the European standard for automotive diesel fuel. 
                    Our product meets all international specifications with sulfur content below 10 ppm.
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div className="text-center p-4 bg-primary/5 rounded-xl">
                      <div className="text-2xl font-bold text-primary">EN590</div>
                      <div className="text-sm text-muted-foreground">Standard</div>
                    </div>
                    <div className="text-center p-4 bg-accent/5 rounded-xl">
                      <div className="text-2xl font-bold text-accent">≤10 ppm</div>
                      <div className="text-sm text-muted-foreground">Sulfur Content</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {[
                {
                  icon: <Shield className="h-6 w-6" />,
                  title: 'Quality Certified',
                  description: 'ISO certified processes ensuring consistent quality and purity standards'
                },
                {
                  icon: <Globe className="h-6 w-6" />,
                  title: 'Global Supply',
                  description: 'Reliable supply chain with strategic partnerships across major markets'
                },
                {
                  icon: <Truck className="h-6 w-6" />,
                  title: 'Efficient Logistics',
                  description: 'Streamlined delivery systems ensuring timely and secure transportation'
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="modern-card border-0 p-6 hover-lift">
                    <CardContent className="p-0 flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mr-4 text-white">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold mb-1">{item.title}</h4>
                        <p className="text-muted-foreground">{item.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 sm:py-20 lg:py-32 bg-background relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 bg-green-500/30 rounded-full blur-sm"
              style={{
                left: `${15 + (i * 12)}%`,
                top: `${25 + (i * 10)}%`,
              }}
              animate={{
                y: [-25, 25, -25],
                x: [-10, 10, -10],
                scale: [1, 1.4, 1],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 4 + (i * 0.5),
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
          <motion.div
            className="absolute w-28 h-28 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-full blur-2xl"
            style={{ left: '5%', top: '60%' }}
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, -360],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-20 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 sm:mb-6">
              Frequently Asked <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Questions</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about our Diesel EN590 supply and export services.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <Accordion type="single" collapsible className="space-y-4">
              {[
                {
                  question: "What is Diesel EN590 and why do you specialize in it?",
                  answer: "Diesel EN590 is the European standard for automotive diesel fuel with ultra-low sulfur content (≤10 ppm). We specialize exclusively in EN590 because it's the most widely accepted diesel standard globally, meeting stringent environmental regulations and providing superior engine performance."
                },
                {
                  question: "What are your minimum order quantities?",
                  answer: "Our minimum order quantity for Diesel EN590 is 5,000 metric tons (approximately 6,000 barrels). For regular clients, we can accommodate smaller quantities of 2,000 metric tons. Delivery timeframes typically range from 15-30 days depending on destination."
                },
                {
                  question: "How do you ensure quality?",
                  answer: "Every shipment undergoes comprehensive laboratory testing to verify compliance with EN590 specifications. We provide detailed quality certificates including sulfur content analysis, density measurements, flash point testing, and cetane number verification."
                },
                {
                  question: "What payment terms do you offer?",
                  answer: "We offer flexible payment terms including Letters of Credit (LC) at sight or usance, Documentary Collections, and for established clients, open account terms up to 30 days. We work with major international banks."
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <AccordionItem 
                    value={`item-${index}`}
                    className="modern-card border-0 hover-lift group"
                  >
                    <AccordionTrigger className="text-left hover:no-underline py-4 sm:py-6 px-4 sm:px-6">
                      <div className="flex items-start sm:items-center">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mr-3 sm:mr-4 text-white text-xs sm:text-sm font-bold flex-shrink-0 mt-1 sm:mt-0">
                          {index + 1}
                        </div>
                        <span className="text-base sm:text-lg font-bold group-hover:text-primary transition-colors text-left">{faq.question}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 sm:pb-6 px-4 sm:px-6">
                      <div className="text-muted-foreground leading-relaxed text-sm sm:text-base ml-9 sm:ml-12">
                        {faq.answer}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 lg:py-32 bg-hero-gradient relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-6 sm:mb-8">
              Ready to Partner?
            </h2>
            <p className="text-base sm:text-lg lg:text-xl xl:text-2xl mb-8 sm:mb-10 lg:mb-12 text-white/90 max-w-3xl mx-auto leading-relaxed px-4">
              Join industry leaders who trust EcoFuel for premium petroleum products 
              and exceptional service worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
              <Button asChild size="lg" className="bg-white text-purple-600 hover:bg-white/90 px-8 sm:px-10 lg:px-12 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-full w-full sm:w-auto">
                <Link to="/contact">
                  <CheckCircle className="mr-2 sm:mr-3 h-5 w-5 sm:h-6 sm:w-6" />
                  Get Quote Now
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-2 border-white text-white bg-white/10 hover:bg-white hover:text-gray-900 px-8 sm:px-10 lg:px-12 py-3 sm:py-4 text-base sm:text-lg rounded-full backdrop-blur-sm w-full sm:w-auto">
                <Link to="/contact">
                  Schedule Consultation
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
        
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 bg-white/40 rounded-full blur-sm"
              style={{
                left: `${5 + (i * 9)}%`,
                top: `${15 + (i * 7)}%`,
              }}
              animate={{
                y: [-20, 20, -20],
                x: [-12, 12, -12],
                scale: [1, 1.3, 1],
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{
                duration: 4 + (i * 0.3),
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
          <motion.div
            className="absolute w-40 h-40 bg-gradient-to-r from-white/10 to-pink-500/20 rounded-full blur-3xl"
            style={{ right: '10%', top: '20%' }}
            animate={{
              scale: [1, 1.4, 1],
              rotate: [0, 360],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>
      </section>
    </div>
  );
};

export default Home;