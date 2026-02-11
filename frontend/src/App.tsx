import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { GlobalStyles } from './styles/GlobalStyles';
import Header from './components/layout/Header';
import Hero from './components/sections/Hero';
import PopularCategories from './components/sections/PopularCategories';
import WhyProviders from './components/sections/WhyProviders';
import HowItWorks from './components/sections/HowItWorks';
import Testimonials from './components/sections/Testimonials';
import ReadyToGrow from './components/sections/ReadyToGrow';
import Footer from './components/layout/Footer';

function App() {
  return (
    <ThemeProvider>
      <GlobalStyles />
      <div className="App">
        <Header />
        <main>
          <Hero />
          <PopularCategories />
          <WhyProviders />
          <HowItWorks />
          <Testimonials />
          <ReadyToGrow />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
