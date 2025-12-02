import React from 'react';
import { View, Text, Button } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { place, rating } = route.params;

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Welcome to {place}</Text>
      <Text>Rating: {rating} stars</Text>
      {rating === 5 && <Text style={{ color: 'gold' }}>Top Pick!</Text>}
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}