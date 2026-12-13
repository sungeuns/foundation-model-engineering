import { chapters } from './chapters.js';

// Part boundaries follow the canonical chapter order. Never copy the lesson inventory here.
const parts = [
  { start: 1, id: 'foundations', en: 'From tokens to attention', ko: '토큰에서 어텐션까지' },
  { start: 4, id: 'architecture', en: 'Transformers and MoE', ko: '트랜스포머와 MoE 설계' },
  { start: 6, id: 'training', en: 'Training and alignment', ko: '학습과 정렬' },
  { start: 11, id: 'serving', en: 'Multimodality and serving', ko: '멀티모달 모델과 서빙' },
  { start: 14, id: 'agents', en: 'RAG, reasoning and agents', ko: 'RAG, 추론과 에이전트' },
  { start: 17, id: 'research', en: 'Evaluation, safety and research', ko: '평가, 안전성과 최신 연구' },
];

export const readingParts = parts.map((part, i) => {
  const group = chapters.filter(ch => ch.id >= part.start && ch.id < (parts[i + 1]?.start ?? Infinity));
  return { ...part, chapters: group, range: `${part.start}–${group.at(-1).id}` };
});
