import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  "/images/dept-cardio.jpg",
  "/images/dept-ortho.png",
  "/images/dept-neuro.png",
  "/images/dept-pedia.png",
  "/images/doc1.jpg",
  "/images/doc2.jpg",
  "/images/featureimg.jpg"
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Demo</h2>

      <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
        {images.map((src, index) => (
          <div
            key={index}
            className="break-inside-avoid cursor-pointer overflow-hidden rounded-xl"
            onClick={() => setSelected(src)}
          >
            <img
              src={src}
              alt=""
              className="w-full hover:scale-105 transition duration-300 rounded-xl"
            />
          </div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.img
              src={selected}
              alt=""
              className="max-w-[90%] max-h-[90%] rounded-xl"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}