import { router } from "expo-router";
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { postData } from "../services/api";

export default function AddPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [userId, setUserId] = useState("1"); // Default user ID

  const handleSubmit = () => {
    if (!title || !body) {
      Alert.alert("Error", "Title dan Body tidak boleh kosong!");
      return;
    }

    const newData = {
      title: title,
      body: body,
      userId: Number(userId),
    };

    postData(newData)
      .then((res) => {
        if (res.status === 201) {
          // 201 artinya Created
          Alert.alert(
            "Success",
            `Post berhasil dibuat dengan ID: ${res.data.id}`,
          );
          router.back(); // Kembali ke halaman utama setelah sukses
        }
      })
      .catch(() => Alert.alert("Error", "Gagal membuat post baru"));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Title</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Masukkan judul post"
      />

      <Text style={styles.label}>Body</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={body}
        onChangeText={setBody}
        placeholder="Masukkan isi post"
        multiline
      />

      <View style={styles.buttonContainer}>
        <View style={styles.btn}>
          <Button title="Cancel" onPress={() => router.back()} color="red" />
        </View>
        <View style={styles.btn}>
          <Button title="Submit" onPress={handleSubmit} color="green" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  label: { fontWeight: "bold", marginBottom: 5, fontSize: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
  textArea: { height: 100, textAlignVertical: "top" },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  btn: { flex: 0.48 },
});
