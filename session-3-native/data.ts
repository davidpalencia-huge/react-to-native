export type Chat = { id: string; name: string; last: string };
export type Role = 'user' | 'agent';
export type Message = { id: string; text: string; role: Role };

const TOPICS = [
  'Plan a trip to Lisbon',
  'Fix my CSS grid',
  'Summarize this article',
  'Write a SQL query',
  'Explain closures',
  'Draft a cover letter',
  'Debug a null pointer',
  'Weekly dinner ideas',
];

const PREVIEWS = [
  'Here is a short plan you can adjust.',
  'Try wrapping it in a container first.',
  'The main point is in the second paragraph.',
  'This query joins both tables on id.',
  'A closure keeps access to its outer scope.',
];

// 500 conversations on purpose: ScrollView draws all of them, FlatList does not.
export const chats: Chat[] = Array.from({ length: 500 }, (_, i) => ({
  id: String(i + 1),
  name: `${TOPICS[i % TOPICS.length]} #${i + 1}`,
  last: PREVIEWS[i % PREVIEWS.length],
}));

// Newest first, so it works with an inverted FlatList.
export function getMessages(): Message[] {
  return [
    { id: '4', role: 'agent', text: 'Of course. Tell me what you are working on.' },
    { id: '3', role: 'user', text: 'Can you help me with something?' },
    { id: '2', role: 'agent', text: 'Hi! I am your agent. How can I help?' },
    { id: '1', role: 'user', text: 'Hello' },
  ];
}

// The agent is simulated: no network and no API key. It matches keywords.
const REPLIES: { match: RegExp; reply: string }[] = [
  { match: /\b(hi|hello|hey)\b/i, reply: 'Hello! What are we working on today?' },
  {
    match: /list|scroll|render|slow|freez/i,
    reply: 'For long lists use FlatList. It only draws the rows on screen.',
  },
  {
    match: /navigat|screen|route|param/i,
    reply: 'Use a stack navigator. navigation.navigate moves forward and params carry the data.',
  },
  {
    match: /text|view|div|html|tag/i,
    reply: 'View replaces div, and all text goes inside a Text component.',
  },
];

const FALLBACKS = [
  'Interesting. Tell me a bit more.',
  'Got it. What would you like to try first?',
  'I can help with that. Can you give me an example?',
];

export function getAgentReply(prompt: string): string {
  const hit = REPLIES.find(r => r.match.test(prompt));
  return hit ? hit.reply : FALLBACKS[prompt.length % FALLBACKS.length];
}
