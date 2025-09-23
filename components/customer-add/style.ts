import { COLORS } from "@/theme/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    margin: 20,
    backgroundColor: COLORS.primary[100],
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    width: '80%',
    gap: 12
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: COLORS.primary[200],
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 12
  },
  button: {
    borderRadius: 10,
    padding: 10,
    elevation: 2,
    flex: 1,
  },
  buttonSave: {
    backgroundColor: COLORS.details.blue,
  },
  buttonClose: {
    backgroundColor: COLORS.details.red,
  },
  textStyle: {
    color: COLORS.primary[100],
    fontWeight: 'bold',
    textAlign: 'center',
  },
});