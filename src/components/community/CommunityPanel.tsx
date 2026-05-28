import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { MessageSquare, Send, Heart } from 'lucide-react';
import { showToast } from '../ui/Toast';

interface CommunityPanelProps {
  governorateId?: string;
}

export const CommunityPanel: React.FC<CommunityPanelProps> = () => {
  const [comments, setComments] = useState<Array<{ id: string; text: string; likes: number; author: string }>>([
    { id: '1', text: 'هذه محافظة رائعة للاستثمار!', likes: 5, author: 'محمد' },
    { id: '2', text: 'يجب الانتباه من المخاطر', likes: 3, author: 'فاطمة' },
  ]);
  const [newComment, setNewComment] = useState('');

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    setComments([
      ...comments,
      {
        id: Date.now().toString(),
        text: newComment,
        likes: 0,
        author: 'أنت',
      },
    ]);
    setNewComment('');
    showToast.success('تم إضافة التعليق!');
  };

  return (
    <Card className="space-y-6">
      <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2">
        <MessageSquare className="text-secondary-emerald" size={24} />
        المجتمع ({comments.length})
      </h2>

      {/* Comments */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {comments.map((comment) => (
          <motion.div
            key={comment.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-3 bg-surface-dark rounded-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="font-semibold text-text-primary text-sm">{comment.author}</p>
              <button className="text-text-secondary hover:text-danger flex items-center gap-1">
                <Heart size={14} />
                <span className="text-xs">{comment.likes}</span>
              </button>
            </div>
            <p className="text-text-secondary text-sm">{comment.text}</p>
          </motion.div>
        ))}
      </div>

      {/* Add Comment */}
      <div className="space-y-2 pt-4 border-t border-text-secondary/10">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="شارك رأيك..."
          className="w-full p-2 bg-surface-dark border border-text-secondary/20 rounded-lg text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-secondary-emerald/50 resize-none"
          rows={2}
        />
        <Button
          variant="primary"
          size="sm"
          onClick={handleAddComment}
          className="w-full flex items-center justify-center gap-2"
        >
          <Send size={16} />
          إضافة تعليق
        </Button>
      </div>
    </Card>
  );
};
