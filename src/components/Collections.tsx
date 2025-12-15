import React from 'react';
import { motion } from 'framer-motion';

const Collections: React.FC = () => {
  const collections = [
    {
      id: 1,
      name: 'Collection Élégance',
      description: 'Pièces intemporelles pour toutes les occasions',
      image: 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800&q=80',
      price: 'À partir de 89€',
    },
    {
      id: 2,
      name: 'Collection Sensuelle',
      description: 'Audace et sophistication réunies',
      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80',
      price: 'À partir de 129€',
    },
    {
      id: 3,
      name: 'Collection Rêve',
      description: 'Confort et élégance au quotidien',
      image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=80',
      price: 'À partir de 69€',
    },
    {
      id: 4,
      name: 'Collection Exclusive',
      description: 'Pièces limitées et sur-mesure',
      image: 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800&q=80',
      price: 'Sur devis',
    },
  ];

  return (
    <section id="collections" className="py-20 px-4 sm:px-6 lg:px-8">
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
              Nos Collections
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Découvrez notre sélection de lingerie de luxe, soigneusement choisie pour mettre en valeur votre beauté naturelle.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-2xl bg-gray-900/50 backdrop-blur-sm border border-gray-800"
            >
              <div className="relative h-64 sm:h-80 overflow-hidden">
                <motion.img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-full font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  Découvrir
                </motion.button>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">{collection.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{collection.description}</p>
                <p className="text-pink-400 font-medium">{collection.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;
