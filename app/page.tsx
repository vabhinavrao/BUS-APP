"use client"

import { BusEtaApp } from "@/components/bus-eta-app"
import { Button } from "@/components/ui/button"
import { useLocation } from "@/hooks/use-location"
import { Loader, AlertTriangle, MapPin } from "lucide-react"
import { useEffect } from "react"

export default function HomePage() {
  const { latitude, longitude, error, loading, requestLocation } = useLocation()

  // Auto-request location on component mount for better UX
  useEffect(() => {
    // Only auto-request if we don't have location data yet
    if (!latitude && !longitude && !loading && !error) {
      console.log("Auto-requesting location...")
      // Immediate request for better UX
      requestLocation()
    }
  }, [latitude, longitude, loading, error, requestLocation])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader className="mx-auto h-12 w-12 animate-spin text-primary" />
          <p className="mt-4 text-lg font-semibold">Getting your location...</p>
          <p className="text-muted-foreground">Please wait a moment.</p>
          <p className="text-sm text-muted-foreground mt-2">
            If prompted, please allow location access in your browser
          </p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md p-4">
          <AlertTriangle className="mx-auto h-12 w-12 text-destructive" />
          <h2 className="mt-4 text-2xl font-bold">Location Error</h2>
          <p className="mt-2 text-muted-foreground">{error}</p>
          <Button onClick={requestLocation} className="mt-6">
            Try Again
          </Button>
          <div className="mt-4 text-left bg-muted/50 p-3 rounded-lg">
            <h3 className="font-medium text-sm mb-1">Troubleshooting:</h3>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Check that location services are enabled on your device</li>
              <li>• Ensure your browser has permission to access location</li>
              <li>• Refresh the page and try again</li>
            </ul>
          </div>
        </div>
      </div>
    )
  }

  if (latitude && longitude) {
    return <BusEtaApp userLatitude={latitude} userLongitude={longitude} />
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center max-w-md p-4">
        <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
          <MapPin className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight">Welcome to Bus ETA</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          To get started, please allow location access to find nearby bus stops.
        </p>
        <Button onClick={requestLocation} className="mt-8">
          Enable Location
        </Button>
        <p className="text-xs text-muted-foreground mt-4">
          We only use your location to show nearby bus stops and accurate arrival times.
          Your location is never stored or shared.
        </p>
      </div>
    </div>
  )
}
