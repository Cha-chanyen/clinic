import { useEffect, useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

import {
    addDoc,
    collection,
    onSnapshot,
    orderBy,
    query,
    serverTimestamp
} from "firebase/firestore";

import { auth, db } from "../services/firebase";

export default function Chat(){

  const [msg,setMsg] = useState("");
  const [messages,setMessages] = useState([]);

  // ✅ BOT LOGIC
  const getBotReply = (text)=>{
    const t = text.toLowerCase();

    if(t.includes("ไข้") || t.includes("ตัวร้อน"))
      return "🤒 หากมีไข้ แนะนำให้ดื่มน้ำมากๆ และพักผ่อน หากไข้เกิน 2 วันควรพบแพทย์";

    if(t.includes("ไอ") || t.includes("เจ็บคอ"))
      return "😷 อาการไอ/เจ็บคอ อาจเกิดจากหวัด ควรดื่มน้ำอุ่นและหลีกเลี่ยงของเย็น";

    if(t.includes("ปวดหัว"))
      return "🤕 หากปวดหัวบ่อย ควรพักผ่อนและลดการใช้หน้าจอ หากรุนแรงควรพบแพทย์";

    if(t.includes("เปิด") || t.includes("เวลา"))
      return "🕘 คลินิกเปิดทุกวัน 9:00 - 20:00 น.";

    if(t.includes("นัด") || t.includes("จอง"))
      return "📅 คุณสามารถจองนัดผ่านหน้า Appointment ได้เลย";

    if(t.includes("ฉุกเฉิน"))
      return "🚑 หากเป็นเหตุฉุกเฉิน กรุณาโทร 1669 ทันที";

    return "🙂 ขออภัย บอทยังไม่เข้าใจ กรุณาลองถามใหม่ หรือพิมพ์ 'นัดหมาย'";
  };

  // ✅ Load chat realtime
  useEffect(()=>{
    const q = query(
      collection(db,"chat"),
      orderBy("createdAt")
    );

    return onSnapshot(q,(snap)=>{
      setMessages(
        snap.docs.map(d=>d.data())
      );
    });
  },[]);

  // ✅ Send message
  const send = async ()=>{
    if(!msg.trim()) return;

    // user message
    await addDoc(collection(db,"chat"),{
      text:msg,
      sender:"user",
      userId:auth.currentUser?.uid || "guest",
      createdAt:serverTimestamp()
    });

    // bot reply
    const reply = getBotReply(msg);

    await addDoc(collection(db,"chat"),{
      text:reply,
      sender:"bot",
      createdAt:serverTimestamp()
    });

    setMsg("");
  };

  return(
    <View style={{flex:1,padding:15}}>

      <FlatList
        data={messages}
        keyExtractor={(_,i)=>i.toString()}
        renderItem={({item})=>(
          <View style={[
            styles.msg,
            item.sender==="user"
              ? styles.userMsg
              : styles.botMsg
          ]}>
            <Text>{item.text}</Text>
          </View>
        )}
      />

      <View style={{flexDirection:"row"}}>
        <TextInput
          value={msg}
          onChangeText={setMsg}
          placeholder="พิมพ์คำถามสุขภาพ..."
          style={styles.input}
        />

        <TouchableOpacity style={styles.send} onPress={send}>
          <Text style={{color:"#fff"}}>Send</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  msg:{
    padding:12,
    marginVertical:5,
    borderRadius:12,
    maxWidth:"80%"
  },

  userMsg:{
    alignSelf:"flex-end",
    backgroundColor:"#c8f7f0"
  },

  botMsg:{
    alignSelf:"flex-start",
    backgroundColor:"#eee"
  },

  input:{
    flex:1,
    borderWidth:1,
    borderRadius:10,
    padding:10
  },

  send:{
    backgroundColor:"#2ec4b6",
    padding:12,
    borderRadius:10,
    marginLeft:5
  }

});

