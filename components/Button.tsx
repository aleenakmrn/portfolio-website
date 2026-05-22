'use client';
import { motion } from 'framer-motion';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  target?: string;
  rel?: string;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  href,
  onClick,
  className = '',
  target,
  rel,
}) => {
  const baseStyles = 'font-bold transition-all duration-300 inline-flex items-center justify-center gap-2 relative overflow-hidden group uppercase tracking-widest text-sm';

  const variants = {
    primary:
      'bg-gradient-to-r from-cyber via-neon-pink to-neon-pink text-char border-2 border-neon-pink/50 shadow-lg shadow-pink-500/40 hover:shadow-2xl hover:shadow-pink-500/60 hover:border-neon-pink',
    secondary:
      'border-2 border-chrome text-chrome hover:border-ice hover:text-ice hover:shadow-lg hover:shadow-cyan-400/40 bg-char/5',
    outline:
      'border-2 border-cyber/60 text-cyber hover:border-cyber hover:text-ice bg-dark/40 hover:bg-cyber/5 hover:shadow-lg hover:shadow-cyan-400/30',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-7 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const buttonClass = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  // Shimmer overlay effect
  const shimmerVariants = {
    initial: { x: '-100%' },
    hover: { x: '100%' },
  };

  const buttonContent = (
    <>
      <span className="relative z-10">{children}</span>
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        variants={shimmerVariants}
        initial="initial"
        transition={{ duration: 0.6 }}
      />
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className={buttonClass}
      >
        {buttonContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.08, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={buttonClass}
    >
      {buttonContent}
    </motion.button>
  );
};

export default Button;
