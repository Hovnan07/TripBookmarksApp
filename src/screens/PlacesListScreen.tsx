import React, { useEffect, useCallback, useMemo } from 'react';
import { StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';

import { usePlaces } from '../hooks/usePlaces';
import { RootStackParamList } from '../types';
import { COLORS, SPACING } from '../constants';

import { SearchInput } from '../components/ui/SearchInput';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { EmptyState } from '../components/ui/EmptyState';
import { PlaceCard } from '../components/places/PlaceCard';
import { OpenTripMapPlace } from '../api';

type PlacesListScreenNavigationProp = StackNavigationProp<RootStackParamList, 'PlacesList'>;
type PlacesListScreenRouteProp = RouteProp<RootStackParamList, 'PlacesList'>;

interface Props {
  navigation: PlacesListScreenNavigationProp;
  route: PlacesListScreenRouteProp;
}

const PlacesListScreen: React.FC<Props> = ({ navigation }) => {
  const {
    places,
    searchQuery,
    loading,
    loadingMore,
    hasPlaces,
    loadPlaces,
    loadMorePlaces,
    toggleBookmark,
    setSearchQuery,
  } = usePlaces();

  useEffect(() => {
    loadPlaces();
  }, []);

  const handlePlacePress = (place: OpenTripMapPlace) => {
    navigation.navigate('PlaceDetails', { place });
  };

  const handleLoadMore = () => {
      loadMorePlaces();
  };

  const renderPlace = useCallback(({ item }: { item: OpenTripMapPlace }) => (
    <PlaceCard
      place={item}
      onPress={handlePlacePress}
      onBookmarkPress={toggleBookmark}
    />
  ), [handlePlacePress, toggleBookmark]);

  const renderHeader = useMemo(() => (
    <SearchInput
      value={searchQuery}
      onChangeText={setSearchQuery}
      placeholder="Search places..."
    />
  ), [searchQuery, setSearchQuery]);

  const renderFooter = useCallback(() => {
    if (!loadingMore) return null;
    
    return (
      <LoadingSpinner text="Loading more places..." />
    );
  }, [loadingMore]);

  if (loading && !hasPlaces) {
    return (
      <SafeAreaView style={styles.container}>
        {renderHeader}
        <LoadingSpinner text="Loading places..." />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={places}
        renderItem={renderPlace}
        keyExtractor={(item) => item.xid}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          <EmptyState
            icon="place"
            title="No places found"
            description={
              searchQuery 
                ? "Try adjusting your search terms"
                : "No places available at the moment"
            }
          />
        }
        contentContainerStyle={[
          styles.listContainer,
          !hasPlaces && styles.emptyContainer
        ]}
        showsVerticalScrollIndicator={false}
        refreshing={loading && !loadingMore}
        onRefresh={() => loadPlaces()}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.1}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContainer: {
    padding: SPACING.md,
  },
  emptyContainer: {
    flex: 1,
  },
});

export default PlacesListScreen;
