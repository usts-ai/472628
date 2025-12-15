import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Instagram', icon: '📷', href: '#' },
    { name: 'Facebook', icon: '👥', href: '#' },
    { name: 'Pinterest', icon: '📌', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
  ];

  const footerLinks = {
    'Boutique': ['Nouveautés', 'Collections', 'Soldes', 'Cadeaux'],
    'Aide': ['Livraison', 'Retours', 'Guide des tailles', 'FAQ'],
    'Entreprise': ['À propos', 'Carrières', 'Presse', 'Durabilité'],
    'Légal': ['CGV', 'Confidentialité', 'Cookies', 'Mentions légales'],
  };

  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-300 via-rose-400 to-pink-500 bg-clip-text text-transparent mb-4">
                Nuit Secrète
              </h3>
              <p className="text-gray-400 mb-6 max-w-md">
                Lingerie de luxe personnalisée par IA. Célébrez vos courbes uniques avec des pièces sur-mesure qui renforcent votre confiance.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-xl hover:bg-gradient-to-r hover:from-pink-500 hover:to-rose-600 transition-all duration-300"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <h4 className="text-white font-semibold mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: '#f9a8d4' }}
                      className="text-gray-400 hover:text-pink-300 transition-colors duration-300 text-sm"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 pt-8 mt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 Nuit Secrète. Tous droits réservés.
            </p>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <motion.a
                href="#"
                whileHover={{ color: '#f9a8d4' }}
                className="hover:text-pink-300 transition-colors"
              >
                Confidentialité
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ color: '#f9a8d4' }}
                className="hover:text-pink-300 transition-colors"
              >
                Cookies
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ color: '#f9a8d4' }}
                className="hover:text-pink-300 transition-colors"
              >
                CGV
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
