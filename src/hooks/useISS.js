import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchISSPosition, fetchAstronauts, fetchLocation } from '../services/issService';
import { calculateISSSpeed } from '../utils/haversine';
import toast from 'react-hot-toast';

const POLL_INTERVAL = 15000; // 15 seconds
const MAX_PATH_POSITIONS = 15;
const MAX_SPEED_HISTORY = 30;

export function useISS() {
  const [positions, setPositions]       = useState([]);
  const [speedHistory, setSpeedHistory] = useState([]);
  const [astros, setAstros]             = useState({ number: 0, people: [], byVehicle: {} });
  const [nearestPlace, setNearestPlace] = useState('Loading...');
  const [totalTracked, setTotalTracked] = useState(0);
  const [lastUpdated, setLastUpdated]   = useState(null);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState(null);
  const [autoRefresh, setAutoRefresh]   = useState(true);

  const timerRef   = useRef(null);
  const lastPosRef = useRef(null);

  const fetchData = useCallback(async (isManual = false) => {
    try {
      if (isManual) toast.success('Refreshing ISS data...');

      // --- ISS Position ---
      const posData = await fetchISSPosition();
      const newPos = {
        latitude:  posData.latitude,
        longitude: posData.longitude,
        timestamp: posData.timestamp,
      };

      // --- Speed: use API velocity if available; otherwise Haversine ---
      let speed = null;
      if (posData.velocity != null && posData.velocity > 0) {
        speed = posData.velocity; // already km/h from wheretheiss.at
      } else if (lastPosRef.current) {
        const calc = calculateISSSpeed(lastPosRef.current, newPos);
        if (calc != null) speed = calc;
      }

      if (speed != null) {
        setSpeedHistory(prev => {
          const entry = {
            time:  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            speed: parseFloat(speed.toFixed(2)),
          };
          const next = [...prev, entry];
          return next.length > MAX_SPEED_HISTORY ? next.slice(-MAX_SPEED_HISTORY) : next;
        });
      }
      lastPosRef.current = newPos;

      // --- Positions path ---
      setPositions(prev => {
        const updated = [...prev, newPos];
        return updated.length > MAX_PATH_POSITIONS ? updated.slice(-MAX_PATH_POSITIONS) : updated;
      });

      setTotalTracked(prev => prev + 1);

      // --- Location (non-blocking) ---
      fetchLocation(newPos.latitude, newPos.longitude)
        .then(loc => setNearestPlace(loc.place || 'Unknown'))
        .catch(() => setNearestPlace('Unknown'));

      // --- Astronauts (non-blocking, only fetch once per minute) ---
      fetchAstronauts()
        .then(data => setAstros(data))
        .catch(() => {});

      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      console.error('ISS Fetch Error:', err);
      setError('Failed to fetch ISS data.');
      toast.error('ISS data unavailable.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    if (autoRefresh) {
      timerRef.current = setInterval(() => fetchData(), POLL_INTERVAL);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [fetchData, autoRefresh]);

  const toggleAutoRefresh = () => setAutoRefresh(prev => !prev);
  const manualRefresh     = () => fetchData(true);

  return {
    positions,
    currentPosition: positions[positions.length - 1] || null,
    speedHistory,
    astros,
    nearestPlace,
    totalTracked,
    lastUpdated,
    loading,
    error,
    autoRefresh,
    toggleAutoRefresh,
    manualRefresh,
  };
}
