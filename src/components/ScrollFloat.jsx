import { motion } from "framer-motion";

export default function ScrollFloat({
  children,
  animationDuration = 1,
  ease = "easeOut",
  stagger = 0.05,
  textClassName = "",
}) {
  const words = String(children).split(" ");

  return (
    <div className={textClassName}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: animationDuration,
            ease,
            delay: index * stagger,
          }}
          className="inline-block mr-2"
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
}
