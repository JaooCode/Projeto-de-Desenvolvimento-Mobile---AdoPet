import { ScrollView, FlatList } from 'react-native';
import { pets } from '../data/pets';
import PetCard from '../components/PetCard';

export default function PetListScreen({ navigation }) {
  return (
    <ScrollView>
      <FlatList
        data={pets}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <PetCard
            pet={item}
            onPress={() => navigation.navigate('Detail', { pet: item })}
            onAdopt={() => navigation.navigate('Adopt', { pet: item })}
          />
        )}
      />
    </ScrollView>
  );
}