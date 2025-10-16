import Geolocation from '@react-native-community/geolocation';
import { PermissionsAndroid, Platform } from 'react-native';
import { Coordinates } from '../types';

export interface LocationOptions {
  timeout?: number;
  maximumAge?: number;
  enableHighAccuracy?: boolean;
}

class LocationService {
  private defaultOptions: LocationOptions = {
    timeout: 15000,
    maximumAge: 10000,
    enableHighAccuracy: true,
  };

  private async requestLocationPermission(): Promise<boolean> {
    if (Platform.OS !== 'android') {
      return true;
    }

    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'TripBookmarks needs access to your location to find nearby places.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );

      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (error) {
      console.error('Error requesting location permission:', error);
      return false;
    }
  }

  public async getCurrentPosition(options?: LocationOptions): Promise<Coordinates> {
    const hasPermission = await this.requestLocationPermission();
    if (!hasPermission) {
      throw new Error('Location permission denied');
    }

    const config = { ...this.defaultOptions, ...options };

    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        (position) => {
          const coordinates: Coordinates = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          };
          resolve(coordinates);
        },
        (error) => {
          console.error('Location error:', error);
          reject(new Error(`Location error: ${error.message}`));
        },
        config
      );
    });
  }


  public getDefaultCoordinates(): Coordinates {
    return {
      latitude: 40.1792,
      longitude: 44.4991,
    };
  }
}

export const locationService = new LocationService();
export default locationService;
