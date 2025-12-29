import { motion } from 'framer-motion';
import { useEffect } from 'react';

const SolutionsSection = () => {
  useEffect(() => {
    // Load Wistia scripts dynamically
    const playerScript = document.createElement('script');
    playerScript.src = 'https://fast.wistia.com/player.js';
    playerScript.async = true;
    document.head.appendChild(playerScript);

    const embedScript = document.createElement('script');
    embedScript.src = 'https://fast.wistia.com/embed/wkc2wjaez1.js';
    embedScript.async = true;
    embedScript.type = 'module';
    document.head.appendChild(embedScript);

    return () => {
      // Cleanup scripts on unmount
      document.head.removeChild(playerScript);
      document.head.removeChild(embedScript);
    };
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl md:text-5xl text-center mb-4">
            A <span className="neon-danger">Solução</span> Perfeita
          </h2>
          <p className="text-center text-muted-foreground text-lg md:text-xl mb-12">
            Painel XIT resolve todos esses problemas acima de uma vez
          </p>
        </motion.div>

        {/* Video Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-8"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-[0_0_40px_hsl(137_100%_50%_/_0.2)] border-2 border-primary/30">
            <style>{`
              wistia-player[media-id='wkc2wjaez1']:not(:defined) { 
                background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/wkc2wjaez1/swatch'); 
                display: block; 
                filter: blur(5px); 
                padding-top: 55.0%; 
              }
            `}</style>
            {/* @ts-ignore - Custom Wistia web component */}
            <wistia-player media-id="wkc2wjaez1" aspect="1.8181818181818181"></wistia-player>
            
            {/* Overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-primary/5 pointer-events-none" />
          </div>
          
          <p className="text-center text-muted-foreground mt-6 text-lg">
            👆 Veja o <span className="text-primary font-semibold">Painel XIT</span> em ação
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionsSection;
