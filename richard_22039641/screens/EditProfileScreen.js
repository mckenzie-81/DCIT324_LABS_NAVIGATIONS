import { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { useProfile } from '../context/ProfileContext';

const inputStyle = { borderWidth: 1, padding: 8, marginBottom: 12 };

export default function EditProfileScreen({ route, navigation }) {
  const { setProfile } = useProfile();

  const [name, setName] = useState(route.params.name);
  const [bio, setBio] = useState(route.params.bio);
  const [programme, setProgramme] = useState(route.params.programme);

  const handleSave = () => {
    setProfile((prev) => ({ ...prev, name, bio, programme }));
    navigation.goBack();
  };

  return (
    <View style={{ padding: 16 }}>
      <Text>Name</Text>
      <TextInput value={name} onChangeText={setName} style={inputStyle} />

      <Text>Bio</Text>
      <TextInput value={bio} onChangeText={setBio} style={inputStyle} />

      <Text>Programme</Text>
      <TextInput value={programme} onChangeText={setProgramme} style={inputStyle} />

      <Button title="Save" onPress={handleSave} />
    </View>
  );
}
