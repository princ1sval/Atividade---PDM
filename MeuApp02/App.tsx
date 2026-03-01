import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View, Image, SafeAreaView } from 'react-native';

const img1 = require('./assets/img1.png');
const img2 = require('./assets/img2.png');
const img3 = require('./assets/img3.png');
const img4 = require('./assets/img4.png');
const img5 = require('./assets/img5.png');
const img6 = require('./assets/img6.png');
const img7 = require('./assets/img7.png');


export default function App() {
  return (
    <SafeAreaView>
    <ScrollView>
    <View style={styles.container}>
        <Image source={img1} style={styles.image} />
        <Image source={img2} style={styles.image} />
        <Image source={img3} style={styles.image} />
        <Image source={img4} style={styles.image} />
        <Image source={img5} style={styles.image} />
        <Image source={img6} style={styles.image} />
    </View>
    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 300,
    height: 200,
    marginBottom: 20,
    borderRadius: 15,
  },
});
