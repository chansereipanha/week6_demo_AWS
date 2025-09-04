import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';
import Amplify, {Auth} from 'aws-amplify'
import awsconfig from './src/aws-exports'
import { useState } from 'react';

Amplify.configure(awsconfig);

export default function App() {
  
  const [username, setUsername] = useState()
  const [password, setPassword] = useState()
  const [email, setEmail] = useState()
  const [code, setCode] = useState()
  const [stage, setStage] = useState("signIn")

  async function signUp(){
    try{
      await Auth.signUp({username, password, attributes:{email}})
      setStage('confirm')
    }catch(err){
      console.log("Error", err)
    }
  }

  async function confirm(){
    try{
      await Auth.confirmSignUp(username, code)
      setStage('signIn')
    }catch(err){
      console.log("Error", err)
    }
  }

  async function signIn(){
    try{
      const user = await Auth.signIn(username, password);
      console.log('Signed in', user)
      setStage('signedIn')
    }catch(err){
      console.log("Error", err)
    }
  }

  return (
    <View style={{
      justifyContent: 'center',
      padding: 30,
    }}>

    {
      stage === 'signUp' && (
        <>
          <Text
            style={{
              fontSize: 35,
              fontWeight: 'bold',
              fontWeight:'bold',
              textAlign: 'center'
            }}
          >Sign up</Text>
          <TextInput placeholder='Enter username' onChangeText={setUsername}></TextInput>
          <TextInput placeholder='Enter email' onChangeText={setEmail}></TextInput>
          <TextInput placeholder='Enter password' onChangeText={setPassword}></TextInput>

          <Button title='Sign up' onPress={signUp}></Button>
          <Button title='Go to Sign in' onPress={() => setStage('signIn')}></Button>
        </>
      )
    }

    {
      stage === 'confirm' && (
        <>
          <Text
            style={{
              fontSize: 35,
              fontWeight: 'bold',
              fontWeight:'bold',
              textAlign: 'center'
            }}
          >Confirm Sign up</Text>
          <TextInput placeholder='Enter code' onChangeText={setCode}></TextInput>

          <Button title='Sign up' onPress={signUp}></Button>
          <Button title='Confirm' onPress={confirm} />
        </>
      )
    }

    {
      stage === 'signIn' && (
        <>
          <Text
            style={{
              fontSize: 35,
              fontWeight: 'bold',
              fontWeight:'bold',
              textAlign: 'center'
            }}
          >Sign up</Text>
          <TextInput placeholder='Enter username' onChangeText={setUsername}></TextInput>
          <TextInput placeholder='Enter password' onChangeText={setPassword}  secureTextEntry></TextInput>

          <Button title='Sign in' onPress={signIn}></Button>
          <Button title='Go to Sign up' onPress={() => setStage('signUp')} />
        </>
      )
    }

    {
      stage === 'signedIn' && (
        <>
          <Text            
            style={{
              fontSize: 35,
              fontWeight: 'bold',
              fontWeight:'bold',
              textAlign: 'center'
            }}>Welcome {username}</Text>
          <Button title='Go back to Sign in page' onPress={() => setStage('signIn')}></Button>
        </>
      )
    }
    </View>
  );
}

const styles = StyleSheet.create({

});
