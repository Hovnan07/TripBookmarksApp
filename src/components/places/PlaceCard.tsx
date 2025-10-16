import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { OpenTripMapPlace } from '../../api';
import { COLORS, SPACING, FONT_SIZES } from '../../constants';

interface PlaceCardProps {
  place: OpenTripMapPlace;
  onPress: (place: OpenTripMapPlace) => void;
  onBookmarkPress: (placeId: string) => void;
}

export const PlaceCard: React.FC<PlaceCardProps> = ({
  place,
  onPress,
  onBookmarkPress,
}) => {
  return (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => onPress(place)}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>
          {place.name}
        </Text>
        <View style={styles.ratingContainer}>
          <Icon name="star" size={16} color={COLORS.warning} />
          <Text style={styles.rating}>{place.rate}</Text>
        </View>
      </View>
      
      <TouchableOpacity 
        onPress={() => onBookmarkPress(place.xid)}
        style={styles.bookmarkButton}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Icon 
          name={place.bookmarked ? 'bookmark' : 'bookmark-border'} 
          size={24} 
          color={place.bookmarked ? COLORS.accent : COLORS.text.secondary}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SPACING.xs,
  },
  category: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
    marginBottom: SPACING.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.success,
    marginLeft: SPACING.xs,
    fontWeight: '500',
  },
  bookmarkButton: {
    padding: SPACING.sm,
  },
});
