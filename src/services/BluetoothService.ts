import { BleManager, Device } from 'react-native-ble-plx';
import { PermissionsAndroid, Platform, Alert } from 'react-native';
import { BluetoothDevice } from '../types';
import { BLUETOOTH } from '../constants';

class BluetoothService {
  private bleManager: BleManager | null = null;
  private scanTimeout: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.initializeBluetooth();
  }

  private initializeBluetooth = (): BleManager => {
    if (!this.bleManager) {
      this.bleManager = new BleManager();
    }
    return this.bleManager;
  };

  private requestBluetoothPermissions = async (): Promise<boolean> => {
    if (Platform.OS !== 'android') {
      return true;
    }

    const permissions = [
      PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
      PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    ];
    
    try {
      const granted = await PermissionsAndroid.requestMultiple(permissions);
      return Object.values(granted).every(
        permission => permission === PermissionsAndroid.RESULTS.GRANTED
      );
    } catch (error) {
      console.warn('Bluetooth permission request error:', error);
      return false;
    }
  };

  public startScan = async (
    onDeviceDiscovered: (device: BluetoothDevice) => void,
    onScanStart: () => void,
    onScanStop: () => void,
    onError?: (error: string) => void
  ): Promise<void> => {
    const hasPermissions = await this.requestBluetoothPermissions();
    
    if (!hasPermissions) {
      const message = 'Bluetooth and location permissions are required to scan for devices.';
      Alert.alert('Permissions Required', message);
      onError?.(message);
      return;
    }

    const manager = this.initializeBluetooth();
    
    // Check if Bluetooth is enabled
    const state = await manager.state();
    if (state !== 'PoweredOn') {
      const message = 'Please enable Bluetooth to scan for devices.';
      Alert.alert('Bluetooth Required', message);
      onError?.(message);
      return;
    }

    onScanStart();
    const discoveredDeviceIds = new Set<string>();
    
    manager.startDeviceScan(null, null, (error, device) => {
      if (error) {
        console.warn('Bluetooth scan error:', error);
        onScanStop();
        onError?.(error.message);
        return;
      }
      
      if (device && !discoveredDeviceIds.has(device.id)) {
        discoveredDeviceIds.add(device.id);
        
        const bluetoothDevice: BluetoothDevice = {
          id: device.id,
          name: device.name,
          rssi: device.rssi || BLUETOOTH.DEFAULT_RSSI,
          bookmarked: false,
        };
        
        onDeviceDiscovered(bluetoothDevice);
      }
    });
    
    // Auto-stop scanning after configured duration
    this.scanTimeout = setTimeout(() => {
      this.stopScan(onScanStop);
    }, BLUETOOTH.SCAN_DURATION);
  };

  public stopScan = (onScanStop?: () => void): void => {
    if (this.bleManager) {
      this.bleManager.stopDeviceScan();
    }
    
    if (this.scanTimeout) {
      clearTimeout(this.scanTimeout);
      this.scanTimeout = null;
    }
    
    onScanStop?.();
  };

  public cleanup = (): void => {
    this.stopScan();
    if (this.bleManager) {
      this.bleManager.destroy();
      this.bleManager = null;
    }
  };
}

// Export singleton instance
export const bluetoothService = new BluetoothService();
export default bluetoothService;
