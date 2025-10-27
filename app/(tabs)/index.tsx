// import { Link } from "expo-router";
import MovieCard from "@/Components/MovieCard";
import SearchBar from "@/Components/SearchBar";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies } from "@/services/api";
import { getTrendingMovies } from "@/services/appwrite";
import useFetch from "@/services/useFetch";
import { useRouter } from "expo-router";
import { ActivityIndicator, FlatList, Image, ScrollView, Text, View } from "react-native";
import TrendingCard from "@/Components/TrendingCard";

export default function Index() {
  
  const router = useRouter();


  const {
    data: trendingMovies,
    loading: trendingLoading,
    error: trendingError
  } = useFetch(getTrendingMovies)


  const {
    data: movies, 
    loading: movieLoading,
    error: moviesError
  } = useFetch(() => fetchMovies({query : ''}))


  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />
      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false} contentContainerStyle={{
        minHeight: "100%", paddingBottom: 10}}>
        <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto"/>

        {movieLoading || trendingLoading ? (
          // Buily inside react native and it's a self closing component
          <ActivityIndicator 
          size="large" 
          color="#0000ff" 
          className="mt-10 self-center"
          />
        ) : moviesError || trendingError ? (
          <Text className="text-lg text-white font-bold mt-5 mb-3">Error: {moviesError?.message || trendingError?.message}</Text>
        ) : (
          <View className="flex-1 mt-5">
          <SearchBar
          onPress={() => router.push("/search")}
          placeholder= "Search for a movie"
          />
          {trendingMovies && (
            <View className="mt-10">
              <Text className="text-lg text-white font-bold mb-3">Trending Movies</Text>
              <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              ItemSeparatorComponent={() => 
                <View 
                className="w-4"
                />
              }
              className="mb-4 mt-3"
              data={trendingMovies}
              renderItem={({item, index}) => (
                <TrendingCard movie={item} index={index} />
              )}
              keyExtractor={(item) => item.movie_id.toString()}
              />
            </View>
          )}
          <>
          <Text className="text-lg text-white font-bold mt-5 mb-3">Latest Movies</Text>
          <FlatList
             data={movies}
             renderItem={({item}) => (
             <MovieCard 
                {...item}
             />
             )}
             keyExtractor={(item) => item.id.toString()}
             numColumns={3}
             columnWrapperStyle={{
              justifyContent: 'flex-start',
              gap: 20,
              paddingRight: 5,
              marginBottom: 10
             }}
             className="mt-2 pb-32"
             scrollEnabled={false}
          />
          </>

        </View>
        )}

        
        <View className="flex-1 align-center">
          <Text className="text-5xl font-bold text-white text-center">Welcome!</Text>
          <Text className="text-2xl font-bold text-light-300 text-center">Youtube: 2:59:00 - Continue - Day 9: 00:06:00 minutes Remaining</Text>
        </View>
      </ScrollView>
    </View>
  );
}
