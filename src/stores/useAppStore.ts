import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BluetoothDevice, Coordinates } from '../types';
import { STORAGE_KEYS } from '../constants';
import { OpenTripMapPlace } from '../api';

interface AppState {
  // Places state
  places: OpenTripMapPlace[];
  bookmarkedPlaces: OpenTripMapPlace[];
  searchQuery: string;
  loading: boolean;
  loadingMore: boolean;
  hasMore: boolean;
  currentPage: number;
  userLocation: Coordinates | null;
  locationError: string | null;
  
  // Bluetooth state
  bluetoothDevices: BluetoothDevice[];
  bookmarkedDevices: BluetoothDevice[];
  isScanning: boolean;
  
  // Places actions
  setPlaces: (places: OpenTripMapPlace[]) => void;
  appendPlaces: (places: OpenTripMapPlace[]) => void;
  togglePlaceBookmark: (placeId: string) => void;
  setSearchQuery: (query: string) => void;
  setLoading: (loading: boolean) => void;
  setLoadingMore: (loading: boolean) => void;
  setHasMore: (hasMore: boolean) => void;
  setCurrentPage: (page: number) => void;
  resetPagination: () => void;
  setUserLocation: (location: Coordinates | null) => void;
  setLocationError: (error: string | null) => void;
  
  // Bluetooth actions
  setBluetoothDevices: (devices: BluetoothDevice[]) => void;
  toggleDeviceBookmark: (deviceId: string) => void;
  setScanning: (scanning: boolean) => void;
  
  // Utility actions
  clearAllData: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      places: [],
      bookmarkedPlaces: [],
      bluetoothDevices: [],
      bookmarkedDevices: [],
      searchQuery: '',
      loading: false,
      loadingMore: false,
      hasMore: true,
      currentPage: 0,
      userLocation: null,
      locationError: null,
      isScanning: false,
      
      // Places actions
      setPlaces: (places) => {
        const { bookmarkedPlaces } = get();
        const bookmarkedIds = bookmarkedPlaces.map(p => p.xid);
        const placesWithBookmarks = places.map(place => ({
          ...place,
          bookmarked: bookmarkedIds.includes(place.xid)
        }));
        set({ places: placesWithBookmarks });
      },
      
      appendPlaces: (newPlaces) => {
        const { places, bookmarkedPlaces } = get();
        const bookmarkedIds = bookmarkedPlaces.map(p => p.xid);
        const existingIds = new Set(places.map(p => p.xid));
        
        // Filter out duplicates and add bookmark status
        const uniqueNewPlaces = newPlaces
          .filter(place => !existingIds.has(place.xid))
          .map(place => ({
            ...place,
            bookmarked: bookmarkedIds.includes(place.xid)
          }));
        
        set({ places: [...places, ...uniqueNewPlaces] });
      },
      
      togglePlaceBookmark: (placeId) => {
        const { places, bookmarkedPlaces } = get();
        const place = places.find(p => p.xid === placeId);
        if (!place) return;
        
        const isBookmarked = bookmarkedPlaces.some(p => p.xid === placeId);
        const updatedBookmarks = isBookmarked
          ? bookmarkedPlaces.filter(p => p.xid !== placeId)
          : [...bookmarkedPlaces, { ...place, bookmarked: true }];
        
        const updatedPlaces = places.map(p => 
          p.xid === placeId ? { ...p, bookmarked: !isBookmarked } : p
        );
        
        set({ 
          places: updatedPlaces,
          bookmarkedPlaces: updatedBookmarks 
        });
      },
      
      setSearchQuery: (query) => set({ searchQuery: query }),
      setLoading: (loading) => set({ loading }),
      setLoadingMore: (loadingMore) => set({ loadingMore }),
      setHasMore: (hasMore) => set({ hasMore }),
      setCurrentPage: (currentPage) => set({ currentPage }),
      resetPagination: () => set({ currentPage: 0, hasMore: true }),
      setUserLocation: (userLocation) => set({ userLocation }),
      setLocationError: (locationError) => set({ locationError }),
      
      // Bluetooth actions
      setBluetoothDevices: (devices) => {
        const { bookmarkedDevices } = get();
        const bookmarkedIds = bookmarkedDevices.map(d => d.id);
        const devicesWithBookmarks = devices.map(device => ({
          ...device,
          bookmarked: bookmarkedIds.includes(device.id)
        }));
        set({ bluetoothDevices: devicesWithBookmarks });
      },
      
      toggleDeviceBookmark: (deviceId) => {
        const { bluetoothDevices, bookmarkedDevices } = get();
        const device = bluetoothDevices.find(d => d.id === deviceId);
        if (!device) return;
        
        const isBookmarked = bookmarkedDevices.some(d => d.id === deviceId);
        const updatedBookmarks = isBookmarked
          ? bookmarkedDevices.filter(d => d.id !== deviceId)
          : [...bookmarkedDevices, { ...device, bookmarked: true }];
        
        const updatedDevices = bluetoothDevices.map(d => 
          d.id === deviceId ? { ...d, bookmarked: !isBookmarked } : d
        );
        
        set({ 
          bluetoothDevices: updatedDevices,
          bookmarkedDevices: updatedBookmarks 
        });
      },
      
      setScanning: (scanning) => set({ isScanning: scanning }),
      
      // Utility actions
      clearAllData: () => set({
        places: [],
        bookmarkedPlaces: [],
        bluetoothDevices: [],
        bookmarkedDevices: [],
        searchQuery: '',
        loading: false,
        isScanning: false,
      }),
    }),
    {
      name: 'trip-bookmarks-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        bookmarkedPlaces: state.bookmarkedPlaces,
        bookmarkedDevices: state.bookmarkedDevices,
      }),
    }
  )
);
