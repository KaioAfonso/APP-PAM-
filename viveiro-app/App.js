
import { Text, View, StyleSheet, Image, TextInput, Alert, Pressable } from 'react-native';
import React, { useState } from 'react';


import { Card } from 'react-native-paper';

import Tela1 from './components/tela1';

import Tela2 from './components/tela2';



export default function App() {



  const [telaAtual, setTelaAtual] = useState('login');

const [nome, setNome] = useState('');

  const [email, setEmail] = useState('');

  const [telefone, setTelefone] = useState('');

   const [endereco, setEndereco] = useState('');

   const verificar= () => {

if ( nome === '') {
  alert ("Por favor, preencha o nome");
  return;

}

else if ( email === '') {
  alert ("Por favor, preencha o email");
  return;

}
else if (!email.includes('@')) {
  alert("O email precisa conter @");
  return;
}

else if ( telefone === '') {
  alert ("Por favor, preencha o telefone");
  return;

}

else if ( endereco === '') {
  alert ("Por favor, preencha o endereço");
  return;

} else {
  setTelaAtual('tela1');
}

   };

if (telaAtual === 'tela1') {
  return (
    <Tela1
      nome={nome}
      email={email}
      telefone={telefone}
      endereco={endereco}
      irParaTela2={() => setTelaAtual('tela2')}
    />
  );
}

  if (telaAtual === 'tela2') {
  return (
    <Tela2
      voltarLogin={() => setTelaAtual('login')}
    />
  );


}

  return (
    <View style={styles.container}>

<Image 
  style={styles.logo} 
  source={{ uri: 'https://www2.itanhaem.sp.gov.br/wp-content/themes/prefeituraitanhaem/assets/images/bras%C3%A3o_branco.png' }} 
/>

      <Text style={styles.titulo}>
       Viveriro de mudas nativas
      </Text>

 <View style={styles.caixa}>

<View style={styles.barra}>
  <Text style={styles.nomeInput}>Nome:</Text>
  <TextInput 
    style={styles.input}
    placeholderTextColor="#7f8885"
    placeholder="seu nome aqui"
    onChangeText={(texto)=> {
    setNome(texto.replace(/[^a-zA-ZÀ-ÿ\s]/g, ''));
    }}
    value={nome} 
  />
</View>

<View style={styles.barra}>
      <Text style={styles.nomeInput}>
      email:</Text>

       <TextInput  style={styles.input}
        placeholderTextColor="#7f8885"
        placeholder="usuario@email.com" 
        onChangeText={setEmail}
        value={email} 
         />
      
     
</View>

<View style={styles.barra}>

     <Text style={styles.nomeInput}>
       telefone: </Text>

       <TextInput  style={styles.input}
        placeholderTextColor="#7f8885"
        keyboardType="numeric"
        placeholder="(00) 0000-0000" 
        onChangeText={(numero) => {setTelefone (numero.replace(/[^0-9 ]/g, ''));
    }}
        value={telefone} 
         />
     
   

</View>

<View style={styles.barra}>

       <Text style={styles.nomeInput}>
      endereço: </Text>
       <TextInput  style={styles.input}
        placeholderTextColor="#7f8885"
        placeholder="endereço" 
        onChangeText={setEndereco}
        value={endereco} 
         />
     
      
</View>

<Pressable  style={styles.enviar}  onPress={verificar} > 

<Text style={styles.txtBtn}> Cadastrar</Text>


</Pressable>

    </View>
  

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
 backgroundColor:'#dae2cb',
      borderRadius: 15,
    padding: 20,
     alignSelf: 'center'
    
    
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
  titulo: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color:'white'
  },
   logo: {
    height: 60,
    width: 230,
      alignSelf: 'center'
    
  },
  nomeInput:{
      marginTop: 0,
    fontSize: 14,
    fontWeight: 'bold',
    marginRight: 20

    
  },
   enviar :{
    backgroundColor: '#6e9167',
    height: 50,
    width: 150,
    borderRadius: 15,
    justifyContent: 'center',
    marginTop: 15
  },
  txtBtn: {
    height: 60,
    width: 230,
      alignSelf: 'center',
       textAlign: 'center',
       color: 'white',
       marginTop: 40,
      }
 
});
