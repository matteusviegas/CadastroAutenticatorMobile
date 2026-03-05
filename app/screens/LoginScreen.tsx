import { useState } from "react";
import { TextInput, View } from "react-native";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  <View>
    <TextInput
      value={email}
      onChangeText={setEmail}
      onChangeText="digite seu email"
    />
    <TextInput value={senha} onChangeText={setSenha} secureTextEntry={true} />
  </View>;
}
