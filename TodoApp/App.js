// App.js

// Step 1: Import everything we need
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  FlatList,
  SafeAreaView
} from 'react-native';

// This is your main App component
export default function App() {

  // Step 2: Set up our "state"
  // 'text' will remember what the user is typing
  const [text, setText] = useState('');

  // 'todos' will remember the list of to-do items
  const [todos, setTodos] = useState([]);

  // Step 3: Create functions to handle events
  const handleAddTodo = () => {
    // Don't add empty to-dos
    if (text.length === 0) return;

    // Use the 'setTodos' function to add the new to-do
    // We create a new array with all the ...oldTodos, plus the new one
    setTodos( (oldTodos) => [
      ...oldTodos,
      { id: Math.random().toString(), value: text }
    ]);

    // Clear the text input
    setText('');
  };

  // Step 4: This is the UI! (It's called JSX)
  return (
      <SafeAreaView style={styles.container}>
        <View style={styles.inputContainer}>
          <TextInput
              style={styles.input}
              placeholder="dogwater"
              onChangeText={ (newText) => setText(newText) } // Updates 'text' state on every keystroke
              value={text} // Binds the input's value to our 'text' state
          />
          <Button
              title="Add"
              onPress={handleAddTodo} // Calls our function when pressed
          />
        </View>

        <FlatList
            style={styles.list}
            data={todos} // The list of items to display
            keyExtractor={ (item) => item.id } // How to identify each item
            renderItem={ (itemData) => (
                <View style={styles.todoItem}>
                  <Text>{itemData.item.value}</Text>
                </View>
            )}
        />
      </SafeAreaView>
  );
}

// Step 5: This is your CSS (but in JavaScript)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    marginRight: 10,
    backgroundColor: '#fff',
  },
  list: {
    flex: 1,
  },
  todoItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 5,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#eee',
  },
});