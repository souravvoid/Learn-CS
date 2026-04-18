import { motion } from 'framer-motion';

interface TopicHeaderProps {
  title: string;
  description: string;
}

const titleVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut'
    }
  }
};

const descVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: {
      delay: 0.2,
      duration: 0.4
    }
  }
};

const floatVariants = {
  initial: { y: 0 },
  animate: {
    y: [-5, 5, -5],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
};

export default function TopicHeader({ title, description }: TopicHeaderProps) {
  return (
    <div className="mb-8 flex items-start gap-4">
      <motion.div
        variants={floatVariants}
        initial="initial"
        animate="animate"
        className="flex-shrink-0"
      >
        <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
          <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
      </motion.div>
      
      <div>
        <motion.h1
          className="text-3xl font-bold text-gray-900 mb-2"
          variants={titleVariants}
          initial="hidden"
          animate="visible"
        >
          {title}
        </motion.h1>
        
        <motion.p
          className="text-gray-600"
          variants={descVariants}
          initial="hidden"
          animate="visible"
        >
          {description}
        </motion.p>
      </div>
    </div>
  );
}