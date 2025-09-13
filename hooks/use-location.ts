"use client"

import { useState, useCallback } from "react"

interface LocationState {
  latitude: number | null
  longitude: number | null
  error: string | null
  loading: boolean
  hasPermission: boolean | null
}

export function useLocation() {
  const [location, setLocation] = useState<LocationState>({
    latitude: null,
    longitude: null,
    error: null,
    loading: false,
    hasPermission: null,
  })

  const handleLocationError = useCallback((error: GeolocationPositionError) => {
    let errorMessage = "Unable to retrieve your location"

    switch (error.code) {
      case error.PERMISSION_DENIED:
        errorMessage = "Location access denied by user. Please enable location permissions in your browser settings."
        break
      case error.POSITION_UNAVAILABLE:
        errorMessage = "Location information is unavailable. Please ensure location services are enabled on your device."
        break
      case error.TIMEOUT:
        errorMessage = "Location request timed out. Please try again."
        break
    }

    setLocation((prev) => ({
      ...prev,
      error: errorMessage,
      loading: false,
      hasPermission: false,
    }))
  }, [])

  const requestLocation = useCallback(() => {
    // Check if geolocation is supported
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocation((prev) => ({
        ...prev,
        error: "Geolocation is not supported by this browser",
        hasPermission: false,
      }))
      return
    }

    // Check if we're on HTTPS or localhost
    const isSecureContext = window.location.protocol === 'https:' || 
                           window.location.hostname === 'localhost' || 
                           window.location.hostname === '127.0.0.1'
    
    if (!isSecureContext) {
      setLocation((prev) => ({
        ...prev,
        error: "Location access requires HTTPS. Please use HTTPS or localhost.",
        hasPermission: false,
      }))
      return
    }

    console.log("Requesting location permission...")
    setLocation((prev) => ({ ...prev, loading: true, error: null }))

    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log("Location obtained:", position.coords)
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          error: null,
          loading: false,
          hasPermission: true,
        })
      },
      handleLocationError,
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 300000, // 5 minutes
      },
    )
  }, [handleLocationError])

  return {
    ...location,
    requestLocation,
  }
}
