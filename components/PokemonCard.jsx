import { Text, Image, StyleSheet, Pressable } from 'react-native'
import { router } from 'expo-router'

const COLORS = ['#C5E8C5', '#F5CBA7', '#AED6F1', '#F9E79F', '#D7BDE2', '#A9DFBF', '#F1948A', '#AEB6BF']

export default function PokemonCard({ name, id }) {
    const color = COLORS[id % COLORS.length]

    return (
        <Pressable style={[styles.card, { backgroundColor: color }]} onPress={() => router.push(`/pokemon/${id}`)}>
                <Image
                    source={{ uri: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png` }}
                    style={styles.image}
                />
                <Text style={styles.number}>N°{id}</Text>
                <Text style={styles.name}>{name}</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        margin: 8,
        borderRadius: 16,
        padding: 12,
        alignItems: 'center',
        minHeight: 150,
    },
    image: {
        width: 120,
        height: 120,
    },
    name: {
        fontSize: 14,
        fontWeight: 'bold',
        textTransform: 'capitalize',
        marginTop: 8,
        color: '#333',
    },
    number: {
        fontSize: 12,
        color: '#666',
        marginTop: 2,
    },
})