import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Button, Pressable, ScrollView, Text, View } from "react-native";
import { getPosts } from "../../services/api";

export default function Index() {
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    getAllPosts();
  }, []);

  const getAllPosts = () => {
    getPosts()
      .then((res) => {
        if (res.status === 200) {
          setPosts(res.data);
        }
      })
      .catch(() => console.log("error fetching posts"));
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Tombol Add New Post sesuai Tugas 1 */}
      <View style={{ padding: 15, backgroundColor: "#fff", elevation: 2 }}>
        <Button
          title="Add New Post"
          onPress={() => router.push("/addPost")}
          color="#007BFF"
        />
      </View>

      <ScrollView contentContainerStyle={{ padding: 10 }}>
        {posts.map((post) => (
          <Pressable
            key={post.id}
            style={{
              padding: 15,
              borderWidth: 1,
              borderColor: "#ccc",
              marginBottom: 10,
              borderRadius: 5,
              backgroundColor: "#f9f9f9",
            }}
            onPress={() =>
              router.push({
                pathname: "/postDetail",
                params: { id: post.id, userId: post.userId },
              })
            }
          >
            <Text style={{ fontWeight: "bold", marginBottom: 5 }}>
              Post Number: {post.id}
            </Text>
            <Text style={{ fontWeight: "bold", fontSize: 16 }}>
              {post.title}
            </Text>
            <Text style={{ marginTop: 5, color: "#555" }}>{post.body}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
