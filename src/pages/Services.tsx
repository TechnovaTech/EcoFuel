import React from 'react';
import { motion } from 'framer-motion';
import { Fuel, Truck, Globe, Shield, Clock, Award, CheckCircle, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Services = () => {

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our <span className="text-primary">Product</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Premium EN590 Diesel 10 ppm sourced from Mexico and delivered with guaranteed quality standards worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8 items-start">
              {/* Product Icon & Title */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="lg:col-span-1"
              >
                <Card className="text-center p-8 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border-0">
                  <div className="w-32 h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center">
                      <Fuel className="h-10 w-10 text-white" />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">Primary Commodity</p>
                  <h2 className="text-3xl font-black mb-2">EN590 Diesel</h2>
                  <p className="text-lg text-primary font-semibold">10 ppm Sulfur</p>
                </Card>
              </motion.div>
              
              {/* Specifications & Distribution */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="lg:col-span-2 grid md:grid-cols-2 gap-6"
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center text-primary text-lg">
                      <Shield className="h-5 w-5 mr-2" />
                      Specifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-muted-foreground font-medium">Product Type:</span>
                      <span className="font-semibold">EN590 Diesel Fuel</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-muted-foreground font-medium">Sulfur Content:</span>
                      <span className="font-semibold">10 ppm (Ultra Low Sulfur)</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-muted-foreground font-medium">Standard:</span>
                      <span className="font-semibold">European EN590</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-muted-foreground font-medium">Quality:</span>
                      <span className="font-semibold">Premium Grade</span>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center text-primary text-lg">
                      <Globe className="h-5 w-5 mr-2" />
                      Origin & Distribution
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-muted-foreground font-medium">Origin Country:</span>
                      <span className="font-semibold">Mexico</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-muted-foreground font-medium">Distribution:</span>
                      <span className="font-semibold">Worldwide</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-muted-foreground font-medium">Delivery Terms:</span>
                      <span className="font-semibold">FOB/CIF Available</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-muted-foreground font-medium">Status:</span>
                      <span className="font-semibold text-green-500 flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                        Available Now
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white px-10 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                <Link to="/contact">
                  Request Detailed Quote
                  <ArrowRight className="ml-3 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Our EN590 Diesel</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Premium quality diesel fuel meeting international standards with reliable supply chain.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                icon: <CheckCircle className="h-8 w-8" />, 
                title: 'Quality Assurance', 
                description: 'Rigorous testing and quality control for every shipment' 
              },
              { 
                icon: <Award className="h-8 w-8" />, 
                title: 'Authorized Supply', 
                description: 'Fully licensed and authorized distribution operations' 
              },
              { 
                icon: <Globe className="h-8 w-8" />, 
                title: 'Global Logistics', 
                description: 'Comprehensive shipping and logistics management' 
              },
              { 
                icon: <Shield className="h-8 w-8" />, 
                title: 'Professional Service', 
                description: 'Expert support throughout the entire process' 
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center p-6 border-0 bg-white dark:bg-card shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-hero-gradient">
        <div className="container mx-auto px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Contact our experts today to discuss your EN590 Diesel requirements and get a customized solution.
            </p>
            <Button asChild size="lg" variant="secondary" className="px-8 py-3 text-lg rounded-xl">
              <Link to="/contact">
                Get Quote Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;