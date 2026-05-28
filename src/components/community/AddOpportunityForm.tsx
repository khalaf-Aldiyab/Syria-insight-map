import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Plus } from 'lucide-react';
import { showToast } from '../ui/Toast';

interface AddOpportunityFormProps {
  governorateId?: string;
  onSubmit?: (data: any) => void;
}

export const AddOpportunityForm: React.FC<AddOpportunityFormProps> = ({
  onSubmit,
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    roi: 0,
    capitalMin: 0,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(formData);
    showToast.success('تم إضافة الفرصة بنجاح!');
    setFormData({ title: '', description: '', roi: 0, capitalMin: 0 });
  };

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-4">
        <h3 className="text-lg font-bold text-text-primary flex items-center gap-2">
          <Plus size={20} className="text-secondary-emerald" />
          إضافة فرصة جديدة
        </h3>

        <motion.input
          whileFocus={{ scale: 1.02 }}
          type="text"
          placeholder="عنوان الفرصة"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="w-full px-4 py-2 bg-surface-card border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-secondary-emerald/50"
          required
        />

        <textarea
          placeholder="وصف الفرصة"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full px-4 py-2 bg-surface-card border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-secondary-emerald/50 resize-none"
          rows={3}
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            placeholder="العائد المتوقع %"
            value={formData.roi}
            onChange={(e) => setFormData({ ...formData, roi: Number(e.target.value) })}
            className="px-4 py-2 bg-surface-card border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-secondary-emerald/50"
            required
          />
          <input
            type="number"
            placeholder="الحد الأدنى للرأس مال"
            value={formData.capitalMin}
            onChange={(e) => setFormData({ ...formData, capitalMin: Number(e.target.value) })}
            className="px-4 py-2 bg-surface-card border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-secondary-emerald/50"
            required
          />
        </div>

        <Button variant="primary" type="submit" className="w-full">
          إضافة الفرصة
        </Button>
      </form>
    </Card>
  );
};
