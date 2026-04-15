import { useEffect, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { use } from "react";
import { Image, ScrollView, Text, View } from "react-native";

interface PokemonDetails {
    id: number;
    name: string;
    order: number;
    weight: number;
    height: number;
    base_experience: number;
    is_default: boolean;
    location_area_encounters: string;
    abilities: AbilitySlot[];
    forms: NamedResource[];
    game_indices: GameIndex[];
    held_items: HeldItem[];
    moves: MoveSlot[];
    species: NamedResource;
    sprites: Sprites;
    stats: StatSlot[];
    types: TypeSlot[];
    cries: Cries;
    past_abilities: any[]; // Usually empty or specific structures
    past_stats: any[];
    past_types: any[];
}

// Reusable basic resource type (name + url)
interface NamedResource {
    name: string;
    url: string;
}

interface AbilitySlot {
    ability: NamedResource;
    is_hidden: boolean;
    slot: number;
}

interface GameIndex {
    game_index: number;
    version: NamedResource;
}

interface HeldItem {
    item: NamedResource;
    version_details: VersionDetail[];
}

interface VersionDetail {
    rarity: number;
    version: NamedResource;
}

interface MoveSlot {
    move: NamedResource;
    version_group_details: VersionGroupDetail[];
}

interface VersionGroupDetail {
    level_learned_at: number;
    move_learn_method: NamedResource;
    version_group: NamedResource;
}

interface StatSlot {
    base_stat: number;
    effort: number;
    stat: NamedResource;
}

interface TypeSlot {
    slot: number;
    type: NamedResource;
}

interface Cries {
    latest: string;
    legacy: string;
}

interface Sprites {
    back_default: string | null;
    back_female: string | null;
    back_shiny: string | null;
    back_shiny_female: string | null;
    front_default: string | null;
    front_female: string | null;
    front_shiny: string | null;
    front_shiny_female: string | null;
    other?: OtherSprites;
    versions?: any; // Contains generational sprites
}

interface OtherSprites {
    dream_world: { front_default: string | null; front_female: string | null };
    home: { front_default: string | null; front_female: string | null; front_shiny: string | null; front_shiny_female: string | null };
    "official-artwork": { front_default: string | null; front_shiny: string | null };
    showdown: { front_default: string | null; back_default: string | null; /* etc */ };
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

export default function Details() {
    const params = useLocalSearchParams();
    const [pokemon, setPokemon] = useState<PokemonDetails>();

    async function fetchPokemon(){
        try{
            const response = await fetch("https://pokeapi.co/api/v2/pokemon/" + params.name);
            const data = await response.json();
            console.log(JSON.stringify(data.name, null, 2));
            setPokemon(data);
        } catch(e) {
            console.log(e);
        }
    }

    useEffect(() => {
        fetchPokemon();
    }, []);
    if(!pokemon) return <Text>Loading...</Text>;

    return( 
        <ScrollView 
            style={{ backgroundColor: colorsByType[pokemon.types[0].type.name] }}
            // flexGrow: 1 ensures the content can expand to fill the whole screen 
            // even if the content itself is short.
            contentContainerStyle={{ flexGrow: 1 }}
        >
            <Image 
                style={{ 
                width: '100%', 
                aspectRatio: 1, 
                }} 
                source={{ uri: pokemon.sprites.front_default ?? undefined }} 
                resizeMode="contain"
            />
            
            {/* This View now fills all remaining space */}
            <View style={{ 
                padding: 20, 
                backgroundColor: 'white', 
                borderTopLeftRadius: 30, // Added a nice curve common in Pokedex designs
                borderTopRightRadius: 30, 
                flex: 1, // Tells this view to expand
                marginTop: -20 // Pulls it slightly over the image for a modern look
            }}>
                <Text style={{ fontSize: 30, fontWeight: 'bold', textTransform: 'capitalize' }}>
                {pokemon.name}
                </Text>
                
                <View style={{ flexDirection: 'row', gap: 10, marginVertical: 10 }}>
                {pokemon.types.map((type, index) => (
                    <Text 
                    key={index} 
                    style={{ 
                        backgroundColor: colorsByType[type.type.name],
                        color: 'white',
                        paddingHorizontal: 15,
                        paddingVertical: 5,
                        borderRadius: 20,
                        overflow: 'hidden' // Required for borderRadius on iOS Text
                    }}
                    >
                    {type.type.name}
                    </Text>
                ))}
                </View>

                <Text style={{ fontSize: 20, fontWeight: 'bold', marginTop: 10 }}>Abilities</Text>
                {pokemon.abilities.map((ability, index) => (
                <Text key={index} style={{ fontSize: 16, color: '#666', marginTop: 4 }}>
                    • {ability.ability.name}
                </Text>
                ))}
            </View>
        </ScrollView>
    );

}