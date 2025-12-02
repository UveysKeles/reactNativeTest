import { StyleSheet, Text, View, Image } from "react-native";
import favicon from "../assets/favicon.png";
import { Link } from "expo-router";
const Home = () => {
  return (
    <View style={styles.container}>
      <Image source={favicon} style={styles.img} />
      <Text style={styles.title}>The Number 1</Text>
      <Text style={{ marginTop: 10, marginBottom: 30 }}>Reading List App</Text>
      {/* <View>
        <Text style={styles.card}>Hello, this is a card.</Text>
      </View> */}
      <Link style={styles.link} href="/about">
        About Page
      </Link>
      <Link style={styles.link} href="/contact">
        Contact
      </Link>
    </View>
  );
};
export default Home;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontWeight: "bold",
    fontSize: 18,
  },
  img: {
    marginVertical: 20,
  },
  link: {
    marginVertical: 10,
    borderBottomWidth: 1,
  },
  card: {
    backgroundColor: "#eee",
    padding: 20,
    borderRadius: 5,
    boxShadow: "4px 4px rgba(0,0,0,0,.1)",
  },
});
