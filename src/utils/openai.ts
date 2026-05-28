/**
 * OpenAI API Service
 * Handles AI-powered responses for investment insights
 */

const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const API_BASE = 'https://api.openai.com/v1';

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface APIResponse {
  success: boolean;
  message?: string;
  error?: string;
}

/**
 * System prompt for the AI assistant
 * Defines the role and behavior of the assistant
 */
const SYSTEM_PROMPT = `أنت مساعد ذكي متخصص في تحليل الفرص الاستثمارية في سوريا. 
أنت تساعد المستثمرين على اتخاذ قرارات استثمارية مستنيرة من خلال:
- تحليل الفرص الاستثمارية وتقييم المخاطر
- مقارنة المحافظات السورية من حيث الإمكانيات الاستثمارية
- تقديم توصيات بناءً على ملف المستثمر
- شرح المؤشرات الاقتصادية والعوامل المؤثرة

الإجابة باللغة العربية بشكل دقيق واحترافي. كن مختصراً لكن شاملاً.`;

/**
 * Check if API key is configured
 */
export const isOpenAIConfigured = (): boolean => {
  return !!API_KEY;
};

/**
 * Get error message for unconfigured API
 */
export const getOpenAIConfigError = (): string => {
  return 'OpenAI API key is not configured. Please set VITE_OPENAI_API_KEY in your .env file.';
};

/**
 * Call OpenAI API with a user message
 * @param userMessage - The user's message
 * @param conversationHistory - Previous messages in the conversation
 * @returns The AI's response or an error
 */
export const callOpenAI = async (
  userMessage: string,
  conversationHistory: ChatMessage[] = []
): Promise<APIResponse> => {
  if (!isOpenAIConfigured()) {
    return {
      success: false,
      error: getOpenAIConfigError(),
    };
  }

  try {
    const messages: ChatMessage[] = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...conversationHistory,
      { role: 'user', content: userMessage },
    ];

    const response = await fetch(`${API_BASE}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages,
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return {
        success: false,
        error: errorData.error?.message || `API Error: ${response.status}`,
      };
    }

    const data = await response.json();
    const aiMessage = data.choices?.[0]?.message?.content;

    if (!aiMessage) {
      return {
        success: false,
        error: 'No response from OpenAI API',
      };
    }

    return {
      success: true,
      message: aiMessage,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return {
      success: false,
      error: `Failed to call OpenAI API: ${errorMessage}`,
    };
  }
};

/**
 * Generate investment recommendations
 * @param investorProfile - User's investment profile
 * @returns Personalized recommendations
 */
export const generateInvestmentRecommendations = async (
  investorProfile: string
): Promise<APIResponse> => {
  const prompt = `بناءً على الملف الاستثماري التالي، قدم التوصيات الأفضل:
${investorProfile}

قدم 3-4 توصيات محددة مع شرح السبب.`;

  return callOpenAI(prompt);
};

/**
 * Analyze governorate comparison
 * @param governorates - Array of governorate names
 * @returns Comparison analysis
 */
export const analyzeGovernorateComparison = async (
  governorates: string[]
): Promise<APIResponse> => {
  const prompt = `قارن بين المحافظات التالية من حيث الفرص الاستثمارية: ${governorates.join(', ')}
قدم مقارنة شاملة تغطي المميزات والتحديات والفرص المحتملة.`;

  return callOpenAI(prompt);
};

/**
 * Provide sector insights
 * @param sector - Investment sector
 * @returns Insights about the sector
 */
export const getSectorInsights = async (sector: string): Promise<APIResponse> => {
  const prompt = `قدم تحليلاً شاملاً عن فرص الاستثمار في قطاع ${sector} في سوريا:
- الوضع الحالي
- الفرص المتاحة
- المخاطر المحتملة
- التوصيات`;

  return callOpenAI(prompt);
};

/**
 * Get risk assessment
 * @param opportunity - Investment opportunity description
 * @returns Risk assessment
 */
export const getRiskAssessment = async (opportunity: string): Promise<APIResponse> => {
  const prompt = `قدم تقييماً شاملاً للمخاطر المرتبطة بالفرصة الاستثمارية التالية:
${opportunity}

اشمل:
- المخاطر السياسية
- المخاطر الاقتصادية
- مخاطر السوق
- التوصيات للتخفيف من المخاطر`;

  return callOpenAI(prompt);
};
