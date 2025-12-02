import Feed from "components/Feed/Feed";
import { Text, View } from "react-native";

export default function FeedPage() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "center",
        flexDirection: "column",
        padding: 16,
        marginTop: 16,
        marginBottom: -50
      }}
    >
      <Feed />
    </View>
  );
}
