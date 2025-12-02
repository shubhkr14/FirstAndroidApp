// AllItems.jsx
import React from "react";
import { StyleSheet, Text, View, FlatList } from "react-native";

const AllItems = ({ data = [] }) => {
  return (
    <View>
      <View style={styles.headingContainer}>
        <Text style={styles.headingText}>AllItems</Text>
        <Text style={styles.headingText}>Quantity</Text>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View
            style={[
              styles.itemContainer,
              { backgroundColor: item.stock < 20 ? "#ebaea8ff" : "#b1e8c8ff" },
            ]}
          >
            <Text style={styles.itemText}>{item.name}</Text>
            <Text style={styles.itemText}>{item.stock}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default AllItems;

const styles = StyleSheet.create({
  headingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  headingText: {
    fontWeight: "500",
    fontSize: 14,
  },
  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
    marginVertical: 6,
  },
  itemText: {
    fontWeight: "500",
    fontSize: 14,
  },
});
