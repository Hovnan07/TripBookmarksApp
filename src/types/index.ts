import { OpenTripMapPlace } from "../api";

export interface BluetoothDevice {
  id: string;
  name: string | null;
  rssi: number;
  bookmarked: boolean;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PlacesResponse {
  dist: number;
  kinds: string;
  name: string;
  point: {
    lat: number;
    lon: number;
  };
  rate: number;
  wikidata: string;
  xid: string;
}


export interface SearchParams {
  query?: string;
  category?: string;
  radius?: number;
  coordinates?: Coordinates;
  limit?: number;
  offset?: number;
}

export type RootStackParamList = {
  PlacesList: undefined;
  PlaceDetails: { place: OpenTripMapPlace };
};

export type TabParamList = {
  Places: undefined;
  Bookmarks: undefined;
  Bluetooth: undefined;
};
