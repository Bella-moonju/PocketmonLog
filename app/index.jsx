import { useState, useEffect } from 'react'
import { Text, View, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Stack, router } from 'expo-router'
import PokemonCard from '../components/PokemonCard'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function HomeScreen() {
  const [pokemon, setPokemon] = useState([])
  const [loading, setLoading] = useState(true)
  const [showFavorites, setShowFavorites] = useState(false)
  const [favorites, setFavorites] = useState([])

  const fetchPokemon = async () => {
    setLoading(true)
    try {
      const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151')
      const data = await response.json()
      setPokemon(data.results)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const fetchFavorites = async () => {
    const keys = await AsyncStorage.getAllKeys()
    const favoriteKeys = keys.filter(key => key.startsWith('favorite_'))
    const favoriteIds = favoriteKeys.map(k => parseInt(k.replace('favorite_', '')))
    const favoritePokemon = pokemon.filter(p => {
      const index = pokemon.indexOf(p) + 1
      return favoriteIds.includes(index)
    })
    setFavorites(favoritePokemon)
  }

  useEffect(() => {
    fetchPokemon()
  }, [])

  useEffect(() => {
    if (showFavorites) fetchFavorites()
  }, [showFavorites, pokemon])


  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <Stack.Screen options={{ title: 'PockétmonLog' }} />
        <ActivityIndicator size="large" />
        <Text>Loading...</Text>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>PockétmonLog</Text>
        <View style={{ flexDirection: 'row', gap: 16 }}>
          <TouchableOpacity onPress={() => router.push('/search')}>
            <Text style={styles.searchIcon}>🔍</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setShowFavorites(!showFavorites)}>
            <Text style={styles.searchIcon}>{showFavorites ? '❤️' : '🤍'}</Text>
          </TouchableOpacity>
        </View>
      </View>
      <FlatList
        data={showFavorites ? favorites : pokemon}
        keyExtractor={(item) => item.name}
        numColumns={2}
        key={showFavorites ? 'favorites' : 'all'}
        renderItem={({ item }) => ( <PokemonCard name={item.name} id={pokemon.indexOf(item) + 1} /> )}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginVertical: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  searchIcon: {
    fontSize: 24,
  },
})