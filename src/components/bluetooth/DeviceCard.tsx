import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { BluetoothDevice } from '../../types';
import { COLORS, SPACING, FONT_SIZES } from '../../constants';

interface DeviceCardProps {
  device: BluetoothDevice;
  onBookmarkPress: (deviceId: string) => void;
}

export const DeviceCard: React.FC<DeviceCardProps> = ({
  device,
  onBookmarkPress,
}) => {
  const getSignalStrengthIcon = (rssi: number): string => {
    if (rssi > -50) return 'signal-cellular-4-bar';
    if (rssi > -60) return 'signal-cellular-3-bar';
    if (rssi > -70) return 'signal-cellular-2-bar';
    return 'signal-cellular-1-bar';
  };

  const getSignalStrengthColor = (rssi: number): string => {
    if (rssi > -50) return COLORS.success;
    if (rssi > -60) return COLORS.warning;
    return COLORS.error;
  };

  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>
            {device.name || 'Unknown Device'}
          </Text>
          <View style={styles.signalContainer}>
            <Icon 
              name={getSignalStrengthIcon(device.rssi)} 
              size={16} 
              color={getSignalStrengthColor(device.rssi)} 
            />
          </View>
        </View>
        
        <Text style={styles.id} numberOfLines={1}>
          ID: {device.id.length > 20 ? `${device.id.substring(0, 20)}...` : device.id}
        </Text>
        
        <Text style={styles.rssi}>
          Signal: {device.rssi} dBm
        </Text>
      </View>
      
      <TouchableOpacity 
        onPress={() => onBookmarkPress(device.id)}
        style={styles.bookmarkButton}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Icon 
          name={device.bookmarked ? 'bookmark' : 'bookmark-border'} 
          size={24} 
          color={device.bookmarked ? COLORS.secondary : COLORS.text.secondary}
        />
      </TouchableOpacity>
    </View>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  name: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    flex: 1,
  },
  signalContainer: {
    marginLeft: SPACING.sm,
  },
  id: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.secondary,
    marginBottom: SPACING.xs,
  },
  rssi: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.secondary,
    fontWeight: '500',
  },
  bookmarkButton: {
    padding: SPACING.sm,
  },
});
