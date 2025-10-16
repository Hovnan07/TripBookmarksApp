import { openTripMapApi, OPENTRIPMAP_CONFIG } from './config';
import { Coordinates } from '../types';

export interface OpenTripMapPlace {
  xid: string;
  name: string;
  dist: number;
  rate: number;
  osm: string;
  wikidata: string;
  kinds: string;
  point: {
    lon: number;
    lat: number;
  };
  bookmarked?: boolean;
}

export interface OpenTripMapDetails {
  xid: string;
  name: string;
  address?: {
    city?: string;
    road?: string;
    house_number?: string;
    country?: string;
    neighbourhood?: string;
    postcode?: string;
    country_code?: string;
  };
  rate: number;
  kinds: string;
  sources?: {
    geometry: string;
    attributes: string[];
  };
  otm?: string;
  wikipedia?: string;
  image?: string;
  preview?: {
    source: string;
    height: number;
    width: number;
  };
  wikipedia_extracts?: {
    title: string;
    text: string;
    html: string;
  };
  point: {
    lon: number;
    lat: number;
  };
}

export interface GetNearbyPlacesParams {
  coordinates: Coordinates;
  radius?: number;
  limit?: number;
  kinds?: string;
}

class OpenTripMapService {
  public async getNearbyPlaces(params: GetNearbyPlacesParams): Promise<OpenTripMapPlace[]> {
    try {
      const response = await openTripMapApi.get('/radius', {
        params: {
          lat: params.coordinates.latitude,
          lon: params.coordinates.longitude,
          radius: params.radius || OPENTRIPMAP_CONFIG.DEFAULT_RADIUS,
          limit: params.limit || OPENTRIPMAP_CONFIG.DEFAULT_LIMIT,
          kinds: params.kinds,
          format: 'json',
        },
      });

      return response.data || [];
    } catch (error) {
      console.error('Error fetching nearby places:', error);
      throw error;
    }
  }

  public async getPlaceDetails(xid: string): Promise<OpenTripMapDetails | null> {
    try {
      const response = await openTripMapApi.get(`/xid/${xid}`);
      return response.data || null;
    } catch (error) {
      console.error('Error fetching place details:', error);
      throw error;
    }
  }
}

export const openTripMapService = new OpenTripMapService();
export default openTripMapService;
