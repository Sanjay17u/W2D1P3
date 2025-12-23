import React from 'react'
import { View, StyleSheet } from 'react-native'
import Card from './src/components/card.jsx'


const users = [
  { name: 'Sanjay', age: 26 },
  { name: 'Rahul', age: 27 },
  { name: 'Vikas', age: 24 }
];


function App() {
  return (
    <>
      <View style={styles.container}>
        {
          users.map(function (items, index) {
            return <Card
              key={index}
              name={items.name}
              age={items.age}
            />
          })
        }
      </View>
    </>
  )
}


export default App


const styles = StyleSheet.create({
  container: {
      flex: 1,
      flexWrap: 'wrap',
      backgroundColor: 'black', 
      // justifyContent: 'center',
      // alignItems: 'center',
    }
})