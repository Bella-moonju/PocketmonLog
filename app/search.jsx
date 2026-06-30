import { useState, useEffect } from 'react'
import { Text, View, StyleSheet, FlatList, TextInput, Pressable, ActivityIndicator, TouchableOpacity  } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import PokemonCard from '../components/PokemonCard'
import { Stack, router } from 'expo-router'

export default function SearchScreen() {
    const [allPokemon, setAllPokemon] = useState([])
    const [query, setQuery] = useState('')
    const [selectedType, setSelectedType] = useState('all')
    const [loading, setLoading] = useState(true)

    const types = ['all', 'fire', 'water', 'grass']

    useEffect(() => {
        const fetchByType = async () => {
        setLoading(true)
        try {
            if (selectedType === 'all') {
                const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151')
                const data = await response.json()
                setAllPokemon(data.results.map((p, i) => ({ name: p.name, id: i + 1 })))
            } else {
                const response = await fetch(`https://pokeapi.co/api/v2/type/${selectedType}`)
                const data = await response.json()
                const allTypePokemons = data.pokemon.map(p => p.pokemon)

                const original151 = allTypePokemons.filter(p => {
                const id = parseInt(p.url.split('/').slice(-2)[0])
                return id <= 151
            })

            const result = original151.map(p => ({
                name: p.name,
                id: parseInt(p.url.split('/').slice(-2)[0])
            }))

                setAllPokemon(result)
            }
            } catch (error) {
                console.log(error)
            } finally {
                setLoading(false)
            }
        }

        fetchByType()
    }, [selectedType])

    const filtered = allPokemon.filter(p => p.name.includes(query.toLowerCase()))

    if (loading) {
        return (
        <SafeAreaView style={styles.center}>
            <ActivityIndicator size="large" />
        </SafeAreaView>
        )
    }

    return (
        <SafeAreaView style={styles.container}>
            <Stack.Screen options={{ title: 'Search', headerBackVisible: false }} />

        <TouchableOpacity style={styles.button} onPress={() => router.back()}>
            <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>

        <View style={styles.inputWrapper}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
                style={styles.input}
                placeholder="Search Your Favorite Pokémon..."
                placeholderTextColor="#999"
                value={query}
                onChangeText={setQuery}
            />
        </View>

        <View style={styles.chips}>
            {types.map(type => (
            <Pressable
                key={type}
                style={[styles.chip, selectedType === type && styles.chipActive]}
                onPress={() => setSelectedType(type)}
            >
                <Text style={[styles.chipText, selectedType === type && styles.chipTextActive]}>
                {type}
                </Text>
            </Pressable>
            ))}
        </View>

        <FlatList
            data={filtered}
            keyExtractor={(item) => item.name}
            numColumns={2}
            key={selectedType}
            renderItem={({ item }) => ( <PokemonCard name={item.name} id={item.id} /> )}
        />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 12,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        marginBottom: 10,
        paddingHorizontal: 12,
    },
    input: {
        flex: 1,
        padding: 12,
        fontSize: 16,
    },
    searchIcon: {
        fontSize: 18,
        marginRight: 6,
    },
    button: {
        backgroundColor: '#E53935',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        marginBottom: 10,
        alignSelf: 'flex-start',
    },
    buttonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
    },
    chips: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 12,
    },
    chip: {
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#ccc',
        backgroundColor: '#fff',
    },
    chipActive: {
        backgroundColor: '#E53935',
        borderColor: '#E53935',
    },
    chipText: {
        textTransform: 'capitalize',
        fontSize: 12,
    },
    chipTextActive: {
        color: '#fff',
        fontWeight: 'bold',
    },
})
