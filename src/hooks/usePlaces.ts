import { useCallback, useMemo } from 'react';
import { useAppStore } from '../stores/useAppStore';
import { placesService } from '../services/PlacesService';
import { locationService } from '../services/LocationService';
import { SearchParams, Coordinates } from '../types';
import { OPENTRIPMAP_CONFIG } from '../api';

export const usePlaces = () => {
  const {
    places,
    bookmarkedPlaces,
    searchQuery,
    loading,
    loadingMore,
    currentPage,
    userLocation,
    locationError,
    setPlaces,
    appendPlaces,
    togglePlaceBookmark,
    setSearchQuery,
    setLoading,
    setLoadingMore,
    setCurrentPage,
    resetPagination,
    setUserLocation,
    setLocationError,
  } = useAppStore();

  const getUserLocation = useCallback(async (): Promise<Coordinates> => {
    try {
      // Try to get current location
      const location = await locationService.getCurrentPosition();
      setUserLocation(location);
      setLocationError(null);
      return location;
    } catch (error) {
      console.warn('Failed to get user location:', error);
      setLocationError(error instanceof Error ? error.message : 'Location unavailable');

      // Fall back to cached location or default
      if (userLocation) {
        return userLocation;
      }

      const defaultLocation = locationService.getDefaultCoordinates();
      setUserLocation(defaultLocation);
      return defaultLocation;
    }
  }, [userLocation, setUserLocation, setLocationError]);

  const loadPlaces = useCallback(async (params?: SearchParams) => {
    try {
      setLoading(true);
      resetPagination();

      const coordinates = await getUserLocation();

      const response = await placesService.fetchPlaces({
        ...params,
        coordinates,
        offset: 0,
        limit: OPENTRIPMAP_CONFIG.DEFAULT_LIMIT,
      });
      if (response) {
        setPlaces(response);
      }
      setCurrentPage(1);

    } catch (error) {
      console.error('Failed to load places:', error);
    } finally {
      setLoading(false);
    }
  }, [
    setPlaces,
    setLoading,
    setCurrentPage,
    resetPagination,
    getUserLocation
  ]);

  const loadMorePlaces = useCallback(async (params?: SearchParams) => {
    try {
      setLoadingMore(true);

      const coordinates = await getUserLocation();
      
      const response = await placesService.fetchPlaces({
        ...params,
        coordinates,
        limit: OPENTRIPMAP_CONFIG.DEFAULT_LIMIT * currentPage,
      });
      
      if (response) {
        appendPlaces(response);
        setCurrentPage(currentPage + 1);
      }

    } catch (error) {
      console.error('Failed to load more places:', error);
    } finally {
      setLoadingMore(false);
    }
  }, [
    currentPage,
    setLoadingMore,
    setCurrentPage,
    getUserLocation,
  ]);

  const refreshPlaces = useCallback(() => {
    loadPlaces();
  }, [loadPlaces]);

  const filteredPlaces = useMemo(() => {
    if (!searchQuery) return places;
    const query = searchQuery.toLowerCase();
    return places.filter(place =>
      place.name.toLowerCase().includes(query));
  }, [places, searchQuery]);

  return {
    places: filteredPlaces,
    bookmarkedPlaces,
    searchQuery,
    loading,
    loadingMore,
    currentPage,
    userLocation,
    locationError,
    loadPlaces,
    loadMorePlaces,
    refreshPlaces,
    toggleBookmark: togglePlaceBookmark,
    setSearchQuery,
    getUserLocation,
    hasPlaces: filteredPlaces.length > 0,
    hasBookmarks: bookmarkedPlaces.length > 0,
  };
};
