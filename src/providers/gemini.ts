import type { ProviderAdapter } from '../live.js';

export const gemini: ProviderAdapter = {
  endpoint: 'https://generativelanguage.googleapis.com',
  keyEnv: 'GEMINI_API_KEY',
  request: (key, model, prompt) => ({
    path: `/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`,
    headers: { 'x-goog-api-key': key },
    body: { contents: [{ role: 'user', parts: [{ text: prompt }] }] },
  }),
  read(data, event) {
    const frame = JSON.parse(data);
    if (event === 'error' || frame.error || frame.promptFeedback?.blockReason) return { error: true };
    const candidate = frame.candidates?.[0];
    const text = candidate?.content?.parts?.filter((part: { thought?: boolean }) => !part.thought)
      .map((part: { text?: string }) => part.text).join('');
    return { text, outputTokens: frame.usageMetadata?.candidatesTokenCount, done: Boolean(candidate?.finishReason) };
  },
};
