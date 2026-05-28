import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { BookOpen } from 'lucide-react';
import { Button } from '../ui/Button';

interface StoryModeProps {
  onClose?: () => void;
}

export const StoryMode: React.FC<StoryModeProps> = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const story = [
    {
      title: 'مرحباً بك في رحلة الاستثمار',
      content: 'اسمح لنا بمساعدتك في اكتشاف أفضل الفرص الاستثمارية في سوريا',
    },
    {
      title: 'فهم احتياجاتك',
      content: 'هل تبحث عن فرص آمنة بعائد منخفض، أم فرص أكثر خطورة برأس مال أكبر؟',
    },
    {
      title: 'استكشاف الفرص',
      content: 'لقد أعددنا لك قائمة بأفضل الفرص المناسبة لملفك الاستثماري',
    },
  ];

  return (
    <Card className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2">
          <BookOpen className="text-secondary-emerald" size={28} />
          الوضع القصصي
        </h2>
        {onClose && (
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary"
          >
            ✕
          </button>
        )}
      </div>

      {/* Story Progress */}
      <div className="space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          key={currentStep}
        >
          <h3 className="text-2xl font-bold text-text-primary mb-2">
            {story[currentStep].title}
          </h3>
          <p className="text-text-secondary text-lg">{story[currentStep].content}</p>
        </motion.div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-text-secondary">
          <span>{currentStep + 1} من {story.length}</span>
        </div>
        <div className="w-full h-2 bg-surface-dark rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / story.length) * 100}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-secondary-emerald"
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-2">
        <Button
          variant="secondary"
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
          className="flex-1"
        >
          السابق
        </Button>
        <Button
          variant="primary"
          onClick={() => setCurrentStep(Math.min(story.length - 1, currentStep + 1))}
          disabled={currentStep === story.length - 1}
          className="flex-1"
        >
          التالي
        </Button>
      </div>
    </Card>
  );
};
