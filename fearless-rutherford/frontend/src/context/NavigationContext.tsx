import React, { createContext, useContext, useState, useEffect } from 'react';
import { Location, RouteResult, TravelMode } from '../types/navigation';
import { fetchLocations, calculateRoute } from '../services/api';
import { SpeechService } from '../services/speechService';

interface NavigationContextType {
  locations: Location[];
  selectedLocation: Location | null;
  setSelectedLocation: (loc: Location | null) => void;
  startLocation: Location | null;
  setStartLocation: (loc: Location | null) => void;
  destinationLocation: Location | null;
  setDestinationLocation: (loc: Location | null) => void;
  travelMode: TravelMode;
  setTravelMode: (mode: TravelMode) => void;
  routeResult: RouteResult | null;
  isLoadingRoute: boolean;
  routeError: string | null;
  algorithm: 'A*' | 'Dijkstra';
  setAlgorithm: (alg: 'A*' | 'Dijkstra') => void;
  isLiveNavigating: boolean;
  currentStepIndex: number;
  startLiveNavigation: () => void;
  stopLiveNavigation: () => void;
  nextNavigationStep: () => void;
  prevNavigationStep: () => void;
  userPosition: { x: number; y: number };
  computeRoute: (startId?: string, endId?: string, mode?: TravelMode) => Promise<void>;
  clearRoute: () => void;
}

const NavigationContext = createContext<NavigationContextType>({} as any);

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [startLocation, setStartLocation] = useState<Location | null>(null);
  const [destinationLocation, setDestinationLocation] = useState<Location | null>(null);
  const [travelMode, setTravelMode] = useState<TravelMode>('walking');
  const [algorithm, setAlgorithm] = useState<'A*' | 'Dijkstra'>('A*');

  const [routeResult, setRouteResult] = useState<RouteResult | null>(null);
  const [isLoadingRoute, setIsLoadingRoute] = useState<boolean>(false);
  const [routeError, setRouteError] = useState<string | null>(null);

  const [isLiveNavigating, setIsLiveNavigating] = useState<boolean>(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [userPosition, setUserPosition] = useState<{ x: number; y: number }>({ x: 380, y: 440 });

  useEffect(() => {
    fetchLocations().then((data) => {
      setLocations(data);
      if (data.length > 0) {
        const defaultStart = data.find((l) => l.shortCode === 'CAF') || data[0];
        const defaultDest = data.find((l) => l.shortCode === 'CS') || data[1];
        setStartLocation(defaultStart);
        setDestinationLocation(defaultDest);
        setUserPosition({ x: defaultStart.x, y: defaultStart.y });
      }
    });
  }, []);

  // Update userPosition whenever startLocation changes
  useEffect(() => {
    if (startLocation) {
      setUserPosition({ x: startLocation.x, y: startLocation.y });
    }
  }, [startLocation]);

  const computeRoute = async (overrideStartId?: string, overrideEndId?: string, overrideMode?: TravelMode) => {
    const sLoc = overrideStartId ? locations.find((l) => l.id === overrideStartId) || startLocation : startLocation;
    const dLoc = overrideEndId ? locations.find((l) => l.id === overrideEndId) || destinationLocation : destinationLocation;
    const mode = overrideMode || travelMode;

    if (!sLoc || !dLoc) {
      setRouteError('Please select both a starting location and a destination.');
      return;
    }

    if (sLoc.id === dLoc.id) {
      setRouteError('Start and destination locations are identical.');
      return;
    }

    setIsLoadingRoute(true);
    setRouteError(null);

    try {
      const data = await calculateRoute(sLoc.id, dLoc.id, mode, mode === 'wheelchair', algorithm);
      setRouteResult(data.route);
      setStartLocation(data.startLocation || sLoc);
      setDestinationLocation(data.destinationLocation || dLoc);
      setUserPosition({ x: sLoc.x, y: sLoc.y });
      setCurrentStepIndex(0);

      SpeechService.speak(`Route calculated to ${dLoc.name}. Total distance ${data.route.totalDistanceMeters} meters.`);
    } catch (err: any) {
      setRouteError(err.message || 'Could not find a valid route between locations');
      setRouteResult(null);
    } finally {
      setIsLoadingRoute(false);
    }
  };

  const clearRoute = () => {
    setRouteResult(null);
    setDestinationLocation(null);
    setIsLiveNavigating(false);
    setCurrentStepIndex(0);
    SpeechService.stopSpeaking();
  };

  const startLiveNavigation = () => {
    if (!routeResult || routeResult.steps.length === 0) return;
    setIsLiveNavigating(true);
    setCurrentStepIndex(0);
    const firstStep = routeResult.steps[0];
    setUserPosition({ x: firstStep.x, y: firstStep.y });
    SpeechService.speak(`Starting navigation to ${destinationLocation?.name}. ${firstStep.instruction}`);
  };

  const stopLiveNavigation = () => {
    setIsLiveNavigating(false);
    SpeechService.stopSpeaking();
  };

  const nextNavigationStep = () => {
    if (!routeResult) return;
    if (currentStepIndex < routeResult.steps.length - 1) {
      const nextIdx = currentStepIndex + 1;
      setCurrentStepIndex(nextIdx);
      const step = routeResult.steps[nextIdx];
      setUserPosition({ x: step.x, y: step.y });
      SpeechService.speak(step.instruction);
    } else {
      SpeechService.speak(`You have arrived at ${destinationLocation?.name}`);
      setIsLiveNavigating(false);
    }
  };

  const prevNavigationStep = () => {
    if (!routeResult) return;
    if (currentStepIndex > 0) {
      const prevIdx = currentStepIndex - 1;
      setCurrentStepIndex(prevIdx);
      const step = routeResult.steps[prevIdx];
      setUserPosition({ x: step.x, y: step.y });
      SpeechService.speak(step.instruction);
    }
  };

  return (
    <NavigationContext.Provider
      value={{
        locations,
        selectedLocation,
        setSelectedLocation,
        startLocation,
        setStartLocation,
        destinationLocation,
        setDestinationLocation,
        travelMode,
        setTravelMode,
        routeResult,
        isLoadingRoute,
        routeError,
        algorithm,
        setAlgorithm,
        isLiveNavigating,
        currentStepIndex,
        startLiveNavigation,
        stopLiveNavigation,
        nextNavigationStep,
        prevNavigationStep,
        userPosition,
        computeRoute,
        clearRoute,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => useContext(NavigationContext);
