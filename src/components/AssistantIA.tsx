import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AssistantIA: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const features = [
    {
      icon: '🎯',
      title: 'Analyse morphologique précise',
      description: 'Notre IA analyse vos mesures pour des recommandations parfaitement adaptées à votre morphologie.',
    },
    {
      icon: '🤖',
      title: 'Recommandations personnalisées',
      description: 'Des suggestions uniques basées sur vos préférences et votre style personnel.',
    },
    {
      icon: '🔒',
      title: 'Données sécurisées',
      description: 'Vos informations sont protégées par des protocoles de sécurité avancés et un chiffrement de pointe.',
    },
    {
      icon: '✨',
      title: 'Expérience sur-mesure',
      description: 'Chaque recommandation est pensée pour célébrer vos courbes uniques et renforcer votre confiance.',
    },
  ];

  return (
    <section id="assistant" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-pink-300 via-rose-400 to-pink-500 bg-clip-text text-transparent">
                Assistant IA
              </span>
              <br />
              <span className="text-white">Souverain</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Découvrez une expérience de shopping révolutionnaire grâce à notre intelligence artificielle souveraine. 
              Notre assistant morphologique analyse vos mesures et préférences pour vous proposer des pièces de lingerie 
              parfaitement adaptées à votre morphologie unique.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(244, 63, 94, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsExpanded(!isExpanded)}
              className="px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-rose-500/50 transition-all duration-300"
            >
              {isExpanded ? 'Masquer les détails' : 'En savoir plus'}
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-gray-800 bg-gradient-to-br from-gray-900 to-black">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-900/20 to-rose-900/20" />
              <motion.img
                src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80"
                alt="Assistant IA"
                className="w-full h-96 object-cover opacity-80"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-32 h-32 bg-gradient-to-r from-pink-500/20 to-rose-600/20 rounded-full backdrop-blur-md border border-pink-400/30 flex items-center justify-center"
                >
                  <span className="text-6xl">🤖</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="p-6 bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-800 hover:border-pink-500/50 transition-all duration-300"
                >
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default AssistantIA;
