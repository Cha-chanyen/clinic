import {
    collection,
    onSnapshot, orderBy,
    query, where
} from "firebase/firestore";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { auth, db } from "../services/firebase";

export default function MyAppointments() {

  const [data, setData] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db,"appointments"),
      where("userId","==",auth.currentUser.uid),
      orderBy("createdAt","desc")
    );

    const unsub = onSnapshot(q, snap => {
      setData(
        snap.docs.map(d => ({ id:d.id, ...d.data() }))
      );
    });

    return unsub;
  }, []);

  return (
    <FlatList
      data={data}
      keyExtractor={i=>i.id}
      renderItem={({item})=>(
        <View style={styles.card}>
          <Text style={styles.doc}>👨‍⚕️ {item.doctor}</Text>
          <Text>📅 {item.date}</Text>
        </View>
      )}
      ListEmptyComponent={
        <Text style={{textAlign:"center",marginTop:50}}>
          ยังไม่มีนัดหมาย
        </Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  card:{
    backgroundColor:"#fff",
    padding:20,
    margin:10,
    borderRadius:12,
    elevation:4
  },

  doc:{
    fontWeight:"bold",
    fontSize:16
  }
});
