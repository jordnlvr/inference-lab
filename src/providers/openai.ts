import type { ProviderAdapter } from '../live.js';

export const openai: ProviderAdapter = {
  endpoint: 'https://api.openai.com/v1/chat/completions',
  keyEnv: 'OPENAI_API_KEY',
  request: (key, model, prompt) => ({
    headers: { Authorization: `Bearer ${key}` },
    body: { model, messages: [{ role: 'user', content: prompt }], stream: true, stream_options: { include_usage: true } },
  }),
  read(data, event) {
    if (data === '[DONE]') return { done: true };
    const frame = JSON.parse(data);
    if (event === 'error' || frame.error) return { error: true };
    return { text: frame.choices?.[0]?.delta?.content, outputTokens: frame.usage?.completion_tokens };
  },
};
