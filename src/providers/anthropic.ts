import type { ProviderAdapter } from '../live.js';

export const anthropic: ProviderAdapter = {
  endpoint: 'https://api.anthropic.com/v1/messages',
  keyEnv: 'ANTHROPIC_API_KEY',
  request: (key, model, prompt) => ({
    headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01' },
    body: { model, messages: [{ role: 'user', content: prompt }], stream: true, max_tokens: 128 },
  }),
  read(data, event) {
    const frame = JSON.parse(data);
    if (event === 'error' || frame.type === 'error') return { error: true };
    if (frame.type === 'content_block_delta' && frame.delta?.type === 'text_delta') {
      return { text: frame.delta.text };
    }
    if (frame.type === 'message_delta') return { outputTokens: frame.usage?.output_tokens };
    return { done: frame.type === 'message_stop' };
  },
};
