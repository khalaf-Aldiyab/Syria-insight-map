import React from 'react';
import { Hero } from '../components/home/Hero';
import { Features } from '../components/home/Features';
import { MetricsCards } from '../components/dashboard/MetricsCards';
import { SyriaMap } from '../components/map/SyriaMap';

export const Home: React.FC = () => {
  return (
    <div>
      <Hero />
      <Features />
      <MetricsCards />
      <SyriaMap />
    </div>
  );
};
