"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

export default function PageWrapper({ children }) {
  const pathname = usePathname();

  return (
    <AnimatePresence exitBeforeEnter>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, filter: "blur(10px)" }} // Mulai dengan opacity 0 dan blur
        animate={{ opacity: 1, filter: "blur(0px)" }} // Fade in dan hilangkan blur
        exit={{ opacity: 0, filter: "blur(10px)" }} // Fade out dan tambahkan blur
        transition={{
          opacity: { duration: 0.4 },
          filter: { duration: 0.6, ease: "easeInOut" }, // Transisi blur
        }}
        style={{ minHeight: "100vh" }} // Pastikan div mengisi seluruh tinggi layar
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
