import { createNativeStackNavigator } from "@react-navigation/native-stack";
import call from "../screen/calculaotr";
import loging from "../screen/loging";
import SearchScreen from "../component/searchbar";
import adduer from "../component/adduser";

const Stack = createNativeStackNavigator();

export default function RootStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={call} />



{/* //       <Stack.Screen name="loging" component={loging} /> */}
{/* //       <Stack.Screen name="search" component={SearchScreen} />
         <Stack.Screen name="adduser" component={adduer} />  */}
/
    </Stack.Navigator>
  );
}