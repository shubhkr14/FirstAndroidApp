import { useState } from "react";
import AllItems from "./AllItems";
import CreateScreen from "./CreateScreen";
import { View, Text, Pressable, StyleSheet } from "react-native";

const data=[
  {id:1, name: "wheat", stock:5, unit:"kg"},
  {id:2, name: "Rice", stock:95, unit:"kg"},
  {id:3, name: "Basmati Rice", stock:5, unit:"kg"},
  {id:4, name: "Pulse", stock:85, unit:"kg"},
  {id:5, name: "Corn", stock:15, unit:"kg"},
]

const HomeScreen = () => {
  const [view, setView] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <View style={styles.buttonContainer}>
        <Pressable style={[styles.button, view===0 ? {backgroundColor:"green"} : null]} onPress={()=>setView(0)}>
          <Text style={[styles.btnText, view===0 ? {color:"white"}:null]}>All Items</Text>
        </Pressable>
        <Pressable style={[styles.button, view===1 ? {backgroundColor:"green"} : null]} onPress={()=>setView(1)}>
          <Text style={[styles.btnText, view===1 ? {color:"white"}:null]}>Low Stock</Text>
        </Pressable>
        <Pressable style={[styles.button, view===2 ? {backgroundColor:"green"} : null]} onPress={()=>setView(2)}>
          <Text style={[styles.btnText, view===2 ? {color:"white"}:null]}>Create</Text>
        </Pressable>
      </View>
        {view === 0 && <AllItems data={data}/>}
        {view === 1 && <AllItems />}     {/* replace with actual component if any */}
        {view === 2 && <CreateScreen />}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { 
    width: "100%",
    height: "100%",
    backgroundColor:"black",
    padding: "4%" 
  },
  title: {
    fontSize: 44, 
    fontWeight: "bold", 
    color:"blue" 
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 10,
    // justifyContent: "space-between",
    marginVertical: 12,
  },
  button: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "green"
  },
  btnText: { 
    fontSize: 14, 
    color: "green" 
  }
});
