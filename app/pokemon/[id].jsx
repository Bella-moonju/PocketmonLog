import { useState, useEffect } from 'react'
import { Text, View, StyleSheet, Image, ScrollView, ActivityIndicator, TouchableOpacity  } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Stack, useLocalSearchParams, router } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function DetailScreen() {
    const { id } = useLocalSearchParams()
    const [pokemon, setPokemon] = useState(null)
    const [loading, setLoading] = useState(true)
    const [isFavorite, setIsFavorite] = useState(false)

    useEffect(() => {
        const fetchPokemon = async () => {
            try {
                const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
                const data = await response.json()
                setPokemon(data)
            } catch (error) {
                console.log(error)
            } finally {
                setLoading(false)
            }
        }

        fetchPokemon()
    }, [id])

    useEffect(() => {
        const checkFavorite = async () => {
            const saved = await AsyncStorage.getItem(`favorite_${id}`)
            setIsFavorite(saved === 'true')
            }
            checkFavorite()
        }, [id])

        const toggleFavorite = async () => {
        if (isFavorite) {
            await AsyncStorage.removeItem(`favorite_${id}`)
            setIsFavorite(false)
        } else {
            await AsyncStorage.setItem(`favorite_${id}`, 'true')
            setIsFavorite(true)
        }
    }

    if (loading) {
        return (
        <SafeAreaView style={styles.center}>
            <ActivityIndicator size="large" />
        </SafeAreaView>
        )
    }

    return (
        <SafeAreaView style={styles.container}>
            <Stack.Screen options={{ title: pokemon ? pokemon.name[0].toUpperCase() + pokemon.name.slice(1) : 'Loading...',  headerBackVisible: false, headerRight: () => (
                <TouchableOpacity onPress={toggleFavorite} style={{ paddingLeft: 5 }}>
                    <Text style={{ fontSize: 25 }}>{isFavorite ? '❤️' : '🤍'}</Text>
                </TouchableOpacity>
            )
        }} />

        <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.imageCard}>
                <Image
                source={{ uri: pokemon.sprites.other['official-artwork'].front_default }}
                style={styles.image}
                />
            </View>

            <Text style={styles.number}>#{id}</Text>
            <Text style={styles.name}>{pokemon.name}</Text>

            <View style={styles.types}>
            {pokemon.types.map(t => (
                <View key={t.type.name} style={styles.typeBadge}>
                <Text style={styles.typeText}>{t.type.name}</Text>
                </View>
            ))}
            </View>

            <View style={styles.infoCard}>
                <Text style={styles.sectionTitle}>Base Stats</Text>

                {pokemon.stats.slice(0, 3).map(s => (
                    <View key={s.stat.name} style={styles.statRow}>
                        <Text style={styles.statName}>{s.stat.name.toUpperCase()}</Text>
                        <View style={styles.barBg}>
                        <View style={[styles.barFill, { width: `${(s.base_stat / 255) * 100}%` }]} />
                        </View>
                        <Text style={styles.statVal}>{s.base_stat}</Text>
                    </View>
                ))}
            </View>

            <View style={styles.infoCard}>
                <Text style={styles.sectionTitle}>Abilities</Text>
                {pokemon.abilities.map(a => (
                    <Text key={a.ability.name} style={styles.ability}>{a.ability.name}</Text>
                ))}
            </View>

            <TouchableOpacity style={styles.button} onPress={() => router.back()}>
                <Text style={styles.buttonText}>Back</Text>
            </TouchableOpacity>
        </ScrollView>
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
    content: {
        padding: 20,
        alignItems: 'center',
    },
    imageCard: {
        width: 260,
        height: 260,
        backgroundColor: '#fff',
        borderRadius: 130,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        elevation: 4,
        shadowOffset: { width: 0, height: 4 },
    },
    infoCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        width: '100%',
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        },
    image: {
        width: 200,
        height: 200,
    },
    number: {
        fontSize: 14,
        color: '#999',
        alignSelf: 'flex-start',
    },
    name: {
        fontSize: 32,
        fontWeight: 'bold',
        textTransform: 'capitalize',
        alignSelf: 'flex-start',
        marginBottom: 8,
    },
    types: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 20,
        alignSelf: 'flex-start',
    },
    typeBadge: {
        backgroundColor: '#E53935',
        paddingHorizontal: 14,
        paddingVertical: 4,
        borderRadius: 20,
    },
    typeText: {
        color: '#fff',
        fontWeight: 'bold',
        textTransform: 'capitalize',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        alignSelf: 'flex-start',
        marginTop: 8,
        marginBottom: 8,
    },
    statRow: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        marginBottom: 8,
        gap: 8,
    },
    statName: {
        width: 60,
        fontSize: 11,
        fontWeight: 'bold',
    },
    barBg: {
        flex: 1,
        height: 12,
        backgroundColor: '#ddd',
        borderRadius: 6,
    },
    barFill: {
        height: 12,
        backgroundColor: '#E53935',
        borderRadius: 6,
    },
    statVal: {
        width: 30,
        fontSize: 12,
        textAlign: 'right',
    },
    ability: {
        fontSize: 16,
        textTransform: 'capitalize',
        marginBottom: 4,
        alignSelf: 'flex-start',
    },
    button: {
        backgroundColor: '#E53935',
        padding: 16,
        borderRadius: 12,
        marginTop: 24,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
})
