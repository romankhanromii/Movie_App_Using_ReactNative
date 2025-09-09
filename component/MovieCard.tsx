import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";
import { Link } from "expo-router";
import { icons } from "@/constants/icons";

const MovieCard = ({
  id,
  poster_path,
  title,
  vote_average,
  release_date,
}: Movie) => {
  return (
    <Link href={`/movie/${id}`} asChild>
      <TouchableOpacity className="w-[48%] mb-5 mx-1">
        <View className="relative">
          <Image
            source={{
              uri: poster_path
                ? `https://image.tmdb.org/t/p/w500${poster_path}` // Fixed the URL (changed "tmbd" to "tmdb")
                : "https://placehold.co/600x900/1a1a1a/ffffff.png?text=No+Image",
            }}
            className="w-full h-64 rounded-lg"
            resizeMode="cover"
          />
          {/* {vote_average && (
            <View className="absolute top-2 right-2 bg-primary opacity-90 px-2 py-1 rounded-full">
              <Text className="text-white text-xs font-bold">
                ⭐ {vote_average.toFixed(1)}
              </Text>
            </View>
          )} */}
        </View>
        <View className="mt-2">
          <Text className="text-white text-sm font-bold" numberOfLines={1}>
            {title}
          </Text>
          {release_date && (
            <Text className="text-light-300 text-xs mt-1">
              {new Date(release_date).getFullYear()}
            </Text>
          )}
        </View>
        <View className=" flex-row items-center justify-start gap-x-1">
          <Image source={icons.star} className=" size-4" />
          <Text className=" text-xs text-white font-bold uppercase">
            {Math.round(vote_average / 2)}
          </Text>
        </View>
        <View className=" flex-row items-center justify-between">
          <Text className=" text-xs text-light-300 font-medium mt-1">
            {release_date?.split("-")[0]}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;
