import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function VideoCall({ navigation }) {

  const [facing, setFacing] = useState("front");
  const [cameraOn, setCameraOn] = useState(true);

  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text>We need camera permission</Text>
        <TouchableOpacity onPress={requestPermission}>
          <Text>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* CAMERA */}
      {cameraOn ? (
        <CameraView style={styles.camera} facing={facing} />
      ) : (
        <View style={styles.cameraOff}>
          <Ionicons name="videocam-off" size={60} color="#fff" />
        </View>
      )}

      {/* Doctor name */}
      <View style={styles.top}>
        <Text style={styles.name}>Dr. Smith</Text>
      </View>

      {/* Controls */}
      <View style={styles.controls}>

        {/* Toggle camera */}
        <TouchableOpacity
          style={styles.circle}
          onPress={() => setCameraOn(!cameraOn)}
        >
          <Ionicons
            name={cameraOn ? "videocam" : "videocam-off"}
            size={28}
            color="#fff"
          />
        </TouchableOpacity>

        {/* Switch camera */}
        <TouchableOpacity
          style={styles.circle}
          onPress={() =>
            setFacing(facing === "front" ? "back" : "front")
          }
        >
          <Ionicons name="camera-reverse" size={28} color="#fff" />
        </TouchableOpacity>

        {/* End call */}
        <TouchableOpacity
          style={styles.end}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="call" size={28} color="#fff" />
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{ flex:1, backgroundColor:"#000" },

  camera:{ flex:1 },

  cameraOff:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#000"
  },

  top:{
    position:"absolute",
    top:60,
    alignSelf:"center"
  },

  name:{
    color:"#fff",
    fontSize:18,
    fontWeight:"600"
  },

  controls:{
    position:"absolute",
    bottom:40,
    width:"100%",
    flexDirection:"row",
    justifyContent:"space-evenly"
  },

  circle:{
    width:60,
    height:60,
    borderRadius:30,
    backgroundColor:"#333",
    justifyContent:"center",
    alignItems:"center"
  },

  end:{
    width:70,
    height:70,
    borderRadius:35,
    backgroundColor:"red",
    justifyContent:"center",
    alignItems:"center"
  },

  center:{
    flex:1,
    justifyContent:"center",
    alignItems:"center"
  }

});