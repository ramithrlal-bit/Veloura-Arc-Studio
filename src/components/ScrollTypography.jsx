import React from 'react';
import { motion } from 'framer-motion';

const ScrollTypography = ({ text }) => {
  // Append 5 non-breaking spaces after the text
  const spacedText = `${text}\u00A0\u00A0\u00A0\u00A0\u00A0`;
  // Repeat the text fewer times so the total travel distance is shorter
  const repeatedText = spacedText.repeat(4);

  return (
    <section className="relative z-10 w-full bg-transparent overflow-hidden" style={{ padding: '20px 0' }}>
      <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', width: '100%' }}>
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 50
          }}
          style={{ display: 'inline-block', whiteSpace: 'nowrap', width: 'max-content' }}
        >
          <span 
            className="leading-none font-light tracking-tight text-white uppercase"
            style={{ 
              fontFamily: 'var(--font-heading)',
              fontSize: '50px',
              whiteSpace: 'nowrap',
              display: 'inline-block'
            }}
          >
            {repeatedText}
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default ScrollTypography;
