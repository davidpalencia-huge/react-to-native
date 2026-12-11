export type Chat = { id: string; name: string; last: string };
export type Message = { id: string; text: string; mine: boolean };

const NAMES = ['Ana', 'Luis', 'Marta', 'Diego', 'Sofía', 'Pablo', 'Lucía', 'Mateo'];
const LAST = [
  'See you tomorrow!',
  'Did you see the slides?',
  'Lunch at 2?',
  'Sending it now',
  'Thanks!',
];

// 500 chats on purpose: ScrollView draws all of them, FlatList does not.
export const chats: Chat[] = Array.from({ length: 500 }, (_, i) => ({
  id: String(i + 1),
  name: `${NAMES[i % NAMES.length]} ${i + 1}`,
  last: LAST[i % LAST.length],
}));

// Newest first, so it works with an inverted FlatList.
export function getMessages(): Message[] {
  return [
    { id: '6', text: 'Nice, talk later!', mine: false },
    { id: '5', text: 'It was great. Lists and navigation.', mine: true },
    { id: '4', text: 'How was the workshop?', mine: false },
    { id: '3', text: 'Yep, just finished', mine: true },
    { id: '2', text: 'Are you there?', mine: false },
    { id: '1', text: 'Hey!', mine: false },
  ];
}
