import { View, Text, Button } from 'react-native';
import { useProfile } from '../context/ProfileContext';

export default function ProfileScreen({ navigation }) {
  const { profile } = useProfile();

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, marginBottom: 12 }}>Profile</Text>
      <Text>Name: {profile.name}</Text>
      <Text>Index Number: {profile.indexNumber}</Text>
      <Text>Programme: {profile.programme}</Text>
      <Text>Level: {profile.level}</Text>
      <Text>Bio: {profile.bio}</Text>
      <View style={{ marginTop: 24 }}>
        <Button
          title="Edit Profile"
          onPress={() => navigation.navigate('EditProfile', { ...profile })}
        />
      </View>
    </View>
  );
}
