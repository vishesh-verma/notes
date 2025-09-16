import { useState } from 'react';
import {
  FlatList,
  View,
  Button,
  Text,
  TextInput,
  StyleSheet,
  Image,
  Alert,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { launchImageLibrary } from 'react-native-image-picker';
// import AsyncStorage from '@react-native-async-storage/async-storage';
import { useContext } from 'react';
import { NoteContext } from '../store/NoteContext';

function EditNotes({ route, navigation }) {
  const { updateNotes } = useContext(NoteContext);
  const data = route.params ? route.params.note : null;

  const [note, setNote] = useState(data?.description || '');
  const [photo, setPhoto] = useState(data?.photo || '');
  const [title, setTitle] = useState(data?.title || '');

  const requestPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES ||
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const pickImage = async () => {
    console.log('I am here');
    const hasPermission = await requestPermission();
    if (!hasPermission) {
      Alert.alert('Permission required', 'Please allow access to photos');
      return;
    }

    launchImageLibrary({ mediaType: 'photo', quality: 1 }, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        setPhoto(response.assets[0].uri || null);
      }
    });
  };

  const handleChange = () => {
    updateNotes(data, { description: note, photo: photo, title: title });
    navigation.goBack();
  };
  console.log(photo);

  return (
    <View>
      {!data && (
        <TextInput
          style={styles.input}
          multiline={true} // Allows multiple lines of text
          placeholder="Title"
          value={title}
          onChangeText={setTitle}
        />
      )}
      <TextInput
        style={styles.input}
        multiline={true} // Allows multiple lines of text
        placeholder="Description"
        value={note}
        onChangeText={setNote}
      />
      <Button title="choose photo" onPress={pickImage} />
      {photo && (
        <Image
          source={{
            uri:
              'https://blobtest2412.blob.core.windows.net/container1/1757863198199-1?sv=2024-11-04&ss=bfqt&srt=sco&sp=rwdlacupiytfx&se=2025-09-14T23:15:34Z&st=2025-09-14T15:00:34Z&spr=https,http&sig=8ZFx4JMIeo3w6fmyrlvCExpbUMZCKLeZs%2BZ5SQ9qHMA%3D',
          }}
          style={styles.image}
          resizeMode="cover"
        />
      )}
      <Button title="save" onPress={handleChange} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  image: { marginTop: 20, width: 200, height: 200, borderRadius: 10 },
  input: {
    height: 200,
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    textAlignVertical: 'top', // Aligns text to the top for multiline input
  },
});

export default EditNotes;
