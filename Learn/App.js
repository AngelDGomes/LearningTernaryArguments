import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, Pressable, Button, ScrollView } from 'react-native';

const App = () => {

  const [number, setNumber] = useState(1);

  const changenumber = () => {
    if (number < 10) {
      setNumber(number + 1);
    } else {
      setNumber(1);
    }
  };

  return (
    <View>
  <Pressable onPress={() => changenumber()}>
       
        <Text
     
          style={
              // Argument -- Inside of a Style Tag
            number === 1
              ? styles.paragraph
              : number === 2
              ? styles.paragraphred
              : styles.paragraphgreen
          }>
        This is my first interest. this is {number}
        </Text>
      </Pressable>
 <ScrollView>
 {number === 4 ? <View style={styles.container1}>
      <Text style={styles.paragraph}>
        YOUR MOM!!!
      </Text>
    </View> : number === 9 ?<View style={styles.container2}>
      <Text style={styles.paragraph}>
       Eat my shorts
      </Text>
    </View>: number === 7 ? <View style={styles.container3}>
      <Text style={styles.paragraph}>
        You can see your nose
      </Text>
    </View>: number === 3 ? <View style={styles.container4}>
      <Text style={styles.paragraph}>
        Splinter in your nail
      </Text>
    </View>: number === 6 ? <View style={styles.container5}>
      <Text style={styles.paragraph}>
        Nails on a chalkboard
      </Text>
    </View>: number === 5 ? <View style={styles.container6}>
      <Text style={styles.paragraph}>
        You feel itchy
      </Text>
    </View>: number === 8 ? <View style={styles.container7}>
      <Text style={styles.paragraph}>
        You can feel your clothes
      </Text>
    </View>: number === 2 ? <View style={styles.container8}>
      <Text style={styles.paragraph}>
        ALL I WANT FOR CHRISMAS IS YOUUUUUUUUUUU!!!!!!!
      </Text>
    </View>: number === 1 ? <View style={styles.container9}>
      <Text style={styles.paragraph}>
        Get recked nerd
      </Text>
    </View> : <View style={styles.container10}>
      <Text style={styles.paragraph}>
        Got any grapes
      </Text>
    </View>}
     {number === 2 ? <View style={styles.container1}>
      <Text style={styles.paragraph}>
        YOUR MOM!!!
      </Text>
    </View> : number === 4 ?<View style={styles.container2}>
      <Text style={styles.paragraph}>
       Eat my shorts
      </Text>
    </View>: number === 1 ? <View style={styles.container3}>
      <Text style={styles.paragraph}>
        You can see your nose
      </Text>
    </View>: number === 9 ? <View style={styles.container4}>
      <Text style={styles.paragraph}>
        Splinter in your nail
      </Text>
    </View>: number === 3 ? <View style={styles.container5}>
      <Text style={styles.paragraph}>
        Nails on a chalkboard
      </Text>
    </View>: number === 8 ? <View style={styles.container6}>
      <Text style={styles.paragraph}>
        You feel itchy
      </Text>
    </View>: number === 7 ? <View style={styles.container7}>
      <Text style={styles.paragraph}>
        You can feel your clothes
      </Text>
    </View>: number === 10 ? <View style={styles.container8}>
      <Text style={styles.paragraph}>
        ALL I WANT FOR CHRISMAS IS YOUUUUUUUUUUU!!!!!!!
      </Text>
    </View>: number === 6 ? <View style={styles.container9}>
      <Text style={styles.paragraph}>
        Get recked nerd
      </Text>
    </View> : <View style={styles.container10}>
      <Text style={styles.paragraph}>
        Got any grapes
      </Text>
    </View>}
         {number === 9 ? <View style={styles.container1}>
      <Text style={styles.paragraph}>
        YOUR MOM!!!
      </Text>
    </View> : number === 2 ?<View style={styles.container2}>
      <Text style={styles.paragraph}>
       Eat my shorts
      </Text>
    </View>: number === 8 ? <View style={styles.container3}>
      <Text style={styles.paragraph}>
        You can see your nose
      </Text>
    </View>: number === 10 ? <View style={styles.container4}>
      <Text style={styles.paragraph}>
        Splinter in your nail
      </Text>
    </View>: number === 4 ? <View style={styles.container5}>
      <Text style={styles.paragraph}>
        Nails on a chalkboard
      </Text>
    </View>: number === 7 ? <View style={styles.container6}>
      <Text style={styles.paragraph}>
        You feel itchy
      </Text>
    </View>: number === 3 ? <View style={styles.container7}>
      <Text style={styles.paragraph}>
        You can feel your clothes
      </Text>
    </View>: number === 6 ? <View style={styles.container8}>
      <Text style={styles.paragraph}>
        ALL I WANT FOR CHRISMAS IS YOUUUUUUUUUUU!!!!!!!
      </Text>
    </View>: number === 5 ? <View style={styles.container9}>
      <Text style={styles.paragraph}>
        Get recked nerd
      </Text>
    </View> : <View style={styles.container10}>
      <Text style={styles.paragraph}>
        Got any grapes
      </Text>
    </View>}
    {number === 8 ? <View style={styles.container1}>
      <Text style={styles.paragraph}>
        YOUR MOM!!!
      </Text>
    </View> : number === 1 ?<View style={styles.container2}>
      <Text style={styles.paragraph}>
       Eat my shorts
      </Text>
    </View>: number === 3 ? <View style={styles.container3}>
      <Text style={styles.paragraph}>
        You can see your nose
      </Text>
    </View>: number === 5 ? <View style={styles.container4}>
      <Text style={styles.paragraph}>
        Splinter in your nail
      </Text>
    </View>: number === 7 ? <View style={styles.container5}>
      <Text style={styles.paragraph}>
        Nails on a chalkboard
      </Text>
    </View>: number === 6 ? <View style={styles.container6}>
      <Text style={styles.paragraph}>
        You feel itchy
      </Text>
    </View>: number === 10 ? <View style={styles.container7}>
      <Text style={styles.paragraph}>
        You can feel your clothes
      </Text>
    </View>: number === 9 ? <View style={styles.container8}>
      <Text style={styles.paragraph}>
        ALL I WANT FOR CHRISMAS IS YOUUUUUUUUUUU!!!!!!!
      </Text>
    </View>: number === 2 ? <View style={styles.container9}>
      <Text style={styles.paragraph}>
        Get recked nerd
      </Text>
    </View> : <View style={styles.container10}>
      <Text style={styles.paragraph}>
        Got any grapes
      </Text>
    </View>}
    {number === 1 ? <View style={styles.container1}>
      <Text style={styles.paragraph}>
       YOUR MOM!!!
      </Text>
    </View> : number === 6 ?<View style={styles.container2}>
      <Text style={styles.paragraph}>
       Eat my shorts
      </Text>
    </View>: number === 2 ? <View style={styles.container3}>
      <Text style={styles.paragraph}>
        You can see your nose
      </Text>
    </View>: number === 8 ? <View style={styles.container4}>
      <Text style={styles.paragraph}>
        Splinter in your nail
      </Text>
    </View>: number === 9 ? <View style={styles.container5}>
      <Text style={styles.paragraph}>
        Nails on a chalkboard
      </Text>
    </View>: number === 4 ? <View style={styles.container6}>
      <Text style={styles.paragraph}>
        You feel itchy
      </Text>
    </View>: number === 5 ? <View style={styles.container7}>
      <Text style={styles.paragraph}>
        You can feel your clothes
      </Text>
    </View>: number === 3 ? <View style={styles.container8}>
      <Text style={styles.paragraph}>
        ALL I WANT FOR CHRISMAS IS YOUUUUUUUUUUU!!!!!!!
      </Text>
    </View>: number === 10 ? <View style={styles.container9}>
      <Text style={styles.paragraph}>
        Get recked nerd
      </Text>
    </View> : <View style={styles.container10}>
      <Text style={styles.paragraph}>
        Got any grapes
      </Text>
    </View>}
    {number === 10 ? <View style={styles.container1}>
      <Text style={styles.paragraph}>
        YOUR MOM!!!
      </Text>
    </View> : number === 5 ?<View style={styles.container2}>
      <Text style={styles.paragraph}>
       Eat my shorts
      </Text>
    </View>: number === 9 ? <View style={styles.container3}>
      <Text style={styles.paragraph}>
        You can see your nose
      </Text>
    </View>: number === 6 ? <View style={styles.container4}>
      <Text style={styles.paragraph}>
        Splinter in your nail
      </Text>
    </View>: number === 8 ? <View style={styles.container5}>
      <Text style={styles.paragraph}>
        Nails on a chalkboard
      </Text>
    </View>: number === 1 ? <View style={styles.container6}>
      <Text style={styles.paragraph}>
        You feel itchy
      </Text>
    </View>: number === 4 ? <View style={styles.container7}>
      <Text style={styles.paragraph}>
        You can feel your clothes
      </Text>
    </View>: number === 7 ? <View style={styles.container8}>
      <Text style={styles.paragraph}>
        ALL I WANT FOR CHRISMAS IS YOUUUUUUUUUUU!!!!!!!
      </Text>
    </View>: number === 3 ? <View style={styles.container9}>
      <Text style={styles.paragraph}>
        Get recked nerd
      </Text>
    </View> : <View style={styles.container10}>
      <Text style={styles.paragraph}>
        Got any grapes
      </Text>
    </View>}
    {number === 7 ? <View style={styles.container1}>
      <Text style={styles.paragraph}>
        YOUR MOM!!!
      </Text>
    </View> : number === 8 ?<View style={styles.container2}>
      <Text style={styles.paragraph}>
       Eat my shorts
      </Text>
    </View>: number === 5 ? <View style={styles.container3}>
      <Text style={styles.paragraph}>
        You can see your nose
      </Text>
    </View>: number === 4 ? <View style={styles.container4}>
      <Text style={styles.paragraph}>
        Splinter in your nail
      </Text>
    </View>: number === 2 ? <View style={styles.container5}>
      <Text style={styles.paragraph}>
        Nails on a chalkboard
      </Text>
    </View>: number === 10 ? <View style={styles.container6}>
      <Text style={styles.paragraph}>
        You feel itchy
      </Text>
    </View>: number === 6 ? <View style={styles.container7}>
      <Text style={styles.paragraph}>
        You can feel your clothes
      </Text>
    </View>: number === 1 ? <View style={styles.container8}>
      <Text style={styles.paragraph}>
        ALL I WANT FOR CHRISMAS IS YOUUUUUUUUUUU!!!!!!!
      </Text>
    </View>: number === 9 ? <View style={styles.container9}>
      <Text style={styles.paragraph}>
        Get recked nerd
      </Text>
    </View> : <View style={styles.container10}>
      <Text style={styles.paragraph}>
        Got any grapes
      </Text>
    </View>}
    {number === 3 ? <View style={styles.container1}>
      <Text style={styles.paragraph}>
       YOUR MOM!!!
      </Text>
    </View> : number === 10 ?<View style={styles.container2}>
      <Text style={styles.paragraph}>
       Eat my shorts
      </Text>
    </View>: number === 4 ? <View style={styles.container3}>
      <Text style={styles.paragraph}>
        You can see your nose
      </Text>
    </View>: number === 7 ? <View style={styles.container4}>
      <Text style={styles.paragraph}>
        Splinter in your nail
      </Text>
    </View>: number === 1 ? <View style={styles.container5}>
      <Text style={styles.paragraph}>
        Nails on a chalkboard
      </Text>
    </View>: number === 9 ? <View style={styles.container6}>
      <Text style={styles.paragraph}>
        You feel itchy
      </Text>
    </View>: number === 2 ? <View style={styles.container7}>
      <Text style={styles.paragraph}>
        You can feel your clothes
      </Text>
    </View>: number === 5 ? <View style={styles.container8}>
      <Text style={styles.paragraph}>
        ALL I WANT FOR CHRISMAS IS YOUUUUUUUUUUU!!!!!!!
      </Text>
    </View>: number === 8 ? <View style={styles.container9}>
      <Text style={styles.paragraph}>
        Get recked nerd
      </Text>
    </View> : <View style={styles.container10}>
      <Text style={styles.paragraph}>
        Got any grapes
      </Text>
    </View>}
    {number === 6 ? <View style={styles.container1}>
      <Text style={styles.paragraph}>
        YOUR MOM!!!
      </Text>
    </View> : number === 7 ?<View style={styles.container2}>
      <Text style={styles.paragraph}>
       Eat my shorts
      </Text>
    </View>: number === 10 ? <View style={styles.container3}>
      <Text style={styles.paragraph}>
        You can see your nose
      </Text>
    </View>: number === 2 ? <View style={styles.container4}>
      <Text style={styles.paragraph}>
        Splinter in your nail
      </Text>
    </View>: number === 5 ? <View style={styles.container5}>
      <Text style={styles.paragraph}>
        Nails on a chalkboard
      </Text>
    </View>: number === 3 ? <View style={styles.container6}>
      <Text style={styles.paragraph}>
        You feel itchy
      </Text>
    </View>: number === 1 ? <View style={styles.container7}>
      <Text style={styles.paragraph}>
        You can feel your clothes
      </Text>
    </View>: number === 8 ? <View style={styles.container8}>
      <Text style={styles.paragraph}>
        ALL I WANT FOR CHRISMAS IS YOUUUUUUUUUUU!!!!!!!
      </Text>
    </View>: number === 4 ? <View style={styles.container9}>
      <Text style={styles.paragraph}>
        Get recked nerd
      </Text>
    </View> : <View style={styles.container10}>
      <Text style={styles.paragraph}>
        Got any grapes
      </Text>
    </View>}
    {number === 5 ? <View style={styles.container1}>
      <Text style={styles.paragraph}>
        YOUR MOM!!!
      </Text>
    </View> : number === 3 ?<View style={styles.container2}>
      <Text style={styles.paragraph}>
       Eat my shorts
      </Text>
    </View>: number === 6 ? <View style={styles.container3}>
      <Text style={styles.paragraph}>
        You can see your nose
      </Text>
    </View>: number === 1 ? <View style={styles.container4}>
      <Text style={styles.paragraph}>
        Splinter in your nail
      </Text>
    </View>: number === 10 ? <View style={styles.container5}>
      <Text style={styles.paragraph}>
        Nails on a chalkboard
      </Text>
    </View>: number === 2 ? <View style={styles.container6}>
      <Text style={styles.paragraph}>
        You feel itchy
      </Text>
    </View>: number === 9 ? <View style={styles.container7}>
      <Text style={styles.paragraph}>
        You can feel your clothes
      </Text>
    </View>: number === 4 ? <View style={styles.container8}>
      <Text style={styles.paragraph}>
        ALL I WANT FOR CHRISMAS IS YOUUUUUUUUUUU!!!!!!!
      </Text>
    </View>: number === 7 ? <View style={styles.container9}>
      <Text style={styles.paragraph}>
        Get recked nerd
      </Text>
    </View> : <View style={styles.container10}>
      <Text style={styles.paragraph}>
        Got any grapes
      </Text>
    </View>}
    {number === 2 ? <View style={styles.container}>
      <Text style={styles.paragraph}>
        Change code
      </Text>
    </View> : number === 3 ?<View style={styles.container}>
      <Text style={styles.paragraph}>
       in the editor
      </Text>
    </View>: number === 4 ? <View style={styles.container}>
      <Text style={styles.paragraph}>
        and
      </Text>
    </View>: number === 5 ? <View style={styles.container}>
      <Text style={styles.paragraph}>
        watch it
      </Text>
    </View>: number === 6 ? <View style={styles.container}>
      <Text style={styles.paragraph}>
        CHANGE
      </Text>
    </View>: number === 7 ? <View style={styles.container}>
      <Text style={styles.paragraph}>
        ON
      </Text>
    </View>: number === 8 ? <View style={styles.container}>
      <Text style={styles.paragraph}>
        YOUR
      </Text>
    </View>: number === 9 ? <View style={styles.container}>
      <Text style={styles.paragraph}>
        PHONE!
      </Text>
    </View>: number === 10 ? <View style={styles.container}>
      <Text style={styles.paragraph}>
        Save to get
      </Text>
    </View> : <View style={styles.container}>
      <Text style={styles.paragraph}>
        a shareable url.
      </Text>
    </View>}
    </ScrollView>
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container1: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'blue',
    padding: 8,
  },
  container2: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'pink',
    padding: 8,
  },
  container3: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'green',
    padding: 8,
  },
  container4: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'red',
    padding: 8,
  },
  container5: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'yellow',
    padding: 8,
  },
  container6: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'purple',
    padding: 8,
  },
  container7: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'orange',
    padding: 8,
  },
  container8: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'turquoise',
    padding: 8,
  },
  container9: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'cyan',
    padding: 8,
  },
  container10: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'gold',
    padding: 8,
  },

  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  paragraphred: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'red',
  },
  paragraphgreen: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'green',
  },

  paragraph2: {
    margin: 14,
    fontSize: 58,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ffffff',
  }
})