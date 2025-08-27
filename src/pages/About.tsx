import React from 'react';
import { motion } from 'framer-motion';
import { Users, Award, Globe, Target, Eye, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const values = [
    {
      icon: <Target className="h-8 w-8" />,
      title: 'Excellence',
      description: 'Committed to delivering the highest quality fuel products and services to our global clientele.'
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: 'Global Reach',
      description: 'Extensive network spanning across continents, ensuring reliable fuel supply worldwide.'
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Integrity',
      description: 'Building trust through transparent business practices and ethical fuel trading operations.'
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: 'Innovation',
      description: 'Leveraging cutting-edge technology to optimize fuel export processes and customer experience.'
    }
  ];

  const team = [
    {
      name: 'John Anderson',
      position: 'Chief Executive Officer',
      experience: '25+ years in energy sector',
      description: 'Leading EcoFuel with strategic vision and industry expertise.'
    },
    {
      name: 'Sarah Mitchell',
      position: 'Head of Operations',
      experience: '20+ years in logistics',
      description: 'Ensuring seamless fuel export operations and quality delivery.'
    },
    {
      name: 'Michael Chen',
      position: 'Quality Assurance Director',
      experience: '18+ years in petroleum',
      description: 'Maintaining the highest standards in fuel quality and safety.'
    }
  ];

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
              About <span className="text-primary">EcoFuel</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Leading the global fuel export industry with premium quality products, reliable service, and unwavering commitment to excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed text-justify">
                EcoFuel Additive LLC stands as a premier authorized dealer and distributor specializing in EN590 Diesel 10 ppm sourced from Mexico. Our company operates with the highest standards of professionalism and regulatory compliance.
              </p>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed text-justify">
               Under the expert leadership of Managing Director Hetal Shah, we have established ourselves as a trusted partner for businesses requiring reliable fuel supply solutions. Our Phoenix, Arizona headquarters serves as the operational center for our international distribution network.
              </p>
              
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="border-0 bg-gradient-to-br from-primary/5 to-accent/5">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6">Company Details</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-muted">
                      <span className="font-medium text-muted-foreground">Managing Director:</span>
                      <span className="font-semibold">Hetal Shah</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-muted">
                      <span className="font-medium text-muted-foreground">Primary Commodity:</span>
                      <span className="font-semibold">EN590 Diesel 10 ppm</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-muted">
                      <span className="font-medium text-muted-foreground">Origin:</span>
                      <span className="font-semibold">Mexico</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-muted">
                      <span className="font-medium text-muted-foreground">Status:</span>
                      <span className="font-semibold">Authorized Dealer/Distributor</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="font-medium text-muted-foreground">Location:</span>
                      <span className="font-semibold">Phoenix, AZ, USA</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The principles that guide our operations and define our commitment to excellence.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-0 bg-white dark:bg-card">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mr-4">
                      <Target className="h-6 w-6" />
                    </div>
                    <h3 className="text-2xl font-bold">Our Mission</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    To provide exceptional fuel distribution services that exceed client expectations while maintaining the highest standards of quality, reliability, and environmental responsibility. We are committed to building long-term partnerships through transparent business practices and superior customer service.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-0 bg-white dark:bg-card">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center mr-4">
                      <Award className="h-6 w-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-primary">Why Choose Us</h3>
                  </div>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Fully authorized and compliant operations
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Premium quality EN590 Diesel 10 ppm
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Reliable Mexico origin sourcing
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Experienced leadership and team
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Professional corporate governance
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      {/* <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The principles that guide our operations and define our commitment to excellence.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full text-center border-0 bg-white dark:bg-card hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-accent text-white rounded-xl mb-4">
                      {value.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Leadership Team */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Leadership Team</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Meet the experienced professionals driving EcoFuel's success and innovation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center border-0 bg-white dark:bg-card">
                  <CardContent className="p-8">
                    <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-6 flex items-center justify-center">
                      <Users className="h-12 w-12 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                    <p className="text-primary font-semibold mb-2">{member.position}</p>
                    <p className="text-sm text-muted-foreground mb-4">{member.experience}</p>
                    <p className="text-muted-foreground">{member.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;