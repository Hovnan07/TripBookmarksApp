import { Linking, Platform } from 'react-native';
import { Coordinates } from '../types';
import { OpenTripMapPlace } from '../api';

class MapService {
  public openPlaceInMaps = async (place: OpenTripMapPlace): Promise<void> => {
    const { lat, lon } = place.point;
    const url = this.getMapUrl(lat, lon, place.name);
    
    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
      } else {
        throw new Error('Cannot open maps application');
      }
    } catch (error) {
      console.error('Failed to open maps:', error);
      throw error;
    }
  };

  public openCoordinatesInMaps = async (
    coordinates: Coordinates, 
    label?: string
  ): Promise<void> => {
    const url = this.getMapUrl(coordinates.latitude, coordinates.longitude, label);
    
    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
      } else {
        throw new Error('Cannot open maps application');
      }
    } catch (error) {
      console.error('Failed to open maps:', error);
      throw error;
    }
  };

  public getDirections = async (
    destination: OpenTripMapPlace,
    origin?: Coordinates
  ): Promise<void> => {
    const { lat, lon } = destination.point;
    
    let url: string;
    if (Platform.OS === 'ios') {
      url = origin 
        ? `maps:daddr=${lat},${lon}&saddr=${origin.latitude},${origin.longitude}`
        : `maps:daddr=${lat},${lon}`;
    } else {
      url = origin
        ? `google.navigation:q=${lat},${lon}&origin=${origin.latitude},${origin.longitude}`
        : `google.navigation:q=${lat},${lon}`;
    }

    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
      } else {
        const webUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`;
        await Linking.openURL(webUrl);
      }
    } catch (error) {
      console.error('Failed to open directions:', error);
      throw error;
    }
  };

  private getMapUrl = (lat: number, lon: number, label?: string): string => {
    if (Platform.OS === 'ios') {
      return label 
        ? `maps:0,0?q=${lat},${lon}(${encodeURIComponent(label)})`
        : `maps:0,0?q=${lat},${lon}`;
    } else {
      return label
        ? `geo:0,0?q=${lat},${lon}(${encodeURIComponent(label)})`
        : `geo:0,0?q=${lat},${lon}`;
    }
  };
}

export const mapService = new MapService();
export default mapService;
