import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { MessageSquare } from 'lucide-react';

interface CommentSectionProps {
  opportunityId?: string;
}

export const CommentSection: React.FC<CommentSectionProps> = () => {
  return (
    <Card>
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-text-primary flex items-center gap-2">
          <MessageSquare size={20} className="text-secondary-emerald" />
          التعليقات (2)
        </h3>
        <div className="space-y-3">
          {[
            { author: 'احمد', text: 'فرصة ممتازة جداً' },
            { author: 'ليلى', text: 'هل هناك نقاط ضعف؟' },
          ].map((comment, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-3 bg-surface-dark rounded-lg"
            >
              <p className="font-semibold text-text-primary text-sm">{comment.author}</p>
              <p className="text-text-secondary text-sm">{comment.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Card>
  );
};
