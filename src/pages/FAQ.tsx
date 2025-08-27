import React from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, MessageCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQ = () => {
  const faqs = [
    {
      question: "What is Diesel EN590 and why do you specialize in it?",
      answer: "Diesel EN590 is the European standard for automotive diesel fuel with ultra-low sulfur content (≤10 ppm). We specialize exclusively in EN590 because it's the most widely accepted diesel standard globally, meeting stringent environmental regulations and providing superior engine performance. Our focus allows us to maintain the highest quality standards and competitive pricing."
    },
    {
      question: "What are your minimum order quantities for Diesel EN590?",
      answer: "Our minimum order quantity for Diesel EN590 is 5,000 metric tons (approximately 6,000 barrels). For regular clients, we can accommodate smaller quantities of 2,000 metric tons. Delivery timeframes typically range from 15-30 days depending on destination and current inventory levels."
    },
    {
      question: "How do you ensure the quality of your Diesel EN590?",
      answer: "Every shipment of our Diesel EN590 undergoes comprehensive laboratory testing to verify compliance with EN590 specifications. We provide detailed quality certificates including sulfur content analysis, density measurements, flash point testing, and cetane number verification. All testing is conducted by internationally recognized laboratories with full traceability documentation."
    },
    {
      question: "What payment terms do you offer for Diesel EN590 purchases?",
      answer: "We offer flexible payment terms including Letters of Credit (LC) at sight or usance, Documentary Collections, and for established clients, open account terms up to 30 days. We work with major international banks and can accommodate various financing structures to meet your cash flow requirements."
    },
    {
      question: "Which regions do you supply Diesel EN590 to?",
      answer: "We supply Diesel EN590 globally with primary focus on European, African, and Asian markets. Our logistics network includes major ports in Rotterdam, Singapore, Fujairah, and key African terminals. We handle all export documentation, customs clearance, and can arrange both FOB and CIF delivery terms."
    },
    {
      question: "Do you provide long-term supply contracts for Diesel EN590?",
      answer: "Yes, we offer long-term supply agreements from 6 months to 3 years for Diesel EN590. These contracts provide price stability through fixed or formula-based pricing, guaranteed monthly volumes, and priority allocation during tight market conditions. Contract terms are customized based on your specific requirements and consumption patterns."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-primary to-accent rounded-2xl mb-4 sm:mb-6">
              <HelpCircle className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3 sm:mb-4">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">FAQ</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
              Everything you need to know about our Diesel EN590 supply and export services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <Accordion type="single" collapsible className="space-y-6">
              {faqs.map((faq, index) => (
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
                    <AccordionTrigger className="text-left hover:no-underline py-4 sm:py-6 lg:py-8 px-4 sm:px-6 lg:px-8">
                      <div className="flex items-start sm:items-center">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mr-3 sm:mr-4 text-white text-xs sm:text-sm font-bold flex-shrink-0 mt-1 sm:mt-0">
                          {index + 1}
                        </div>
                        <span className="text-base sm:text-lg lg:text-xl font-bold group-hover:text-primary transition-colors text-left">{faq.question}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 sm:pb-6 lg:pb-8 px-4 sm:px-6 lg:px-8">
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4 }}
                        className="text-muted-foreground leading-relaxed text-sm sm:text-base lg:text-lg ml-9 sm:ml-12"
                      >
                        {faq.answer}
                      </motion.div>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 lg:py-32 bg-hero-gradient">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-white/20 rounded-2xl mb-4 sm:mb-6">
              <MessageCircle className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 sm:mb-6">
              Still Have Questions?
            </h2>
            <p className="text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 text-white/90 max-w-2xl mx-auto leading-relaxed px-4">
              Can't find what you're looking for? Our diesel export specialists are ready to help with your specific requirements.
            </p>
            <motion.a
              href="/contact"
              className="inline-flex items-center justify-center bg-white text-primary hover:bg-white/90 px-6 sm:px-8 lg:px-12 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-full shadow-2xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Our Experts
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;