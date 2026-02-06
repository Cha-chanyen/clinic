import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text, TextInput, TouchableOpacity,
  View
} from "react-native";
import { auth, signInWithEmailAndPassword } from "../services/firebase";

export default function Login({navigation}){

  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const handleLogin = async ()=>{
    try{
      await signInWithEmailAndPassword(auth,email,password);
      navigation.navigate("BottomTabs");
      navigation.navigate("Symptom");
    }catch(e){
      Alert.alert("Login Failed",e.message);
    }
  };

  return(
    <LinearGradient colors={["#4facfe","#00f2fe"]} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Clinic Login</Text>

        <TextInput
          placeholder="Email"
          style={styles.input}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Password"
          secureTextEntry
          style={styles.input}
          onChangeText={setPassword}
        />

        <TouchableOpacity onPress={handleLogin}>
          <LinearGradient colors={["#36d1dc","#5b86e5"]} style={styles.btn}>
            <Text style={styles.btnText}>LOGIN</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text
          style={styles.link}
          onPress={()=>navigation.navigate("Register")}
        >
          Create account
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles=StyleSheet.create({
  container:{flex:1,justifyContent:"center",padding:20},

  card:{
    backgroundColor:"#fff",
    borderRadius:20,
    padding:25,
    elevation:10
  },

  title:{fontSize:22,fontWeight:"bold",textAlign:"center",marginBottom:20},

  input:{
    backgroundColor:"#f1f5f9",
    padding:15,
    borderRadius:12,
    marginBottom:15
  },

  btn:{padding:15,borderRadius:12,alignItems:"center"},

  btnText:{color:"#fff",fontWeight:"bold"},

  link:{textAlign:"center",marginTop:15}
});

