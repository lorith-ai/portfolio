import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

export function HyperText({
  children,
  className = "",
  animateOnHover = true,
}: {
  children: string;
  className?: string;
  animateOnHover?: boolean;
}) {
  const [displayText, setDisplayText] = useState(children);
  const intervalRef = useRef<number | null>(null);

  const triggerAnimation = () => {
    let iteration = 0;
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = window.setInterval(() => {
      setDisplayText(() =>
        children
          .split("")
          .map((_, index) => {
            if (index < iteration) {
              return children[index];
            }
            return charset[Math.floor(Math.random() * charset.length)];
          })
          .join("")
      );

      if (iteration >= children.length) {
        clearInterval(intervalRef.current!);
      }

      iteration += 1 / 2;
    }, 30);
  };

  useEffect(() => {
    if (!animateOnHover) {
      triggerAnimation();
    }
    return () => clearInterval(intervalRef.current!);
  }, [animateOnHover]);

  return (
    <motion.span
      className={`inline-block ${className}`}
      onMouseEnter={() => {
        if (animateOnHover) triggerAnimation();
      }}
    >
      {displayText}
    </motion.span>
  );
}
