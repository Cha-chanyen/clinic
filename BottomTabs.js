import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Appointment from "../screens/Appointment";
import Chat from "../screens/Chat";
import Home from "../screens/Home";
import Profile from "../screens/Profile";

const Tab = createBottomTabNavigator();

export default function BottomTabs(){
  return(
    <Tab.Navigator
      screenOptions={({route})=>({
        tabBarActiveTintColor:"#2ec4b6",
        tabBarInactiveTintColor:"gray",

        tabBarStyle:{
          height:60,
          paddingBottom:8,
        },

        tabBarIcon:({color,size})=>{
          let icon;

          if(route.name==="Home") icon="home";
          if(route.name==="Appointment") icon="calendar";
          if(route.name==="Chat") icon="chatbubble";
          if(route.name==="Profile") icon="person";

          return <Ionicons name={icon} size={size} color={color}/>;
        }
      })}
    >

      {/* HOME — ไม่มี header */}
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          headerShown:false
        }}
      />

      {/* APPOINTMENT */}
      <Tab.Screen
        name="Appointment"
        component={Appointment}
        options={{
          title:"นัดหมาย",
          headerShown:true,
          headerTintColor:"#2ec4b6",
          headerShadowVisible:false,
        }}
      />

      {/* CHAT */}
      <Tab.Screen
        name="Chat"
        component={Chat}
        options={{
          title:"แชท",
          headerShown:true,
          headerTintColor:"#2ec4b6",
          headerShadowVisible:false,
        }}
      />

      {/* PROFILE */}
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          title:"โปรไฟล์",
          headerShown:true,
          headerTintColor:"#2ec4b6",
          headerShadowVisible:false,
        }}
      />

    </Tab.Navigator>
  );
}
