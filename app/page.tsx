import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Accomodation from './components/Accommodation';
import Content from './components/Content';
import Differential from './components/Differential';


export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 antialiased font-sans">
      <Header />
      <Content />
      <Differential />
      <Accomodation />
      <Footer />
    </div>
  );
}