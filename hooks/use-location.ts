"use client"

import { useState, useEffect } from "react"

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

  // Check if location is already available
  useEffect(() => {
    // If we already have location data, don't request again
    if (location.latitude && location.longitude && location.hasPermission) {
      return
    }

    // Check if geolocation is supported
    if (!navigator.geolocation) {
      setLocation((prev) => ({
        ...prev,
        error: "Geolocation is not supported by this browser",
        hasPermission: false,
      }))
      return
    }

    // Check if location permission is already granted
    if ('permissions' in navigator) {
      navigator.permissions.query({ name: 'geolocation' as PermissionName }).then((permissionStatus) => {
        if (permissionStatus.state === 'granted') {
          // Permission already granted, get location immediately
          navigator.geolocation.getCurrentPosition(
            (position) => {
              setLocation({
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                error: null,
                loading: false,
                hasPermission: true,
              })
            },
            (error) => {
              // Even with permission, getting location can fail
              handleLocationError(error)
            },
            {
              enableHighAccuracy: true,
              timeout: 10000,
              maximumAge: 60000,
            }
          )
        } else if (permissionStatus.state === 'denied') {
          // Permission denied
          setLocation((prev) => ({
            ...prev,
            error: "Location access has been denied. Please enable location permissions in your browser settings.",
            hasPermission: false,
          }))
        }
        // If permission is 'prompt', we'll ask when requestLocation is called
      }).catch(() => {
        // permissions API not available, continue with normal flow
      })
    }
  }, [])

  const handleLocationError = (error: GeolocationPositionError) => {
    let errorMessage = "Unable to retrieve your location"

    switch (error.code) {
      case error.PERMISSION_DENIED:
        errorMessage = "Location access denied by user"
        break
      case error.POSITION_UNAVAILABLE:
        errorMessage = "Location information is unavailable"
        break
      case error.TIMEOUT:
        errorMessage = "Location request timed out"
        break
    }

    setLocation((prev) => ({
      ...prev,
      error: errorMessage,
      loading: false,
      hasPermission: false,
    }))
  }

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setLocation((prev) => ({
        ...prev,
        error: "Geolocation is not supported by this browser",
        hasPermission: false,
      }))
      return
    }

    setLocation((prev) => ({ ...prev, loading: true, error: null }))

    navigator.geolocation.getCurrentPosition(
      (position) => {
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
        timeout: 10000,
        maximumAge: 60000,
      },
    )
  }

  return {
    ...location,
    requestLocation,
  }
}
