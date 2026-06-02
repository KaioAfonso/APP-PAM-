import { Text, View, StyleSheet, Image, TextInput, Alert, Pressable, ScrollView } from 'react-native';



  export default function Mudas(props) {
  return (

<View style={styles.container}>

<ScrollView>

  <Text style={styles.titulo} > Catálogo de mudas nativas </Text>


    <View style={styles.caixa}>

    <View style={styles.barra}>

     <Image style={styles.icon} source={require('../assets/aroeira.jpg')} />

      <View style={styles.textos}>
      <Text style={styles.info} >Aroeira</Text>
       <Text style={styles.subTitulo} >Medicimal</Text>
       </View>
</View>


    <View style={styles.barra}>
      <Image style={styles.icon} source={require('../assets/pitanga.webp')} />

       <View style={styles.textos}>
      <Text style={styles.info} >Pitanga</Text>
       <Text style={styles.subTitulo} >Frutífera</Text>
       </View>
</View>

     
    <View style={styles.barra}>
      <Image style={styles.icon} source={require('../assets/jabuticaba.webp')} />

      <View style={styles.textos}>
      <Text style={styles.info} >Jabuticaba</Text>
       <Text style={styles.subTitulo} >Frutífera</Text>
       </View>
</View>

      
    <View style={styles.barra}>
      <Image style={styles.icon} source={require('../assets/ipe.jpg')} />

       <View style={styles.textos}>
      <Text style={styles.info} >Ipê roxo</Text>
       <Text style={styles.subTitulo} >Florífera</Text>
       </View>
</View>

 <View style={styles.barra}>
      <Image style={styles.icon} source={require('../assets/Guanandi.jpg')} />

       <View style={styles.textos}>
      <Text style={styles.info} >Guanandi</Text>
       <Text style={styles.subTitulo} >Frutífera para aves</Text>
       </View>
</View>

 <View style={styles.barra}>
      <Image style={styles.icon} source={require('../assets/amora.webp')} />

       <View style={styles.textos}>
      <Text style={styles.info} >Amora</Text>
       <Text style={styles.subTitulo} >Frutífera</Text>
       </View>
</View>

    </View>

<Pressable
  style={styles.enviar}
  onPress={props.voltarLogin}
>

<Text style={styles.txtBtn}> Fechar</Text>


</Pressable>

</ScrollView>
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
    margin: 10,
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
    height:100,
    width: 280,
    paddingHorizontal: 15,
    flexDirection: 'row',    
    
  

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
      },
      icon: {
   borderRadius: 5,
   width:80,
   height: 80
  },
  subTitulo:
     {
color:'gray',
fontSize: 10,


     },
     textos: {
  flex: 1,
  alignItems: 'center',
}
 
});
