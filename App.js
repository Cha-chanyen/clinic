import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import BottomTabs from "./src/navigation/BottomTabs";

import Login from "./src/screens/Login";
import Register from "./src/screens/Register";

import MyAppointments from "./src/screens/MyAppointments";
import Symptom from "./src/screens/Symptom";
import VideoCall from "./src/screens/VideoCall";

const Stack = createNativeStackNavigator();

export default function App(){
  return(
    <NavigationContainer>
      <Stack.Navigator>

        {/* 🔐 AUTH */}
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown:false }}
        />

        <Stack.Screen
          name="Register"
          component={Register}
          options={{ headerShown:false }}
        />

        {/* 🏠 MAIN APP (TAB) */}
        <Stack.Screen
          name="BottomTabs"
          component={BottomTabs}
          options={{ headerShown:false }}
        />

        {/* 📌 EXTRA SCREENS (มีปุ่ม back อัตโนมัติ) */}
        <Stack.Screen
          name="Symptom"
          component={Symptom}
          options={{
            title:"ประเมินอาการ",
            headerTintColor:"#2ec4b6",
            headerShadowVisible:false,
          }}
        />

        <Stack.Screen
          name="VideoCall"
          component={VideoCall}
          options={{
            title:"วิดีโอคอล",
            headerTintColor:"#2ec4b6",
            headerShadowVisible:false,
          }}
        />

        <Stack.Screen
          name="MyAppointments"
          component={MyAppointments}
          options={{
            title:"เวชระเบียน",
            headerTintColor:"#2ec4b6",
            headerShadowVisible:false,
          }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}