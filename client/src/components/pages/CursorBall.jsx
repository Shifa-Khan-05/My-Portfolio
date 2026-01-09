import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CursorBall = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <motion.div
      className="pointer-events-none fixed w-3 h-3 rounded-full bg-amber-400 shadow-lg z-50"
      animate={{ x: position.x - 12, y: position.y - 12 }}
      transition={{
        type: "spring",
        stiffness: 300,  // higher = snappier
        damping: 30,     // higher = less bounce
      }}
    />
  );
};

export default CursorBall;
