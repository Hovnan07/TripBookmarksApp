import React from 'react';
import { View, TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZES } from '../../constants';

interface BluetoothHeaderProps {
  isScanning: boolean;
  onStartScan: () => void;
  onStopScan: () => void;
  scanButtonText: string;
}

export const BluetoothHeader: React.FC<BluetoothHeaderProps> = ({
  isScanning,
  onStartScan,
  onStopScan,
  scanButtonText,
}) => {
  const handlePress = () => {
    if (isScanning) {
      onStopScan();
    } else {
      onStartScan();
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[
          styles.scanButton, 
          isScanning && styles.scanButtonScanning
        ]}
        onPress={handlePress}
        disabled={false} // Allow stopping scan
        activeOpacity={0.8}
      >
        {isScanning ? (
          <View style={styles.scanningContent}>
            <ActivityIndicator 
              size="small" 
              color={COLORS.surface} 
              style={styles.spinner}
            />
            <Text style={styles.scanButtonText}>
              {isScanning ? 'Stop Scanning' : scanButtonText}
            </Text>
          </View>
        ) : (
          <Text style={styles.scanButtonText}>{scanButtonText}</Text>
        )}
      </TouchableOpacity>
      
      {isScanning && (
        <Text style={styles.helpText}>
          Scanning will automatically stop after 10 seconds
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: SPACING.md,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  scanButton: {
    backgroundColor: COLORS.secondary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  scanButtonScanning: {
    backgroundColor: COLORS.error,
  },
  scanningContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spinner: {
    marginRight: SPACING.sm,
  },
  scanButtonText: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
  },
  helpText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
    textAlign: 'center',
    marginTop: SPACING.sm,
    fontStyle: 'italic',
  },
});
