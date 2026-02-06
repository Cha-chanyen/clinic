import { LinearGradient } from "expo-linear-gradient";
import { addDoc, collection } from "firebase/firestore";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity
} from "react-native";
import { auth, db } from "../services/firebase";

export default function Symptom(){

  const symptomsList = [
    "🤒 ไข้",
    "🤧 ไอ / เจ็บคอ",
    "🤕 ปวดหัว",
    "🤢 คลื่นไส้",
    "😷 หายใจลำบาก"
  ];

  const [selected,setSelected] = useState([]);
  const [note,setNote] = useState("");

  const toggleSymptom = (item)=>{
    if(selected.includes(item)){
      setSelected(selected.filter(s=>s!==item));
    }else{
      setSelected([...selected,item]);
    }
  };

  const submit = async()=>{
    if(selected.length===0){
      Alert.alert("กรุณาเลือกอาการ");
      return;
    }

    await addDoc(collection(db,"symptoms"),{
      userId:auth.currentUser.uid,
      symptoms:selected,
      note,
      createdAt:new Date()
    });

    Alert.alert("บันทึกสำเร็จ");
    setSelected([]);
    setNote("");
  };

  return(
    <LinearGradient
      colors={["#e0f7fa","#ffffff"]}
      style={{flex:1}}
    >
      <ScrollView style={{padding:20}}>

        <Text style={styles.title}>🩺 ประเมินอาการ</Text>

        {symptomsList.map((item,i)=>(
          <TouchableOpacity
            key={i}
            style={[
              styles.box,
              selected.includes(item)&&styles.selected
            ]}
            onPress={()=>toggleSymptom(item)}
          >
            <Text>{item}</Text>
          </TouchableOpacity>
        ))}

        <Text style={styles.label}>อาการเพิ่มเติม</Text>

        <TextInput
          placeholder="พิมพ์อาการเพิ่มเติม..."
          value={note}
          onChangeText={setNote}
          style={styles.input}
          multiline
        />

        <TouchableOpacity style={styles.btn} onPress={submit}>
          <Text style={{color:"#fff"}}>บันทึก</Text>
        </TouchableOpacity>

      </ScrollView>
    </LinearGradient>
  );
}

const styles=StyleSheet.create({

  title:{
    fontSize:24,
    fontWeight:"bold",
    marginBottom:20,
    marginTop:50
  },

  box:{
    backgroundColor:"#fff",
    padding:15,
    borderRadius:14,
    marginBottom:10,
    elevation:3
  },

  selected:{
    backgroundColor:"#b2f2e5"
  },

  label:{
    marginTop:20,
    marginBottom:5,
    fontWeight:"600"
  },

  input:{
    backgroundColor:"#fff",
    padding:15,
    borderRadius:14,
    height:100,
    textAlignVertical:"top"
  },

  btn:{
    backgroundColor:"#2ec4b6",
    padding:16,
    borderRadius:14,
    alignItems:"center",
    marginTop:20
  }

});
