import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MOTORCYCLES } from '../../data/motorcycles';
import { SCOOTERS } from '../../data/scooters';
import { VehicleCard } from '../common/VehicleCard';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';

export const VehicleShowcaseTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'motorcycles' | 'commuter' | 'performance' | 'scooters'>('motorcycles');

  const allMotorcycles = MOTORCYCLES;
  const commuterAndExecutiveBikes = MOTORCYCLES.filter(
    (m) => m.category === 'Practical Commuter' || m.category === 'Executive'
  );
  const performanceAndAdventureBikes = MOTORCYCLES.filter(
    (m) => m.category === 'Performance' || m.category === 'Adventure'
  );
  const scootersList = SCOOTERS;

  const getVehicles = () => {
    switch (activeTab) {
      case 'motorcycles':
        return allMotorcycles;
      case 'commuter':
        return commuterAndExecutiveBikes;
      case 'performance':
        return performanceAndAdventureBikes;
      case 'scooters':
        return scootersList;
      default:
        return allMotorcycles;
    }
  };

  const currentVehicles = getVehicles();

  return (
    <section className="py-16 md:py-20 bg-gray-50/70 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <SectionHeading
            badge="Discover The Lineup"
            title="Explore Two-Wheelers Built For"
            highlight="Every Journey"
            subtitle="Explore high-mileage commuters, race-inspired performance streetfighters, all-terrain adventure tourers, and stylish family scooters."
            className="mb-0 max-w-xl"
          />

          <div className="mt-6 md:mt-0 flex gap-2">
            <Button to="/motorcycles" variant="secondary" size="sm">
              <span>All Bikes ({MOTORCYCLES.length})</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
            <Button to="/scooters" variant="outline" size="sm">
              <span>All Scooters ({SCOOTERS.length})</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex overflow-x-auto pb-2 scrollbar-none gap-2 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('motorcycles')}
            className={`px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-t-sm whitespace-nowrap transition-colors cursor-pointer border-b-2 ${
              activeTab === 'motorcycles'
                ? 'border-[#ee2326] text-[#ee2326] bg-white'
                : 'border-transparent text-gray-600 hover:text-black'
            }`}
          >
            All Motorcycles ({MOTORCYCLES.length})
          </button>

          <button
            onClick={() => setActiveTab('commuter')}
            className={`px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-t-sm whitespace-nowrap transition-colors cursor-pointer border-b-2 ${
              activeTab === 'commuter'
                ? 'border-[#ee2326] text-[#ee2326] bg-white'
                : 'border-transparent text-gray-600 hover:text-black'
            }`}
          >
            Commuter &amp; Executive
          </button>

          <button
            onClick={() => setActiveTab('performance')}
            className={`px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-t-sm whitespace-nowrap transition-colors cursor-pointer border-b-2 ${
              activeTab === 'performance'
                ? 'border-[#ee2326] text-[#ee2326] bg-white'
                : 'border-transparent text-gray-600 hover:text-black'
            }`}
          >
            Performance &amp; Adventure
          </button>

          <button
            onClick={() => setActiveTab('scooters')}
            className={`px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-t-sm whitespace-nowrap transition-colors cursor-pointer border-b-2 ${
              activeTab === 'scooters'
                ? 'border-[#ee2326] text-[#ee2326] bg-white'
                : 'border-transparent text-gray-600 hover:text-black'
            }`}
          >
            Modern Scooters ({SCOOTERS.length})
          </button>
        </div>

        {/* Vehicle Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </div>
    </section>
  );
};
