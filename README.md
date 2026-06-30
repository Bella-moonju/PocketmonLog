# PockétmonLog

A Pokémon encyclopedia mobile app built with React Native and Expo.

## Description

PockétmonLog lets you browse, search, and view detailed information about the original 151 Pokémon using the PokeAPI.

## Setup

1. Install dependencies
   npm install
2. Install Expo packages
   npx expo install @react-native-async-storage/async-storage
3. Start the app
   npx expo start
4. Scan the QR code with Expo Go

## API

PokeAPI - https://pokeapi.co 

## Screens

- Home page: Browse all 151 Pokémon in a 2-column grid
- Search page: Search by name and filter by type (Fire, Water, Grass)
- Detail: View Pokémon details including image, types, base stats, and abilities

## Features

- Browse 151 Pokémon with sprites
- Search Pokémon by name
- Filter by type (Fire, Water, Grass)
- View detailed stats and abilities
- Reusable PokemonCard component
- Save favourite Pokémon with AsyncStorage

## Stretch Goals Completed

- Type filtering (Fire, Water, Grass)
- Favorites (save Pokémon using AsyncStorage)