import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../assets/images/back.jpg")}
        style={styles.ImageBackground}
      ></ImageBackground>

      <Image
        source={require("../assets/images/logo.png")}
        style={styles.image}
      />
      <Text style={styles.text}>Espanol | English</Text>
      <TextInput placeholder="Phone or email" style={styles.input} />
      <TextInput placeholder="Password" style={styles.input} />
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>
      <Text style={styles.text}>Forgot Password?</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ImageBackground: {
    width: "100%",
    height: 200,
    position: "absolute",
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    gap: 20,
  },
  text: {
    fontSize: 20,
    fontWeight: "light",
    color: "#000",
    marginTop: 30,
  },
  input: {
    width: "80%",
    height: 40,
    backgroundColor: "#fff",
    borderRadius: 5,
    paddingHorizontal: 10,
    marginTop: 20,
    borderWidth: 1,
  },
  image: {
    backgroundColor: "#fff",
    width: 70,
    height: 70,
    marginTop: 120,
  },
  button: {
    marginTop: 10,
    width: "40%",
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1500f6",
    color: "#fff",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
});
