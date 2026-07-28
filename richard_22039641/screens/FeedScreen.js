import { Text, ScrollView, Pressable } from 'react-native';

const EVENTS = [
  { id: '1', title: 'SRC Week Celebration', date: '05 Feb 2026', description: 'A week of activities including a health walk, jollof night and the SRC dinner at the Great Hall.' },
  { id: '2', title: 'Inter-Hall Games', date: '11 Feb 2026', description: 'Legon Hall faces Commonwealth Hall in the opening football fixture at the Sports Stadium.' },
  { id: '3', title: 'DCIT Tech Talk', date: '18 Feb 2026', description: 'Industry engineers discuss careers in mobile development. Open to all Computer Science students.' },
  { id: '4', title: 'Hall Week Dinner', date: '24 Feb 2026', description: 'Annual hall dinner and awards night. Tickets available from your hall JCR executives.' },
  { id: '5', title: 'Exam Timetable Released', date: '02 Mar 2026', description: 'The end of semester examination timetable is now available on the student portal.' },
];

export default function FeedScreen({ navigation }) {
  return (
    <ScrollView style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, marginBottom: 12 }}>Campus Feed</Text>
      {EVENTS.map((e) => (
        <Pressable
          key={e.id}
          onPress={() => navigation.navigate('EventDetails', { event: e })}
          style={{ marginBottom: 16 }}
        >
          <Text>{e.title}</Text>
          <Text>{e.date}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
