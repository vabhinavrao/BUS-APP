"use client"

import { BusEtaApp } from "@/components/bus-eta-app"
import { Button } from "@/components/ui/button"
import { useLocation } from "@/hooks/use-location"
import { Loader, AlertTriangle } from "lucide-react"

export default function HomePage() {
  const { latitude, longitude, error, loading, requestLocation } = useLocation()

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader className="mx-auto h-12 w-12 animate-spin text-primary" />
          <p className="mt-4 text-lg font-semibold">Getting your location...</p>
          <p className="text-muted-foreground">Please wait a moment.</p>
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
        <h1 className="text-4xl font-bold tracking-tight">Welcome to Bus ETA</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          To get started, please allow location access.
        </p>
        <Button onClick={requestLocation} className="mt-8">
          Enable Location
        </Button>
      </div>
    </div>
  )
}
