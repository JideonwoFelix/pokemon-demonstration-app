import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  interface Pokemon {
    name: string;
    url: string;
    image: string;
    imageBack: string;
    types: PokemonType[];
  }

  interface PokemonType {
    type: {
      name: string;
      url: string;
    };
  }

  const colorsByType: Record<string, string> = {
    grass: "green",
    fire: "orange",
    water: 'blue',
    bug: 'green',
    poison: 'purple',
    normal: 'gray',
    fighting: 'red',
    flying: 'blue',
    ground: 'brown',
    rock: 'gray',
    ghost: 'purple',
    ice: 'blue',
    electric: 'yellow',
    psychic: 'pink',
    dark: 'black',
  }

  useEffect(() => {
    //fetch pokemons
    fetchPokemons();
  }, []);

  async function fetchPokemons() {
    try {
      const reponse = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
      const data = await reponse.json();

      const datailedPokemons = await Promise.all(
        data.results.map(async (pokemon: Pokemon) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          // console.log(JSON.stringify(details, null, 2));
          return {
            name: pokemon.name,
            image: details.sprites.front_default,
            imageBack: details.sprites.back_default,
            types: details.types,
          };
        }),
      );
      // console.log(JSON.stringify(datailedPokemons[0].types[0], null, 2));
      setPokemons(datailedPokemons);
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <ScrollView
      contentContainerStyle={{
      padding: 10,
      flexDirection: 'row', // Align items horizontally
      flexWrap: 'wrap',     // Wrap items to the next line
      justifyContent: 'space-between', // Space items evenly
    }}>
      <Text style={{ fontSize: 42, fontWeight: 'bold', marginBottom: 20, marginTop: 50 }}>Pokedex</Text>
      <View
        style={{
        flexDirection: 'row', // Align items horizontally
        flexWrap: 'wrap',     // Wrap items to the next line
        justifyContent: 'space-between', // Space items evenly
      }}>
        {pokemons.map((pokemon) => (
          <Link key={pokemon.name}
            style={{
              backgroundColor: colorsByType[pokemon.types[0].type.name] || 'gray',
              padding: 10,
              borderRadius: 10,
              marginBottom: 15,
              width: '48%', // This creates the 2-column effect
              alignItems: 'center'
            }}
            href={{ pathname:'/details', params: { name: pokemon.name } }}
          >
            <View style={{ flexDirection: "row" }}>
              <View style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Text style={styles.name}>{pokemon.name}</Text>
                <View style={{ display: 'flex', flexDirection: 'row', gap: 10 }}>
                  {pokemon.types.map((type, index) => (
                    <Text key={index} style={styles.type}>{type.type.name}</Text>
                  ))}
                </View>
              </View>
              <Image
                source={{ uri: pokemon.image }}
                style={{ width: 100, height: 100 }}
              />
              {/* <Image
                source={{ uri: pokemon.imageBack }}
                style={{ width: 150, height: 150 }}
              /> */}
            </View>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  name: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  type: {
    fontSize: 8,
    fontWeight: 'bold',
    color: 'black',
    backgroundColor: '#ffffff55',
    padding: 2,
    paddingInline: 4,
    borderRadius: 50
  },
})