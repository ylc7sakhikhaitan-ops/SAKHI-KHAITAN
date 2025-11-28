import React, { useState } from 'react';
import { HomeScreen } from './screens/HomeScreen';
import { BuddyScreen } from './screens/BuddyScreen';
import { FoodScreen } from './screens/FoodScreen';
import { Navigation } from './components/Navigation';
import { Screen } from './types';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.HOME);

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.HOME:
        return <HomeScreen onNavigate={setCurrentScreen} />;
      case Screen.BUDDY:
        return <BuddyScreen />;
      case Screen.FOOD:
        return <FoodScreen />;
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="bg-cream min-h-screen relative font-sans selection:bg-gold/30 selection:text-navy">
      <main className="w-full max-w-md mx-auto bg-cream min-h-screen shadow-2xl relative overflow-y-auto no-scrollbar">
        {renderScreen()}
        <Navigation currentScreen={currentScreen} onNavigate={setCurrentScreen} />
      </main>
      
      {/* Desktop overlay for aesthetic completeness */}
      <div className="hidden lg:block fixed top-1/2 left-8 -translate-y-1/2 max-w-xs">
          <h1 className="font-serif text-5xl text-navy mb-4">CityPulse</h1>
          <p className="text-navy/70 font-sans leading-relaxed">
            Experience the city through a lens of quiet luxury and curated discovery. 
            Designed for the discerning traveler.
          </p>
      </div>
    </div>
  );
}

export default App;
