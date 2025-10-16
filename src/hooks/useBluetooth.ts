import { useCallback, useEffect } from 'react';
import { useAppStore } from '../stores/useAppStore';
import { bluetoothService } from '../services/BluetoothService';
import { BluetoothDevice } from '../types';
import { BleManager } from 'react-native-ble-plx';

const bleManager = new BleManager();

export const useBluetooth = () => {
  const {
    bluetoothDevices,
    bookmarkedDevices,
    isScanning,
    setBluetoothDevices,
    toggleDeviceBookmark,
    setScanning,
  } = useAppStore();

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      bluetoothService.cleanup();
    };
  }, []);

  const startScan = useCallback(async () => {
if (isScanning) return;
    bleManager.startDeviceScan(null, null, (error, device) => {
      console.log('Device discovered:', device);
      if (error) {
        console.error('Bluetooth scan error:', error);
        setScanning(false);
        return;
      }
    });
    

    const discoveredDevices: BluetoothDevice[] = [];

    const onDeviceDiscovered = (device: BluetoothDevice) => {
      console.log('Device discovered:', device);
      const existingIndex = discoveredDevices.findIndex(d => d.id === device.id);
      if (existingIndex >= 0) {
        // Update existing device (e.g., RSSI might change)
        discoveredDevices[existingIndex] = device;
      } else {
        discoveredDevices.push(device);
      }
      setBluetoothDevices([...discoveredDevices]);
    };

    const onScanStart = () => {
      setScanning(true);
      setBluetoothDevices([]);
    };

    const onScanStop = () => {
      setScanning(false);
    };

    const onError = (error: string) => {
      console.error('Bluetooth scan error:', error);
      setScanning(false);
    };

    try {
      await bluetoothService.startScan(
        onDeviceDiscovered,
        onScanStart,
        onScanStop,
        onError
      );
    } catch (error) {
      console.error('Failed to start Bluetooth scan:', error);
      setScanning(false);
    }
  }, [isScanning, setBluetoothDevices, setScanning]);

  const stopScan = useCallback(() => {
    bluetoothService.stopScan(() => setScanning(false));
  }, [setScanning]);

  const clearDevices = useCallback(() => {
    setBluetoothDevices([]);
  }, [setBluetoothDevices]);

  return {
    // Data
    devices: bluetoothDevices,
    bookmarkedDevices,
    isScanning,
    
    // Actions
    startScan,
    stopScan,
    clearDevices,
    toggleBookmark: toggleDeviceBookmark,
    
    // Computed
    hasDevices: bluetoothDevices.length > 0,
    hasBookmarks: bookmarkedDevices.length > 0,
    scanButtonText: isScanning ? 'Scanning...' : 'Scan for Devices',
  };
};
