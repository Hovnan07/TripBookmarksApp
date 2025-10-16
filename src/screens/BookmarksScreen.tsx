import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { CompositeNavigationProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { usePlaces } from '../hooks/usePlaces';
import { useBluetooth } from '../hooks/useBluetooth';
import { BluetoothDevice, TabParamList, RootStackParamList } from '../types';
import { COLORS, SPACING, FONT_SIZES } from '../constants';
import { OpenTripMapPlace } from '../api';

import { EmptyState } from '../components/ui/EmptyState';
import { PlaceCard } from '../components/places/PlaceCard';
import { DeviceCard } from '../components/bluetooth/DeviceCard';

type BookmarksScreenNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList, 'Bookmarks'>,
  StackNavigationProp<RootStackParamList>
>;

interface Props {
  navigation: BookmarksScreenNavigationProp;
}

const BookmarksScreen: React.FC<Props> = ({ navigation }) => {
  const { bookmarkedPlaces, toggleBookmark: togglePlaceBookmark } = usePlaces();
  const { bookmarkedDevices, toggleBookmark: toggleDeviceBookmark } = useBluetooth();

  const handlePlacePress = (place: OpenTripMapPlace) => {
    navigation.navigate('PlaceDetails', { place });
  };

  const renderBookmarkedPlace = ({ item }: { item: OpenTripMapPlace }) => (
    <PlaceCard
      place={item}
      onPress={handlePlacePress}
      onBookmarkPress={togglePlaceBookmark}
    />
  );

  const renderBookmarkedDevice = ({ item }: { item: BluetoothDevice }) => (
    <DeviceCard
      device={item}
      onBookmarkPress={toggleDeviceBookmark}
    />
  );

  const renderPlacesSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Bookmarked Places</Text>
      
      {bookmarkedPlaces.length > 0 ? (
        <FlatList
          data={bookmarkedPlaces}
          renderItem={renderBookmarkedPlace}
          keyExtractor={(item) => `place-${item.xid}`}
          scrollEnabled={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      ) : (
        <EmptyState
          icon="place"
          title="No bookmarked places"
          description="Places you bookmark will appear here"
          style={styles.emptySection}
        />
      )}
    </View>
  );

  const renderDevicesSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Bookmarked Devices</Text>
      
      {bookmarkedDevices.length > 0 ? (
        <FlatList
          data={bookmarkedDevices}
          renderItem={renderBookmarkedDevice}
          keyExtractor={(item) => `device-${item.id}`}
          scrollEnabled={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      ) : (
        <EmptyState
          icon="bluetooth"
          title="No bookmarked devices"
          description="Bluetooth devices you bookmark will appear here"
          style={styles.emptySection}
        />
      )}
    </View>
  );

  const hasAnyBookmarks = bookmarkedPlaces.length > 0 || bookmarkedDevices.length > 0;

  if (!hasAnyBookmarks) {
    return (
      <SafeAreaView style={styles.container}>
        <EmptyState
          icon="bookmark"
          title="No bookmarks yet"
          description="Start exploring places and Bluetooth devices to add them to your bookmarks"
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={[{ key: 'places' }, { key: 'devices' }]}
        renderItem={({ item }) => 
          item.key === 'places' ? renderPlacesSection() : renderDevicesSection()
        }
        keyExtractor={(item) => item.key}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.md,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SPACING.md,
  },
  separator: {
    height: SPACING.sm,
  },
  emptySection: {
    paddingVertical: SPACING.xl,
    minHeight: 150,
  },
});

export default BookmarksScreen;
