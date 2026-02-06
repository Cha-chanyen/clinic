import { LinearGradient } from "expo-linear-gradient";
import {
  addDoc,
  collection,
  onSnapshot,
  query,
  where
} from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { auth, db } from "../services/firebase";

export default function Appointment(){

  const [appointments,setAppointments] = useState([]);
  const [doctor,setDoctor] = useState("");
  const [date,setDate] = useState("");

  // ✅ โหลดนัดหมายของ user
  useEffect(()=>{
    const q = query(
      collection(db,"appointments"),
      where("userId","==",auth.currentUser.uid)
    );

    const unsub = onSnapshot(q,(snap)=>{
      let list=[];
      snap.forEach(doc=>{
        list.push({id:doc.id,...doc.data()});
      });
      setAppointments(list);
    });

    return ()=>unsub();
  },[]);

  // ✅ เพิ่มนัดหมาย
  const addAppointment = async()=>{
    if(!doctor || !date){
      Alert.alert("กรอกข้อมูลให้ครบ");
      return;
    }

    await addDoc(collection(db,"appointments"),{
      doctor,
      date,
      userId:auth.currentUser.uid,
      createdAt:new Date()
    });

    setDoctor("");
    setDate("");
  };

  return(
    <LinearGradient
      colors={["#e0f7fa","#ffffff"]}
      style={{flex:1,padding:20}}
    >

      <Text style={styles.title}>📅 นัดหมายแพทย์</Text>

      {/* ฟอร์มเพิ่มนัด */}
      <View style={styles.card}>
        <TextInput
          placeholder="ชื่อแพทย์"
          value={doctor}
          onChangeText={setDoctor}
          style={styles.input}
        />

        <TextInput
          placeholder="วันที่ (เช่น 12/02/2026)"
          value={date}
          onChangeText={setDate}
          style={styles.input}
        />

        <TouchableOpacity style={styles.btn} onPress={addAppointment}>
          <Text style={{color:"#fff"}}>จองนัดหมาย</Text>
        </TouchableOpacity>
      </View>

      {/* รายการนัด */}
      <FlatList
        data={appointments}
        keyExtractor={item=>item.id}
        renderItem={({item})=>(
          <View style={styles.item}>
            <Text style={styles.doc}>👨‍⚕️ {item.doctor}</Text>
            <Text>📅 {item.date}</Text>
          </View>
        )}
      />

    </LinearGradient>
  );
}

const styles=StyleSheet.create({

  title:{
    fontSize:24,
    fontWeight:"bold",
    marginBottom:15,
    marginTop:50
  },

  card:{
    backgroundColor:"#fff",
    padding:15,
    borderRadius:16,
    marginBottom:20,
    elevation:4
  },

  input:{
    borderWidth:1,
    borderColor:"#ddd",
    padding:10,
    borderRadius:10,
    marginBottom:10
  },

  btn:{
    backgroundColor:"#2ec4b6",
    padding:14,
    borderRadius:12,
    alignItems:"center"
  },

  item:{
    backgroundColor:"#fff",
    padding:15,
    borderRadius:14,
    marginBottom:10,
    elevation:3
  },

  doc:{
    fontWeight:"bold",
    fontSize:16
  }

});

