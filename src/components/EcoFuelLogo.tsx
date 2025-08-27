import React from 'react';
import { motion } from 'framer-motion';
import { Fuel, Zap } from 'lucide-react';

interface EcoFuelLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

const EcoFuelLogo: React.FC<EcoFuelLogoProps> = ({ 
  size = 'md', 
  showText = true, 
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-14 w-14'
  };

  const textSizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-4xl'
  };

  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      {/* Modern Logo Icon */}
      <motion.div
        className={`${sizeClasses[size]} bg-logo-gradient rounded-2xl flex items-center justify-center relative overflow-hidden shadow-xl`}
        whileHover={{ 
          scale: 1.1,
          rotate: 5
        }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        {/* Logo Elements */}
        <div className="relative z-10 flex items-center justify-center">
          <Fuel className={`${size === 'sm' ? 'h-4 w-4' : size === 'md' ? 'h-5 w-5' : 'h-7 w-7'} text-white drop-shadow-lg`} />
          <Zap className={`${size === 'sm' ? 'h-3 w-3' : size === 'md' ? 'h-4 w-4' : 'h-5 w-5'} text-pink-200 absolute translate-x-1 translate-y-0.5 drop-shadow-lg`} />
        </div>
      </motion.div>

      {/* Company Name */}
      {showText && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col"
        >
          <motion.span 
            className={`${textSizes[size]} font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent`}
            whileHover={{ 
              scale: 1.02
            }}
          >
            EcoFuel Additive LLC
          </motion.span>
          {size === 'lg' && (
            <motion.span 
              className="text-xs text-muted-foreground font-semibold tracking-widest uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Premium Diesel Solutions
            </motion.span>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default EcoFuelLogo;