import { Text, View, StyleSheet, Image, TextInput, Alert, Pressable } from 'react-native';


import Mudas from './tela2';

  export default function Tela1(props) {
  return (

<View style={styles.container}>

  <Text style={styles.titulo} > Verifique suas informações </Text>


    <View style={styles.caixa}>

    <View style={styles.barra}>
      <Text style={styles.info} >Nome: {props.nome}</Text>
</View>

<View style={styles.barra}>
      <Text style={styles.info} >Email: {props.email}</Text>

      </View>

      <View style={styles.barra}>
      <Text style={styles.info} >Telefone: {props.telefone}</Text>

      </View>

      <View style={styles.barra}>
      <Text style={styles.info} >Endereço: {props.endereco}</Text>

      </View>
    </View>

<Pressable  style={styles.enviar}  onPress={props.irParaTela2} > 

<Text style={styles.txtBtn}> Confirmar</Text>


</Pressable>


    </View>



  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#6e9167',
    padding: 35,
  },
    caixa: {
    alignItems: 'center',
 
      borderRadius: 15,
    padding: 20,
     alignSelf: 'center',
    
    
  },
   titulo: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color:'white'
  },
 
  
   info: {
    margin: 20,
    marginTop: 0,
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },

   barra: {
     borderRadius: 5,
    backgroundColor:'white',
    margin: 7,
    alignItems: 'center',
    height:55,
    width: 280,
    paddingHorizontal: 15,
    flexDirection: 'row',    
    alignItems: 'center',
  

  }, 
   enviar :{
    backgroundColor: '#dae2cb',
    height: 50,
    width: 150,
    borderRadius: 15,
    justifyContent: 'center',
    marginTop: 15,
    alignSelf: 'center'
  },
  txtBtn: {
    height: 60,
    width: 230,
      alignSelf: 'center',
       textAlign: 'center',
       color: '#6e9167',
       marginTop: 40,
      }
 
});
