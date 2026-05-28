import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ThumbsUp, ThumbsDown } from 'lucide-react';

interface VoteButtonsProps {
  opportunityId: string;
  initialUpvotes?: number;
  initialDownvotes?: number;
  onVote?: (id: string, voteType: 'up' | 'down') => void;
}

export const VoteButtons: React.FC<VoteButtonsProps> = ({
  opportunityId,
  initialUpvotes = 0,
  initialDownvotes = 0,
  onVote,
}) => {
  const [upvotes, setUpvotes] = useState(initialUpvotes);
  const [downvotes, setDownvotes] = useState(initialDownvotes);
  const [userVote, setUserVote] = useState<'up' | 'down' | null>(null);

  const handleVote = (type: 'up' | 'down') => {
    if (userVote === type) {
      if (type === 'up') setUpvotes(upvotes - 1);
      else setDownvotes(downvotes - 1);
      setUserVote(null);
    } else {
      if (userVote === 'up') setUpvotes(upvotes - 1);
      else if (userVote === 'down') setDownvotes(downvotes - 1);

      if (type === 'up') setUpvotes(upvotes + 1);
      else setDownvotes(downvotes + 1);
      setUserVote(type);
    }
    onVote?.(opportunityId, type);
  };

  return (
    <div className="flex items-center gap-2">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => handleVote('up')}
        className={`flex items-center gap-1 px-3 py-1 rounded-lg transition-all ${
          userVote === 'up'
            ? 'bg-success text-white'
            : 'bg-surface-dark text-text-secondary hover:bg-surface-dark/80'
        }`}
      >
        <ThumbsUp size={16} />
        <span className="text-sm">{upvotes}</span>
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => handleVote('down')}
        className={`flex items-center gap-1 px-3 py-1 rounded-lg transition-all ${
          userVote === 'down'
            ? 'bg-danger text-white'
            : 'bg-surface-dark text-text-secondary hover:bg-surface-dark/80'
        }`}
      >
        <ThumbsDown size={16} />
        <span className="text-sm">{downvotes}</span>
      </motion.button>
    </div>
  );
};
