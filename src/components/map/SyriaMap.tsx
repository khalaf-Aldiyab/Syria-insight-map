import React, { useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { motion } from 'framer-motion';
import mockData from '../../data/mockData.json';
import { useAppStore } from '../../store/useAppStore';
import { Card } from '../ui/Card';

export const SyriaMap: React.FC = () => {
  const { heatmapMode, setSelectedGovernorate } = useAppStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const getColor = (governorate: any) => {
    if (heatmapMode === 'poverty') {
      const index = governorate.povertyIndex;
      if (index > 30) return '#EF4444';
      if (index > 20) return '#F97316';
      return '#10B981';
    } else {
      const index = governorate.opportunityDensity;
      if (index < 65) return '#EF4444';
      if (index < 75) return '#F97316';
      return '#10B981';
    }
  };

  const getSize = (governorate: any) => {
    return 20 + (governorate.opportunityDensity / 100) * 20;
  };

  return (
    <section className="py-16">
      <div className="container-responsive">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <h2 className="text-4xl laptop:text-5xl font-bold text-gradient">
            الخريطة التفاعلية
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl">
            اكتشف الفرص الاستثمارية في جميع محافظات سوريا من خلال خريطتنا التفاعلية
          </p>
        </motion.div>

        <Card className="mt-8 p-0 overflow-hidden" hoverable={false}>
          <MapContainer
            center={[34.8, 38]}
            zoom={6}
            style={{ height: '600px', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; OpenStreetMap contributors'
            />

            {mockData.governorates.map((gov: any) => (
              <CircleMarker
                key={gov.id}
                center={[gov.coordinates.lat, gov.coordinates.lng]}
                radius={getSize(gov)}
                fillColor={getColor(gov)}
                color={selectedId === gov.id ? '#F59E0B' : 'rgba(255, 255, 255, 0.2)'}
                weight={selectedId === gov.id ? 3 : 1}
                opacity={0.8}
                fillOpacity={0.6}
                eventHandlers={{
                  click: () => {
                    setSelectedId(gov.id);
                    setSelectedGovernorate(gov.id);
                  },
                }}
              >
                <Popup>
                  <div className="text-sm font-semibold">
                    <p className="font-bold">{gov.name} - {gov.nameEn}</p>
                    <p>السكان: {(gov.population / 1000).toFixed(0)}k</p>
                    <p>التنمية: {gov.developmentIndex}%</p>
                    <p>الفرص: {gov.opportunities?.length || 0}</p>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </Card>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-8"
        >
          <Card>
            <h3 className="text-lg font-bold text-text-primary mb-4">المفتاح</h3>
            {heatmapMode === 'poverty' ? (
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-danger" />
                  <span className="text-text-secondary">مؤشر فقر مرتفع (&gt; 30%)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-warning" />
                  <span className="text-text-secondary">مؤشر فقر متوسط (20-30%)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-success" />
                  <span className="text-text-secondary">مؤشر فقر منخفض (&lt; 20%)</span>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-success" />
                  <span className="text-text-secondary">كثافة فرص عالية (&gt; 75)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-warning" />
                  <span className="text-text-secondary">كثافة فرص متوسطة (65-75)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-danger" />
                  <span className="text-text-secondary">كثافة فرص منخفضة (&lt; 65)</span>
                </div>
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </section>
  );
};
