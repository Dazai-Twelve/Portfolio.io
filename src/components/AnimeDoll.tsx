import { motion } from 'framer-motion';

export default function AnimeDoll() {
  return (
    <motion.div
      className="fixed bottom-0 right-4 md:right-10 z-[100] pointer-events-none select-none drop-shadow-2xl"
      initial={{ y: 200, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 1 }}
    >
      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [-1, 1, -1]
        }}
        transition={{
          y: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          },
          rotate: {
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }
        }}
        className="relative"
      >
        <img
          src="/doll.png"
          alt="Cute Cyberpunk Anime Chibi"
          className="w-48 md:w-64 h-auto object-contain pointer-events-auto cursor-pointer hover:scale-110 transition-transform duration-300"
        />
        
        {/* Shadow underneath */}
        <motion.div 
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1/2 h-4 bg-black/40 blur-xl rounded-full -z-10"
          animate={{
            scale: [1, 0.8, 1],
            opacity: [0.6, 0.3, 0.6]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
