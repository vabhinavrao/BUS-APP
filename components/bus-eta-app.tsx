"use client"

import { useState, useEffect } from "react"
import { MapView } from "@/components/map-view"
import { SearchBar } from "@/components/search-bar"
import { BusListView } from "@/components/bus-list-view"
import { BestBusCard } from "@/components/best-bus-card"
import { BottomNavigation } from "@/components/bottom-navigation"
import { findClosestBusStop, searchDestinations, getLiveRoutesForDestination, calculateWalkingRoute, type BusStop, type LiveBus, type WalkingRoute, type BusRoute } from "@/lib/mock-data"
import { findBestRouteWithWalking, shouldWalkDirectly, findRoutesToDestination, findBestBusStopsForDestination, type RouteOption } from "@/lib/route-calculator"

interface BusEtaAppProps {
  userLatitude: number
  userLongitude: number
}

export function BusEtaApp({ userLatitude, userLongitude }: BusEtaAppProps) {
  const [destination, setDestination] = useState<BusStop | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<BusStop[]>([])
  const [closestStop, setClosestStop] = useState<BusStop | null>(null)
  const [activeView, setActiveView] = useState<"home" | "location">("home")
  const [selectedBus, setSelectedBus] = useState<LiveBus | null>(null)
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null)
  const [walkingRoute, setWalkingRoute] = useState<WalkingRoute | null>(null)
  const [bestRoute, setBestRoute] = useState<RouteOption | null>(null)
  const [liveRoutes, setLiveRoutes] = useState<{ route: BusRoute; status: { isActive: boolean; nextBusEta?: number; reason?: string } }[]>([])
  const [routesToDestination, setRoutesToDestination] = useState<{ route: BusRoute; stops: BusStop[] }[]>([])
  const [bestBusStops, setBestBusStops] = useState<{ stop: BusStop; distance: number; routes: BusRoute[] }[]>([])
  const [selectedWalkingStop, setSelectedWalkingStop] = useState<BusStop | null>(null)
  

  useEffect(() => {
    // Find closest bus stop to user
    const closest = findClosestBusStop(userLatitude, userLongitude)
    setClosestStop(closest)
    console.log("[v0] Closest stop found:", closest)
  }, [userLatitude, userLongitude])

  useEffect(() => {
    console.log("[v0] Search query changed:", searchQuery, "Length:", searchQuery.trim().length)
    if (searchQuery.trim().length >= 1) {
      const results = searchDestinations(searchQuery, userLatitude, userLongitude)
      setSearchResults(results)
      console.log(
        "[v0] Search query:",
        searchQuery,
        "Results:",
        results.length,
        results.map((r) => r.name),
      )
    } else {
      setSearchResults([])
      console.log("[v0] Search query too short or empty:", searchQuery)
    }
  }, [searchQuery, userLatitude, userLongitude])

  useEffect(() => {
    const calculateRouteOptions = async () => {
      if (!destination || !closestStop) {
        setWalkingRoute(null)
        setBestRoute(null)
        return
      }

      try {
        // Check if user should walk directly
        const walkDirectly = await shouldWalkDirectly(userLatitude, userLongitude, destination)

        if (walkDirectly.shouldWalk && walkDirectly.walkingRoute) {
          setWalkingRoute(walkDirectly.walkingRoute)
          setBestRoute(null)
          console.log("[v0] Suggesting direct walk:", walkDirectly.reason)
        } else {
          // Calculate best route with walking to bus stop
          const route = await findBestRouteWithWalking(userLatitude, userLongitude, destination, closestStop)
          setBestRoute(route)
          setWalkingRoute(route?.walkingRoute || null)
          console.log("[v0] Best route calculated:", route)
        }
      } catch (error) {
        console.error("[v0] Error calculating route:", error)
      }
    }

    calculateRouteOptions()
  }, [destination, closestStop, userLatitude, userLongitude])

  const handleDestinationSelect = (stop: BusStop) => {
    console.log("[v0] Destination selected:", stop.name, stop)
    setDestination(stop)
    setSearchQuery(stop.name) // Set search query to selected destination name
    setSearchResults([])
    setActiveView("home")
    
    // Get live routes for the selected destination
    const routes = getLiveRoutesForDestination(stop.id)
    setLiveRoutes(routes)
    console.log("[v0] Live routes for destination:", routes)
    
    // Get all routes that go to this destination
    const routesToDest = findRoutesToDestination(stop)
    setRoutesToDestination(routesToDest)
    console.log("[v0] Routes to destination:", routesToDest)
    
    // Find best bus stops for this destination
    const bestStops = findBestBusStopsForDestination(userLatitude, userLongitude, stop)
    setBestBusStops(bestStops)
    console.log("[v0] Best bus stops for destination:", bestStops)
  }

  const handleBusSelect = (bus: LiveBus) => {
    console.log("[v0] Bus selected:", bus)
    setSelectedBus(bus)
    setSelectedRoute(bus.routeId)
  }

  const handleRouteSelect = (routeId: string) => {
    console.log("[v0] Route selected:", routeId)
    setSelectedRoute(routeId)
    setSelectedBus(null)
  }

  const handleSearchClear = () => {
    setSearchQuery("")
    setDestination(null)
    setSearchResults([])
    setBestRoute(null)
    setWalkingRoute(null)
    setSelectedBus(null)
    setSelectedRoute(null)
    setLiveRoutes([])
    setRoutesToDestination([])
    setBestBusStops([])
    setSelectedWalkingStop(null)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header with Search */}
      <div className="sticky top-0 z-[1000] bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="p-4">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onDestinationSelect={handleDestinationSelect}
            searchResults={searchResults}
            placeholder="Where do you want to go?"
          />
          {destination && (
            <div className="mt-2 flex items-center justify-between bg-muted/50 rounded-lg p-2">
              <span className="text-sm text-muted-foreground">
                Going to: <span className="font-medium text-foreground">{destination.name}</span>
              </span>
              <button onClick={handleSearchClear} className="text-xs text-muted-foreground hover:text-foreground">
                Clear
              </button>
            </div>
          )}
          
          {/* Live routes display */}
          {liveRoutes.length > 0 && (
            <div className="mt-2 bg-muted/50 rounded-lg p-2">
              <h3 className="text-sm font-medium text-foreground mb-1">Live Routes:</h3>
              <div className="flex flex-wrap gap-1">
                {liveRoutes.map(({ route, status }) => (
                  <div 
                    key={route.id} 
                    className="flex items-center px-2 py-1 rounded-full text-xs"
                    style={{ backgroundColor: `${route.color}20`, color: route.color }}
                  >
                    <span className="font-medium">{route.name}</span>
                    {status.isActive && status.nextBusEta !== undefined && (
                      <span className="ml-1">({status.nextBusEta} min)</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Routes to destination display */}
          {routesToDestination.length > 0 && (
            <div className="mt-2 bg-muted/50 rounded-lg p-2">
              <h3 className="text-sm font-medium text-foreground mb-1">Routes to {destination?.name}:</h3>
              <div className="space-y-1">
                {routesToDestination.map(({ route, stops }) => {
                  // Find the destination stop in this route
                  const destinationIndex = stops.findIndex(stop => stop.id === destination?.id)
                  // Get stops before the destination
                  const stopsBeforeDestination = stops.slice(0, destinationIndex)
                  
                  return (
                    <div 
                      key={route.id} 
                      className="flex items-center p-2 rounded text-sm hover:bg-muted cursor-pointer"
                      style={{ borderLeft: `4px solid ${route.color}` }}
                      onClick={() => {
                        // For now, just log the route selection
                        console.log("Route selected:", route.name)
                      }}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-foreground">{route.name}</div>
                        <div className="text-xs text-muted-foreground truncate">
                          {stopsBeforeDestination.length > 0 ? (
                            <>
                              From: {stopsBeforeDestination[0].name}
                              {stopsBeforeDestination.length > 1 && ` and ${stopsBeforeDestination.length - 1} more stops`}
                            </>
                          ) : (
                            "Direct route"
                          )}
                        </div>
                      </div>
                      <div className="text-xs bg-muted px-2 py-1 rounded">
                        {stopsBeforeDestination.length} stops before
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
          
          {/* Best bus stops display */}
          {bestBusStops.length > 0 && (
            <div className="mt-2 bg-muted/50 rounded-lg p-2">
              <h3 className="text-sm font-medium text-foreground mb-1">Best Bus Stops to Get to {destination?.name}:</h3>
              <div className="space-y-1">
                {bestBusStops.map(({ stop, distance, routes }) => (
                  <div 
                    key={stop.id} 
                    className="flex items-center p-2 rounded text-sm hover:bg-muted cursor-pointer"
                    onClick={async () => {
                      // Set the selected walking stop
                      setSelectedWalkingStop(stop);
                      
                      // Calculate walking route from user location to this stop
                      const walkingRoute = await calculateWalkingRoute(
                        userLatitude, 
                        userLongitude, 
                        stop.latitude, 
                        stop.longitude
                      );
                      setWalkingRoute(walkingRoute);
                      
                      console.log("Bus stop selected:", stop.name);
                    }}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-foreground">{stop.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {distance.toFixed(2)} km away
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {routes.slice(0, 2).map(route => (
                        <span 
                          key={route.id} 
                          className="inline-flex items-center px-1.5 py-0.5 rounded-full text-xs"
                          style={{ backgroundColor: `${route.color}20`, color: route.color }}
                        >
                          {route.name.split(' ')[0]}
                        </span>
                      ))}
                      {routes.length > 2 && (
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-xs bg-muted text-muted-foreground">
                          +{routes.length - 2}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 relative">
        {activeView === "location" ? (
          /* Location View - Full screen map with just user location and nearest bus stop */
          <>
            <div className="h-full relative">
              <MapView
                userLatitude={userLatitude}
                userLongitude={userLongitude}
                destination={null}
                closestStop={closestStop}
                selectedBus={null}
                selectedRoute={null}
                walkingRoute={null}
              />
            </div>
            
            {/* Nearest Bus Stop Card - Floating at bottom */}
            {closestStop && (
              <div className="absolute bottom-4 left-4 right-4 z-10">
                <div className="bg-card/95 backdrop-blur border border-border rounded-lg shadow-lg p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-cyan-500 rounded-full"></div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">Nearest Bus Stop</h3>
                      <p className="text-sm text-muted-foreground">{closestStop.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {((Math.sqrt(
                          Math.pow(closestStop.latitude - userLatitude, 2) + 
                          Math.pow(closestStop.longitude - userLongitude, 2)
                        ) * 111000)).toFixed(0)}m walk
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">{closestStop.routes.length} routes</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          /* Home View - Split view with map and bus list */
          <>
            {/* Map View */}
            <div className="h-[50vh] relative">
              <MapView
                userLatitude={userLatitude}
                userLongitude={userLongitude}
                destination={destination}
                closestStop={closestStop}
                selectedBus={selectedBus}
                selectedRoute={selectedRoute}
                walkingRoute={walkingRoute}
              />
            </div>

            {/* Best Bus Card - Floating over map */}
            {destination && closestStop && (
              <div className="absolute top-4 left-4 right-4 z-10">
                <BestBusCard
                  from={closestStop}
                  to={destination}
                  userLatitude={userLatitude}
                  userLongitude={userLongitude}
                  bestRoute={bestRoute}
                  walkingRoute={walkingRoute}
                />
              </div>
            )}

            {/* Bus List View */}
            <div className="h-[50vh] overflow-y-auto bg-card">
              <BusListView
                closestStop={closestStop}
                destination={destination}
                userLatitude={userLatitude}
                userLongitude={userLongitude}
                onBusSelect={handleBusSelect}
                onRouteSelect={handleRouteSelect}
                selectedBus={selectedBus}
                selectedRoute={selectedRoute}
              />
            </div>
          </>
        )}
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation
        activeView={activeView}
        onViewChange={setActiveView}
        onLocationRefresh={() => {
          // Refresh location logic would go here
          console.log("[v0] Refreshing location...")
          window.location.reload()
        }}
      />
    </div>
  )
}
