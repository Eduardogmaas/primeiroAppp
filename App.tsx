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

type AppState = {
  nome: string;
};

//Tipagem das props
type AppProps = {};

class App extends Component {
  constructor(props: AppProps){
    super(props);
    this.state = {
      nome: 'IFPR'
    };

    this.entrar = this.getSnapshotBeforeUpdate?.bind(this);
  }

  entrar() : void{
    this.setState({
      nome: 'Instituto Federal do Paraná'
    });
  }
  
  
  render(){
    // let nome = 'IFPR'
    // let img = 'https://www.pudim.com.br/pudim.jpg'
    return(
      // <View>
      //   <Text>Olá Mundo!</Text>
      //   <Text style={{color: 'red', fontSize: 25, margin: 25}}>
      //     Desenvolvedor!
      //   </Text>
      //   <Image 
      //     //source={{uri: 'https://www.pudim.com.br/pudim.jpg'}}
      //     source={{uri: img}}
      //     style={{width: 300, height: 300}}
      //   />
      //   <Text style={{fontSize: 30}}>
      //     {nome}
      //   </Text>
      //   <Jobs
      //     largura={200} altura={200} nome={"pudim"}
      //   /> 
      // </View>
      <View style={{marginTop: 20}}>
          <Button title = "Entrar" onPress={this.entrar}/>
          <Text style={{fontSize:23, color: this.render, textAlign:'center'}}>
            {this.state.nome}
          </Text>



      </View>
    )
  }
}

// type JobsProps = {
//   largura: number;
//   altura : number;
//   nome   : string;
// }

// class Jobs extends Component<JobsProps> {
//   render(){

//     let img = 'https://images.computer.com/gallery/2024/10/05/188_1728106230667.webp'
//     return(
//      <View>
//       <Image
//       source={{uri: img}}
//       style={{width: this.props.largura, height: this.props.altura}}
//       />
//       <Text>
//         {this.props.nome}
//       </Text>
//      </View>
//     )
//   }
// }

// export default App;