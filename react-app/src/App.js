import React from 'react';
import Navbar from './sections/Navbar/Navbar';
import Hero from './sections/Hero/Hero';
import Stats from './sections/Stats/Stats';
import Classes from './sections/Classes/Classes';
import Bmi from './sections/Bmi/Bmi';
import Trainers from './sections/Trainers/Trainers';
import Purchase from './sections/Purchase/Purchase';
import Review from './sections/Review/Review';
import Contact from './sections/Contact/Contact';
import Footer from './sections/Footer/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero heroImage={'/assets/hero-man.jpg'} />
      <Stats />
      <Classes />
      <Bmi />
      <Trainers />
      <Purchase />
      <Review />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
