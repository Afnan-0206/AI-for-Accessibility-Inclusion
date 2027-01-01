const Document = require('../models/Document');
const { z } = require('zod');

// Tests may explicitly inject a synthetic service. Production never falls back to examples.
let injectedService = null;
let aiServiceInstance = null;
const importAiService = () => import('./ai/aiService.js');
let serviceLoader = importAiService;
const messages = {
  en: 'Document analysis is unavailable. Please try again later. No result was saved.',
  hi: 'दस्तावेज़ का विश्लेषण उपलब्ध नहीं है। कृपया बाद में पुनः प्रयास करें। कोई परिणाम सहेजा नहीं गया।',
  kn: 'ದಾಖಲೆ ವಿಶ್ಲೇಷಣೆ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ. ಯಾವುದೇ ಫಲಿತಾಂಶ ಉಳಿಸಲಾಗಿಲ್ಲ.'
};

function unavailable(language) {
  const error = new Error(messages[language] || messages.en);
  error.statusCode = 503;
  error.code = 'ANALYSIS_UNAVAILABLE';
  return error;
}

const analysisShape = z.object({
  documentType: z.string().trim().min(1),
  title: z.string().trim().min(1),
  summary: z.string().trim().min(1),
  urgency: z.enum(['high', 'medium', 'low']),
  actions: z.array(z.string()),
  deadlines: z.array(z.string()),
  documentsNeeded: z.array(z.string()),
  amounts: z.array(z.string()),
  warnings: z.array(z.string())
});

const loadAiService = async () => {
  if (injectedService) return injectedService;
  if (!process.env.GEMINI_API_KEY?.trim()) throw new Error('AI is unconfigured');
  if (!aiServiceInstance) {
    const mod = await serviceLoader();
    if (typeof mod.analyzeDocument !== 'function' || typeof mod.answerQuestion !== 'function') {
      throw new Error('AI service is unavailable');
    }
    aiServiceInstance = mod;
  }
  return aiServiceInstance;
};

const setAiService = (customService) => {
  if (process.env.NODE_ENV !== 'test') throw new Error('AI injection is test-only');
  injectedService = customService;
  aiServiceInstance = null;
  serviceLoader = importAiService;
};

const setAiServiceLoader = (customLoader) => {
  if (process.env.NODE_ENV !== 'test') throw new Error('AI injection is test-only');
  injectedService = null;
  aiServiceInstance = null;
  serviceLoader = customLoader;
};

const analyzeDocument = async ({ buffer, mimeType, language }) => {
  try {
    const service = await loadAiService();
    return analysisShape.parse(await service.analyzeDocument({ buffer, mimeType, language }));
  } catch {
    throw unavailable(language);
  }
};

const answerQuestion = async ({ analysis, question, language }) => {
  try {
    const service = await loadAiService();
    const answer = await service.answerQuestion({ analysis, question, language });
    return z.string().trim().min(1).parse(answer);
  } catch {
    throw unavailable(language);
  }
};

const createAndAnalyzeDocument = async ({ userId, fileName, language, buffer, mimeType }) => {
  const analysis = await analyzeDocument({
    buffer,
    mimeType,
    language
  });

  const document = await Document.create({
    userId,
    fileName,
    language,
    analysis
  });

  return document;
};

const getUserDocuments = async (userId) => {
  return await Document.findByUserId(userId);
};

const getUserDocumentById = async (documentId, userId) => {
  return await Document.findByIdAndUserId(documentId, userId);
};

const deleteUserDocument = async (documentId, userId) => {
  return await Document.deleteByIdAndUserId(documentId, userId);
};

const askDocumentQuestion = async ({ documentId, userId, question, language }) => {
  const doc = await Document.findByIdAndUserId(documentId, userId);
  if (!doc) {
    return null;
  }

  const answer = await answerQuestion({
    analysis: doc.analysis,
    question,
    language
  });

  return answer;
};

module.exports = {
  analyzeDocument,
  answerQuestion,
  setAiService,
  setAiServiceLoader,
  createAndAnalyzeDocument,
  getUserDocuments,
  getUserDocumentById,
  deleteUserDocument,
  askDocumentQuestion
};
