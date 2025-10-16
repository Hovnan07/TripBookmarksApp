import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { WebView } from 'react-native-webview';

import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';

import { usePlaces } from '../hooks/usePlaces';
import { RootStackParamList } from '../types';
import { COLORS, SPACING, FONT_SIZES } from '../constants';
import { mapService } from '../services/MapService';
import { openTripMapService, OpenTripMapDetails } from '../api';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

type PlaceDetailsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'PlaceDetails'>;
type PlaceDetailsScreenRouteProp = RouteProp<RootStackParamList, 'PlaceDetails'>;

interface Props {
  navigation: PlaceDetailsScreenNavigationProp;
  route: PlaceDetailsScreenRouteProp;
}

const PlaceDetailsScreen: React.FC<Props> = ({ route }) => {
  const { place } = route.params;
  const { toggleBookmark } = usePlaces();

  const [placeDetails, setPlaceDetails] = useState<OpenTripMapDetails | null>(null);
  const [loading, setLoading] = useState(true);
  console.log({ placeDetails });
  useEffect(() => {
    fetchPlaceDetails();
  }, []);

  const fetchPlaceDetails = async () => {
    try {
      setLoading(true);
      const details = await openTripMapService.getPlaceDetails(place.xid);
      setPlaceDetails(details);
    } catch (error) {
      console.error('Failed to fetch place details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenMaps = async () => {
    try {
      await mapService.openPlaceInMaps(place);
    } catch (error) {
      Alert.alert(
        'Error',
        'Unable to open maps. Please make sure you have a maps app installed.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleGetDirections = async () => {
    try {
      await mapService.getDirections(place);
    } catch (error) {
      Alert.alert(
        'Error',
        'Unable to get directions. Please make sure you have a maps app installed.',
        [{ text: 'OK' }]
      );
    }
  };


  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <LoadingSpinner text="Loading place details..." />
      </SafeAreaView>
    );
  }



  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={2}>
            {placeDetails?.name || place.name}
          </Text>
          <TouchableOpacity
            onPress={() => toggleBookmark(place.xid)}
            style={styles.bookmarkButton}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Icon
              name={place.bookmarked ? 'bookmark' : 'bookmark-border'}
              size={30}
              color={place.bookmarked ? COLORS.accent : COLORS.text.secondary}
            />
          </TouchableOpacity>
        </View>

        {placeDetails?.preview?.source && (
          <WebView
            source={{
              html: `
                <html>
                  <head>
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <style>
                      body { 
                        margin: 0; 
                        padding: 0; 
                        display: flex; 
                        justify-content: center; 
                        align-items: center; 
                        height: 100vh; 
                        background-color: #f5f5f5;
                      }
                      img { 
                        max-width: 100%; 
                        max-height: 100%; 
                        object-fit: contain;
                        border-radius: 8px;
                      }
                    </style>
                  </head>
                  <body>
                    <img src="${placeDetails.preview.source}" alt="Place image" />
                  </body>
                </html>
              `
            }}
            style={styles.image}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            onError={(error) => console.log('WebView error:', error)}
            onLoad={() => console.log('✅ WebView loaded successfully')}
          />
        )}

        <View style={styles.metaContainer}>
          <View style={styles.ratingContainer}>
            <Icon name="star" size={16} color={COLORS.warning} />
            <Text style={styles.rating}>
              {placeDetails?.rate ? `${placeDetails.rate}/10` : place.rate}
            </Text>
          </View>
          {placeDetails?.kinds && (
            <View style={styles.categoryContainer}>
              <Icon name="category" size={16} color={COLORS.text.secondary} />
              <Text style={styles.category}>
                {placeDetails.kinds.split(',')[0].replace('_', ' ')}
              </Text>
            </View>
          )}
        </View>

        {placeDetails?.wikipedia_extracts?.text && (
          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionTitle}>About</Text>
            <Text style={styles.description}>
              {placeDetails.wikipedia_extracts.text}
            </Text>
          </View>
        )}

        {placeDetails?.address && (
          <View style={styles.addressContainer}>
            <Text style={styles.addressTitle}>Address</Text>
            <Text style={styles.addressText}>
              {[
                placeDetails.address.house_number,
                placeDetails.address.road,
                placeDetails.address.neighbourhood,
                placeDetails.address.city,
                placeDetails.address.postcode,
                placeDetails.address.country
              ].filter(Boolean).join(', ')}
            </Text>
          </View>
        )}

        {placeDetails?.wikipedia && (
          <TouchableOpacity
            style={styles.wikipediaButton}
            onPress={() => {
              Alert.alert(
                'Open Wikipedia',
                'This will open the Wikipedia page in your browser.',
                [
                  { text: 'Cancel', style: 'cancel' },
                  {
                    text: 'Open',
                    onPress: () => {
                      // You would use Linking.openURL here in a real app
                      console.log('Opening Wikipedia:', placeDetails.wikipedia);
                    }
                  }
                ]
              );
            }}
          >
            <Icon name="public" size={20} color={COLORS.primary} />
            <Text style={styles.wikipediaButtonText}>View on Wikipedia</Text>
          </TouchableOpacity>
        )}

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.primaryButton} onPress={handleOpenMaps}>
            <Icon name="place" size={20} color={COLORS.surface} />
            <Text style={styles.primaryButtonText}>Open in Maps</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={handleGetDirections}>
            <Icon name="directions" size={20} color={COLORS.primary} />
            <Text style={styles.secondaryButtonText}>Get Directions</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.coordinatesContainer}>
          <Text style={styles.coordinatesTitle}>Coordinates</Text>
          <Text style={styles.coordinatesText}>
            {placeDetails?.point ?
              `${placeDetails.point.lat.toFixed(6)}, ${placeDetails.point.lon.toFixed(6)}` :
              `${place.point.lat.toFixed(6)}, ${place.point.lon.toFixed(6)}`
            }
          </Text>
        </View>
      </ScrollView>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    flex: 1,
    marginRight: SPACING.sm,
  },
  bookmarkButton: {
    padding: SPACING.xs,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SPACING.lg,
  },
  category: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text.secondary,
    marginLeft: SPACING.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: FONT_SIZES.md,
    color: COLORS.success,
    marginLeft: SPACING.xs,
    fontWeight: '500',
  },
  description: {
    fontSize: FONT_SIZES.md,
    lineHeight: 24,
    color: COLORS.text.primary,
    marginBottom: SPACING.xl,
  },
  actionButtons: {
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: 8,
  },
  primaryButtonText: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    marginLeft: SPACING.sm,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: 8,
  },
  secondaryButtonText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    marginLeft: SPACING.sm,
  },
  coordinatesContainer: {
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  coordinatesTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.text.secondary,
    marginBottom: SPACING.xs,
  },
  coordinatesText: {
    fontSize: FONT_SIZES.md,
    fontFamily: 'monospace',
    color: COLORS.text.primary,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: SPACING.md,
  },
  descriptionContainer: {
    marginBottom: SPACING.lg,
  },
  descriptionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
  },
  addressContainer: {
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: 8,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  addressTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text.secondary,
    marginBottom: SPACING.xs,
  },
  addressText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text.primary,
    lineHeight: 20,
  },
  wikipediaButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: 8,
    marginBottom: SPACING.md,
  },
  wikipediaButtonText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '500',
    marginLeft: SPACING.xs,
  },
});

export default PlaceDetailsScreen;
