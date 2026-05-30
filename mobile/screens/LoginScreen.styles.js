import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f4f6f8",
    padding: 24,
  },
  content: {
    width: "100%",
    maxWidth: 420,
    gap: 14,
  },
  title: {
    color: "#111827",
    fontSize: 30,
    fontWeight: "700",
  },
  subtitle: {
    color: "#4b5563",
    fontSize: 16,
    marginBottom: 8,
  },
  error: {
    color: "#b91c1c",
    fontSize: 14,
  },
});
