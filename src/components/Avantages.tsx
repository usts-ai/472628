import React from 'react';
import { motion } from 'framer-motion';

const Avantages: React.FC = () => {
  const avantages = [
    {
      icon: '👗',
      title: 'Qualité Premium',
      description: 'Des matières luxueuses et une confection artisanale pour une durabilité exceptionnelle.',
      color: 'from-pink-500 to-rose-600',
    },
    {
      icon: '🎨',
      title: 'Personnalisation',
      description: 'Des recommandations uniques adaptées à votre morphologie et à vos préférences.',
      color: 'from-rose-500 to-pink-600',
    },
    {
      icon: '🔐',
      title: 'Confidentialité',
      description: 'Vos données sont protégées par des protocoles de sécurité de niveau bancaire.',
      color: 'from-purple-500 to-pink-600',
    },
    {
      icon: '💎',
      title: 'Exclusivité',
      description: 'Accès à des collections limitées et des pièces sur-mesure réservées à nos clientes.',
      color: 'from-pink-500 to-purple-600',
    },
    {
      icon: '🚀',
      title: 'Livraison Rapide',
      description: 'Expédition express pour recevoir vos commandes dans les plus brefs délais.',
      color: 'from-rose-500 to-orange-600',
    },
    {
      icon: '❤️',
      title: 'Service Client',
      description: 'Une équipe dédiée à votre écoute pour vous accompagner dans votre choix.',
      color: 'from-pink-500 to-red-600',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-300 via-rose-400 to-pink-500 bg-clip-text text-transparent">
              Pourquoi Choisir
            </span>
            <br />
            <span className="text-white">Nuit Secrète ?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Une expérience unique alliant technologie de pointe, qualité premium et service personnalisé.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {avantages.map((avantage, index) => (
            <motion.div
              key={avantage.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative p-8 bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 hover:border-pink-500/50 transition-all duration-300 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${avantage.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              <div className="relative z-10">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                  className="text-5xl mb-4 inline-block"
                >
                  {avantage.icon}
                </motion.div>
                <h3 className="text-xl font-semibold text-white mb-3">{avantage.title}</h3>
                <p className="text-gray-400 leading-relaxed">{avantage.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(244, 63, 94, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-rose-500/50 transition-all duration-300"
          >
            Commencer mon expérience personnalisée
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Avantages;
