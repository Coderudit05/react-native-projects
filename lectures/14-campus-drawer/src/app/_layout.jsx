import { faBook, faGear, faHouse } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { Drawer } from "expo-router/drawer";
import "../../global.css";
import CampusDrawer from "../components/CampusDrawer";

export default function RootLayout() {
  return (
    <Drawer
      drawerContent={(props) => <CampusDrawer {...props} />}
      screenOptions={{ drawerActiveTintColor: "#1d4ed8" }}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: "Campus Dashboard",
          drawerLabel: "Dashboard",
          drawerIcon: ({ color, size }) => <FontAwesomeIcon icon={faHouse} color={color} size={size} />,
        }}
      />
      <Drawer.Screen
        name="courses"
        options={{
          drawerLabel: "Courses",
          headerShown: false,
          drawerIcon: ({ color, size }) => <FontAwesomeIcon icon={faBook} color={color} size={size} />,
        }}
      />
      <Drawer.Screen
        name="settings"
        options={{
          title: "App Settings",
          drawerLabel: "Settings",
          drawerIcon: ({ color, size }) => <FontAwesomeIcon icon={faGear} color={color} size={size} />,
        }}
      />
    </Drawer>
  );
}
