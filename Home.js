import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS, RADIUS, SHADOW } from "../styles/theme";

export default function Home({ navigation }) {

  // 🔥 service button reusable
  const service = (icon, label, screen) => (
    <TouchableOpacity
      style={styles.serviceBox}
      onPress={() => navigation.navigate(screen)}
    >
      <Ionicons name={icon} size={28} color="#3B82F6" />
      <Text style={{ marginTop: 6 }}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <LinearGradient
        colors={[COLORS.gradientStart, COLORS.gradientEnd]}
        style={styles.header}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greet}>สวัสดี, คุณสมชาย</Text>
            <Text style={styles.sub}>ยินดีต้อนรับสู่คลินิกออนไลน์</Text>
          </View>

          <View style={styles.headerIcons}>
            <Ionicons name="notifications-outline" size={24} color="#fff" />
            <Ionicons name="person-circle-outline" size={28} color="#fff" />
          </View>
        </View>

        {/* SEARCH */}
        <View style={styles.search}>
          <Ionicons name="search" size={18} color="#777" />
          <TextInput
            placeholder="ค้นหาแพทย์, อาการ, บริการ..."
            placeholderTextColor="#777"
            style={{ marginLeft: 8, flex: 1 }}
          />
        </View>
      </LinearGradient>

      {/* APPOINTMENT CARD */}
      <View style={styles.card}>
        <Text style={styles.badge}>นัดหมายถัดไป</Text>

        <View style={styles.cardRow}>
          <View>
            <Text style={styles.doctor}>นพ. ธีรศักดิ์ คุ้มานครวม</Text>
            <Text style={styles.special}>อายุรแพทย์</Text>
          </View>

          <View style={styles.iconCircle}>
            <Ionicons name="medkit" size={22} color="#fff" />
          </View>
        </View>

        <View style={styles.cardFooter}>
          <Text>📅 25 ม.ค. 2026</Text>
          <Text>⏰ 10:00 น.</Text>

          <TouchableOpacity
            style={styles.joinBtn}
            onPress={() => navigation.navigate("VideoCall")}
          >
            <Text style={{ color: "#fff" }}>เข้าพบ</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* SERVICES */}
      <Text style={styles.sectionTitle}>บริการของเรา</Text>

      <View style={styles.services}>
        {service("calendar", "นัดหมาย", "Appointment")}
        {service("chatbubble", "แชท", "Chat")}
        {service("pulse", "ประเมินอาการ", "Symptom")}
        {service("document-text", "เวชระเบียน", "MyAppointments")}
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#F6F7FB",
  },

  header:{
    paddingTop:60,
    padding:20,
    borderBottomLeftRadius:28,
    borderBottomRightRadius:28,
  },

  headerRow:{
    flexDirection:"row",
    justifyContent:"space-between",
  },

  greet:{
    color:"#fff",
    fontSize:22,
    fontWeight:"bold",
  },

  sub:{
    color:"#eaf6ff",
    marginTop:4,
  },

  headerIcons:{
    flexDirection:"row",
    gap:12,
  },

  search:{
    backgroundColor:"#fff",
    borderRadius:14,
    padding:12,
    flexDirection:"row",
    alignItems:"center",
    marginTop:18,
  },

  card:{
    backgroundColor:"#fff",
    margin:20,
    padding:16,
    borderRadius:RADIUS.lg,
    ...SHADOW.card,
  },

  badge:{
    alignSelf:"flex-start",
    backgroundColor:"#DCFCE7",
    paddingHorizontal:10,
    paddingVertical:4,
    borderRadius:12,
    color:"#16A34A",
    marginBottom:10,
  },

  cardRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
  },

  doctor:{
    fontSize:18,
    fontWeight:"600",
  },

  special:{
    color:"#666",
    marginTop:4,
  },

  iconCircle:{
    backgroundColor:"#10B981",
    width:42,
    height:42,
    borderRadius:21,
    justifyContent:"center",
    alignItems:"center",
  },

  cardFooter:{
    flexDirection:"row",
    justifyContent:"space-between",
    marginTop:16,
    alignItems:"center",
  },

  joinBtn:{
    backgroundColor:"#3B82F6",
    paddingHorizontal:16,
    paddingVertical:8,
    borderRadius:10,
  },

  sectionTitle:{
    fontSize:18,
    fontWeight:"600",
    marginLeft:20,
    marginTop:10,
  },

  services:{
    flexDirection:"row",
    flexWrap:"wrap",
    justifyContent:"space-around",
    marginTop:12,
  },

  serviceBox:{
    width:"40%",
    backgroundColor:"#fff",
    padding:18,
    borderRadius:16,
    alignItems:"center",
    marginBottom:16,
    ...SHADOW.card,
  },

});
