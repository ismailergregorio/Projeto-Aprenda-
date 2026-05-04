import { Link } from "expo-router";
import { View,Text } from "react-native";
export default function Index(){
 return(
  <View>
    <Text>Ola mundo</Text>
    <Link href="/pege1">Nova Pagina</Link>
  </View>
 )
}