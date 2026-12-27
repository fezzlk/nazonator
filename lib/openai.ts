import OpenAI from 'openai';

// gpt-6-luna は Chat Completions で関数呼び出しを使う場合 reasoning_effort: 'none' が必須。
export const CHAT_MODEL_PARAMS = {
  model: 'gpt-6-luna',
  reasoning_effort: 'none',
} as const;

export function getOpenAIClient(apiKey: string): OpenAI {
  return new OpenAI({ apiKey });
}
