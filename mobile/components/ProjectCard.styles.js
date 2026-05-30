import { StyleSheet } from "react-native";

export default StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
    backgroundColor: "#ffffff",
    padding: 14,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  title: {
    color: "#111827",
    fontSize: 17,
    fontWeight: "700",
  },
  description: {
    color: "#4b5563",
    fontSize: 14,
  },
});
