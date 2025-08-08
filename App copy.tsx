// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text>Open up App.tsx to start working on your app!</Text>
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });

import React, { Component } from "react";
import {View, Text, Image} from 'react-native';

class App extends Component {
  render(){
    let nome = 'IFPR'
    let img = 'https://www.pudim.com.br/pudim.jpg'
    return(
      <View>
        <Text>Olá Mundo!</Text>
        <Text style={{color: 'red', fontSize: 25, margin: 25}}>
          Desenvolvedor!
        </Text>
        <Image 
          //source={{uri: 'https://www.pudim.com.br/pudim.jpg'}}
          source={{uri: img}}
          style={{width: 300, height: 300}}
        />
        <Text style={{fontSize: 30}}>
          {nome}
        </Text>
        <Jobs
          largura={200} altura={200} nome={"pudim"}
        /> 
      </View>
    )
  }
}

type JobsProps = {
  largura: number;
  altura : number;
  nome   : string;
}

class Jobs extends Component<JobsProps> {
  render(){

    let img = 'https://images.computer.com/gallery/2024/10/05/188_1728106230667.webp'
    return(
     <View>
      <Image
      source={{uri: img}}
      style={{width: this.props.largura, height: this.props.altura}}
      />
      <Text>
        {this.props.nome}
      </Text>
     </View>
    )
  }
}

export default App;