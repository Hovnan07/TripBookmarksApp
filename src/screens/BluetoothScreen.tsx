import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

import { useBluetooth } from '../hooks/useBluetooth';
import { BluetoothDevice, TabParamList } from '../types';
import { COLORS, SPACING } from '../constants';

import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { EmptyState } from '../components/ui/EmptyState';
import { DeviceCard } from '../components/bluetooth/DeviceCard';
import { BluetoothHeader } from '../components/bluetooth/BluetoothHeader';

type BluetoothScreenNavigationProp = BottomTabNavigationProp<TabParamList, 'Bluetooth'>;

interface Props {
  navigation: BluetoothScreenNavigationProp;
}

const BluetoothScreen: React.FC<Props> = () => {
  const {
    devices,
    isScanning,
    hasDevices,
    startScan,
    stopScan,
    toggleBookmark,
    scanButtonText,
  } = useBluetooth();

  const renderDevice = ({ item }: { item: BluetoothDevice }) => (
    <DeviceCard
      device={item}
      onBookmarkPress={toggleBookmark}
    />
  );

  const renderHeader = () => (
    <BluetoothHeader
      isScanning={isScanning}
      onStartScan={startScan}
      onStopScan={stopScan}
      scanButtonText={scanButtonText}
    />
  );

  const renderContent = () => {
    if (isScanning && !hasDevices) {
      return (
        <LoadingSpinner 
          text="Scanning for Bluetooth devices..." 
          style={styles.loadingContainer}
        />
      );
    }

    if (!hasDevices && !isScanning) {
      return (
        <EmptyState
          icon="bluetooth"
          title="No devices found"
          description='Tap "Scan for Devices" to discover nearby Bluetooth devices'
          style={styles.emptyContainer}
        />
      );
    }

    return (
      <FlatList
        data={devices}
        renderItem={renderDevice}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {renderContent()}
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
  loadingContainer: {
    flex: 1,
    paddingTop: SPACING.xl,
  },
  emptyContainer: {
    flex: 1,
    paddingTop: SPACING.xl,
  },
});

export default BluetoothScreen;
