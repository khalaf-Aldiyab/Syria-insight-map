import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { MessageCircle, Send, Loader } from 'lucide-react';
import { showToast } from '../ui/Toast';
import { callOpenAI, isOpenAIConfigured } from '../../utils/openai';

interface ChatMessage {
  text: string;
  isAI: boolean;
  timestamp: Date;
}

interface ChatBubbleProps {
  message: string;
  isAI?: boolean;
  timestamp?: Date;
  isLoading?: boolean;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  message,
  isAI = false,
  timestamp = new Date(),
  isLoading = false,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isAI ? 'justify-start' : 'justify-end'} mb-4`}
    >
      <div
        className={`max-w-xs px-4 py-2 rounded-lg ${
          isAI
            ? 'bg-secondary-emerald/20 text-text-primary'
            : 'bg-secondary-emerald text-white'
        }`}
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <Loader size={16} className="animate-spin" />
            <p className="text-sm">جاري معالجة الطلب...</p>
          </div>
        ) : (
          <>
            <p className="text-sm">{message}</p>
            <p className={`text-xs ${isAI ? 'text-text-secondary' : 'text-white/70'} mt-1`}>
              {timestamp.toLocaleTimeString('ar')}
            </p>
          </>
        )}
      </div>
    </motion.div>
  );
};

interface AIAssistantProps {
  onClose?: () => void;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      text: 'مرحباً! أنا مساعدك الذكي في تحليل الفرص الاستثمارية. كيف يمكنني مساعدتك؟',
      isAI: true,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const showApiWarning = !isOpenAIConfigured();
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    if (!isOpenAIConfigured()) {
      showToast.error('OpenAI API key is not configured');
      return;
    }

    // Add user message
    const userMessage = input;
    setMessages((prev) => [
      ...prev,
      { text: userMessage, isAI: false, timestamp: new Date() },
    ]);
    setInput('');
    setIsLoading(true);

    try {
      // Convert messages to OpenAI format
      const conversationHistory = messages
        .filter((m) => m.text !== 'جاري معالجة الطلب...')
        .map((m) => ({
          role: (m.isAI ? 'assistant' : 'user') as 'assistant' | 'user',
          content: m.text,
        }));

      const response = await callOpenAI(userMessage, conversationHistory);

      if (response.success && response.message) {
        setMessages((prev) => [
          ...prev,
          {
            text: response.message!,
            isAI: true,
            timestamp: new Date(),
          },
        ]);
      } else {
        showToast.error(response.error || 'خطأ في الحصول على الرد');
        setMessages((prev) => [
          ...prev,
          {
            text: `خطأ: ${response.error}`,
            isAI: true,
            timestamp: new Date(),
          },
        ]);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      showToast.error(errorMessage);
      setMessages((prev) => [
        ...prev,
        {
          text: `خطأ: ${errorMessage}`,
          isAI: true,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="space-y-4 max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2">
          <MessageCircle className="text-secondary-emerald" size={28} />
          المساعد الذكي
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

      {showApiWarning && (
        <div className="p-3 bg-yellow-500/20 border border-yellow-500/50 rounded-lg text-sm text-yellow-600">
          ⚠️ لم يتم تكوين OpenAI API. الرجاء إضافة VITE_OPENAI_API_KEY في ملف .env
        </div>
      )}

      {/* Chat Area */}
      <div className="h-96 overflow-y-auto space-y-4 p-4 bg-surface-dark/50 rounded-lg">
        {messages.map((msg, i) => (
          <ChatBubble
            key={i}
            message={msg.text}
            isAI={msg.isAI}
            timestamp={msg.timestamp}
          />
        ))}
        {isLoading && (
          <ChatBubble
            message=""
            isAI={true}
            isLoading={true}
          />
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="اكتب سؤالك هنا..."
          disabled={isLoading || !isOpenAIConfigured()}
          className="flex-1 px-4 py-2 bg-surface-card border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-secondary-emerald/50 disabled:opacity-50"
        />
        <Button
          variant="primary"
          onClick={handleSend}
          disabled={isLoading || !isOpenAIConfigured()}
          className="px-4"
        >
          {isLoading ? <Loader size={20} className="animate-spin" /> : <Send size={20} />}
        </Button>
      </div>
    </Card>
  );
};
