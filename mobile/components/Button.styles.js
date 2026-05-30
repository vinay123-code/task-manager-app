import { StyleSheet } from "react-native";

export default StyleSheet.create({
  button: {
    minHeight: 48,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  primary: {
    backgroundColor: "#2563eb",
  },
  outline: {
    borderWidth: 1,
    borderColor: "#2563eb",
    backgroundColor: "transparent",
  },
  danger: {
    backgroundColor: "#fee2e2",
  },
  disabled: {
    opacity: 0.65,
  },
  text: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },
  outlineText: {
    color: "#2563eb",
  },
  dangerText: {
    color: "#991b1b",
  },
});
