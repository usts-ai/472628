import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Collections from '../components/Collections';
import AssistantIA from '../components/AssistantIA';
import Avantages from '../components/Avantages';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Collections />
        <AssistantIA />
        <Avantages />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
