import { StyleSheet } from "react-native";

export default StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
    backgroundColor: "#ffffff",
    padding: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#2563eb",
    borderRadius: 6,
  },
  checkboxChecked: {
    backgroundColor: "#2563eb",
  },
  checkmark: {
    color: "#ffffff",
    fontWeight: "700",
  },
  content: {
    flex: 1,
    gap: 3,
  },
  title: {
    color: "#111827",
    fontSize: 16,
    fontWeight: "600",
  },
  completeTitle: {
    color: "#6b7280",
    textDecorationLine: "line-through",
  },
  dueDate: {
    color: "#6b7280",
    fontSize: 13,
  },
});
