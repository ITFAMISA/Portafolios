import { motion } from 'framer-motion';
import clsx from 'clsx';

const Card = ({
  children,
  className,
  hover = true,
  glass = false,
  ...props
}) => {
  const baseClasses = 'rounded-xl overflow-hidden transition-all duration-300';
  const glassClasses = glass
    ? 'bg-white/5 backdrop-blur-lg border border-white/10'
    : 'bg-dark-800 border border-white/5';
  const hoverClasses = hover
    ? 'hover:shadow-xl hover:shadow-primary-500/10 hover:border-primary-500/30 hover:-translate-y-1'
    : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={clsx(baseClasses, glassClasses, hoverClasses, className)}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
