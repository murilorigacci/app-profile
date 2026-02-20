import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={[styles.retangulo]} >
        <Image style={styles.perfil} source={require('./assets/rigacci.png')} />
       <Text style={styles.text}>Dev Junior</Text>
       <Text style={styles.text2}>Full Stack Developer</Text>
       <View style={styles.icones}>
       <AntDesign name="github" size={30} color="black" />
       <FontAwesome5 name="linkedin" size={30} color="black" />
       <MaterialIcons name="email" size={30} color="black" />
       </View>
       </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#20222c',
  },

  retangulo: {
    width: 250,
    height: 250,
    borderRadius: 15,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 10,
    
  },

  icones: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: 150,
    marginTop: 20,
  },

  perfil: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },

  text: {
    color: '#000000',
    fontSize: 23,
    fontWeight: 'bold',
    marginHorizontal: 15, 
  },
  text2: {
    color: '#000000',
    fontSize: 14,
  },

});