import { SearchParams, Coordinates } from '../types';
import { openTripMapService, OpenTripMapPlace } from '../api/openTripMapApi';
import { OPENTRIPMAP_CONFIG } from '../api';

class PlacesService {

  public fetchPlaces = async (params?: SearchParams): Promise<OpenTripMapPlace[] | void> => {
    try {
      const coordinates: Coordinates = params?.coordinates || {
        latitude: 40.1792,
        longitude: 44.4991,
      };
      
      const radius = OPENTRIPMAP_CONFIG.DEFAULT_RADIUS;
      const limit = params?.limit || OPENTRIPMAP_CONFIG.DEFAULT_LIMIT;

      const apiPlaces = await openTripMapService.getNearbyPlaces({
        coordinates,
        radius,
        limit,
      });
      return [...apiPlaces];

    } catch (error) {
      console.error('Error fetching places from API:', error);
    }
  };
}

export const placesService = new PlacesService();
export default placesService;
