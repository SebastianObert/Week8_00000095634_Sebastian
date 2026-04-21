import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { getPostComments, getPostDetail, getUserDetail } from "../services/api";

export default function PostDetail() {
  const { id, userId } = useLocalSearchParams<{ id: string; userId: string }>();

  const [user, setUser] = useState<any>(null);
  const [post, setPost] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);

  useEffect(() => {
    if (id) {
      getPostDetailData();
      getUserData();
      getCommentsData();
    }
  }, [id]);

  const getUserData = () => {
    getUserDetail(Number(userId)).then((res) => {
      if (res.status === 200) setUser(res.data);
    });
  };

  const getPostDetailData = () => {
    getPostDetail(Number(id)).then((res) => {
      if (res.status === 200) setPost(res.data);
    });
  };

  // Fetch daftar komentar
  const getCommentsData = () => {
    getPostComments(Number(id)).then((res) => {
      if (res.status === 200) setComments(res.data);
    });
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={styles.postContainer}>
        <Text style={styles.title}>{post?.title}</Text>
        <Text style={styles.body}>{post?.body}</Text>

        <View style={styles.authorBox}>
          <Text style={{ fontWeight: "bold" }}>Post Created By</Text>
          <Text>Name: {user?.name}</Text>
          <Text>Email: {user?.email}</Text>
        </View>
      </View>

      <View style={styles.commentsSection}>
        <Text style={styles.commentHeader}>Comments ({comments.length})</Text>
        {comments.map((comment) => (
          <View key={comment.id} style={styles.commentCard}>
            <Text style={styles.commentName}>{comment.name}</Text>
            <Text style={styles.commentEmail}>{comment.email}</Text>
            <Text style={styles.commentBody}>{comment.body}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  postContainer: { padding: 20, borderBottomWidth: 1, borderColor: "#eee" },
  title: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 20,
    marginBottom: 15,
  },
  body: { textAlign: "center", fontSize: 16, marginBottom: 20 },
  authorBox: {
    backgroundColor: "#f0f8ff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  commentsSection: { padding: 20 },
  commentHeader: { fontSize: 18, fontWeight: "bold", marginBottom: 15 },
  commentCard: {
    backgroundColor: "#f9f9f9",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  commentName: { fontWeight: "bold", color: "#333" },
  commentEmail: {
    fontStyle: "italic",
    color: "#777",
    marginBottom: 5,
    fontSize: 12,
  },
  commentBody: { color: "#444" },
});
