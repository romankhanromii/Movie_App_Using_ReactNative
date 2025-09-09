import React from "react";
import { View, Text, Animated } from "react-native";
import { Feather } from "@expo/vector-icons"; // or your preferred icon library

type EmptyStateComponentProps = {
  searchQuery: string;
  loading: boolean;
  error: boolean;
};

export const EmptyStateComponent = ({
  searchQuery,
  loading,
  error,
}: EmptyStateComponentProps) => {
  const scaleAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (!loading && !error) {
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }).start();
    }
  }, [loading, error, scaleAnim]);

  if (loading || error) return null;

  return (
    <Animated.View
      style={{
        transform: [{ scale: scaleAnim }],
      }}
      className="flex-1 justify-center items-center mt-20 px-8"
    >
      {/* <View className="bg-gray-50 dark:bg-gray-800 rounded-full p-6 mb-6">
        <Feather
          name={searchQuery.trim() ? "search" : "film"}
          size={48}
          color={searchQuery.trim() ? "#9CA3AF" : "#6366F1"}
        />
      </View> */}

      <Text className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3 text-center">
        {searchQuery.trim() ? "No Movies Found" : "Discover Movies"}
      </Text>

      <Text className="text-base text-gray-500 dark:text-gray-400 text-center leading-6 max-w-xs">
        {searchQuery.trim()
          ? `We couldn't find any movies matching "${searchQuery}". Try a different search term.`
          : "Search for your favorite movies and discover new ones to watch!"}
      </Text>

      {searchQuery.trim() && (
        <View className="mt-6 bg-blue-50 dark:bg-blue-900/20 px-4 py-3 rounded-lg">
          <Text className="text-sm text-blue-600 dark:text-blue-400 text-center font-medium">
            💡 Try searching for actors, directors, or genres
          </Text>
        </View>
      )}
    </Animated.View>
  );
};
