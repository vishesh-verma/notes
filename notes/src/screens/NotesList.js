import { useState, useContext, use, useEffect } from 'react';
import { FlatList, View, Button, Text, TouchableOpacity } from 'react-native';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { NoteContext } from '../store/NoteContext';

function NotesList({ navigation }) {
  //   const navigation = useNavigation();
  const isFocused = useIsFocused();
  const { notes } = useContext(NoteContext);
  // const [data, setData] = useState(notes);
  // useEffect(() => {
  //   isFocused ? setData(notes) : null;
  //   // setData(notes);
  //   // console.log(notes, 'notes');
  // }, [notes]);

  console.log(notes, 'notes');
  const text = 'a';

  //   const [notes, setNotes] = useState()
  const renderItems = items => {
    console.log(items, 'items');
    return (
      <View>
        <Button
          title="Create new note"
          onPress={() => navigation.navigate('EditNotes')}
        ></Button>
        {items.length ? (
          // items.map((item, index) => {
          //   return (
          //     <TouchableOpacity
          //       onPress={() => navigation.navigate('EditNotes', { note: item })}
          //     >
          //       <Text key={index}>{item.title}</Text>;
          //     </TouchableOpacity>
          //   );
          // })
          <FlatList
            data={items} // the array of items
            keyExtractor={item => item.id} // unique key for each item
            renderItem={({ item }) => (
              <View style={{ padding: 15, borderBottomWidth: 1 }}>
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('EditNotes', { note: item })
                  }
                >
                  <Text>{item.title}</Text>;
                </TouchableOpacity>
              </View>
            )}
          />
        ) : (
          <Text>You have no Notes Create new Notes..</Text>
        )}
      </View>
    );
  };
  return <View>{renderItems(notes)}</View>;
}

export default NotesList;
