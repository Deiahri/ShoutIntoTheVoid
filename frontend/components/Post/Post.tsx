import { Text, View } from "react-native";
import { PostObj } from "@shared/types/post";

export default function Post({ post }: { post: PostObj }) {
  return (
    <View style={{ width: "100%", padding: 16, backgroundColor: "black", gap: 4, borderRadius: 8 }}>
      <Text style={{ fontSize: 16, color: "white" }}>{post.message}</Text>
      <Text style={{ fontWeight: 800, color: '#fffb' }}>{post.userID}</Text>
    </View>
  );
}
