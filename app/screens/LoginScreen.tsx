import { useState } from "react";
import { TextInput, View } from "react-native"; // <- importante importar

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  <View>
    <TextInput value={email} onChangeText={setEmail} />
    <TextInput value={senha} onChangeText={setSenha} secureTextEntry={true} />
  </View>;
}
