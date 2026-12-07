import react from "react"
import { Text, View } from "react-native"

type prop = {
    title :string,
    subtitle :string
}

export default function AuthHeader({title,subtitle }:prop){
      return(
        <View>
            <Text>Taskmaster</Text>
        </View>
      )
}