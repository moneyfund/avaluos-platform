import { motion, useReducedMotion } from 'framer-motion';

export default function Reveal({ children, className, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px 20px' }}
      transition={{ duration: reduce ? 0 : .6, delay: reduce ? 0 : delay, ease: [.2, .7, .22, 1] }}
    >
      {children}
    </motion.div>
  );
}
