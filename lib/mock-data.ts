// Mock data for bus routes, stops, and real-time locations

export interface BusStop {
  id: string
  name: string
  latitude: number
  longitude: number
  routes: string[]
  keywords?: string[]
}

export interface BusRoute {
  id: string
  name: string
  color: string
  stops: string[]
  isActive: boolean // Whether buses are currently running on this route
}

export interface LiveBus {
  id: string
  routeId: string
  latitude: number
  longitude: number
  heading: number
  speed: number
  nextStopId: string
  eta: number // minutes to next stop
}

// Mock bus stops in a city (using coordinates around a central point)
export const mockBusStops: BusStop[] = [
  {
    id: "stop1",
    name: "Secunderabad Railway Station",
    latitude: 17.4399,
    longitude: 78.5017,
    routes: ["Route1", "Route2", "Route3", "Route7"],
    keywords: ["secu", "secunderabad", "railway", "station", "main", "junction"],
  },
  {
    id: "stop2",
    name: "Koti Bus Terminal",
    latitude: 17.38564,
    longitude: 78.48371,
    routes: ["Route1", "Route4", "Route8"],
    keywords: ["koti", "bus", "terminal"],
  },
  {
    id: "stop3",
    name: "Jeedimetla Bus Stand",
    latitude: 17.5081,
    longitude: 78.4482,
    routes: ["Route2", "Route5", "Route9"],
    keywords: ["jeedimetla", "jeedi", "industrial area", "quthbullapur"],
  },
  {
    id: "stop4",
    name: "Afzalgunj Bus Station",
    latitude: 17.373031,
    longitude: 78.476601,
    routes: ["Route3", "Route6", "Route10"],
    keywords: ["afzalgunj", "bus", "station"],
  },
  {
    id: "stop5",
    name: "Dilsukhnagar Bus Station",
    latitude: 17.368965,
    longitude: 78.525196,
    routes: ["Route4", "Route7", "Route1", "Route13"],
    keywords: ["dilsukhnagar", "bus", "station"],
  },
  {
    id: "stop6",
    name: "Kukatpally",
    latitude: 17.491659,
    longitude: 78.391983,
    routes: ["Route5", "Route8", "Route2", "Route14"],
    keywords: ["kukatpally", "kphb"],
  },
  {
    id: "stop7",
    name: "Hitech City",
    latitude: 17.4435,
    longitude: 78.3772,
    routes: ["Route6", "Route9", "Route3", "Route15"],
    keywords: ["hitech", "hitec", "cyberabad", "gachibowli", "it hub"],
  },
  {
    id: "stop8",
    name: "Gachibowli",
    latitude: 17.4372,
    longitude: 78.3444,
    routes: ["Route7", "Route10", "Route4", "Route16"],
    keywords: ["gachibowli", "stadium"],
  },
  {
    id: "stop9",
    name: "Miyapur Metro Station",
    latitude: 17.4967,
    longitude: 78.3588,
    routes: ["Route8", "Route1", "Route5", "Route17"],
    keywords: ["miyapur", "metro", "terminal", "end point", "miy"],
  },
  {
    id: "stop10",
    name: "Uppal Bus Depot",
    latitude: 17.401496,
    longitude: 78.559283,
    routes: ["Route9", "Route2", "Route6", "Route18"],
    keywords: ["uppal", "depot", "bus stand", "main depot", "upp"],
  },
  {
    id: "stop11",
    name: "Mehdipatnam Bus Station",
    latitude: 17.395167,
    longitude: 78.439957,
    routes: ["Route10", "Route3", "Route7", "Route19"],
    keywords: ["mehdipatnam", "mehdi", "bus station", "junction", "meh"],
  },
  {
    id: "stop12",
    name: "Jubilee Hills Check Post",
    latitude: 17.4239,
    longitude: 78.4738,
    routes: ["Route1", "Route8", "Route9", "Route20"],
    keywords: ["jubilee hills", "check post", "banjara hills", "jub"],
  },
  {
    id: "stop13",
    name: "Paradise Circle",
    latitude: 17.4416,
    longitude: 78.4983,
    routes: ["Route11", "Route12"],
    keywords: ["paradise", "para", "circle", "food court", "restaurant"],
  },
  {
    id: "stop14",
    name: "Ameerpet Metro",
    latitude: 17.4374614,
    longitude: 78.4482878,
    routes: ["Route13", "Route14"],
    keywords: ["ameerpet", "metro"],
  },
  {
    id: "stop15",
    name: "Madhapur",
    latitude: 17.443802,
    longitude: 78.387383,
    routes: ["Route15", "Route16"],
    keywords: ["madhapur", "cyber towers"],
  },
  {
    id: "stop16",
    name: "JBS (Jubilee Bus Station)",
    latitude: 17.447932,
    longitude: 78.498153,
    routes: ["Route17", "Route18"],
    keywords: ["jbs", "jubilee", "bus", "station"],
  },
  {
    id: "stop17",
    name: "Somajiguda",
    latitude: 17.4126,
    longitude: 78.4513,
    routes: ["Route19", "Route20"],
    keywords: ["somajiguda", "soma", "raj bhavan", "government"],
  },
  {
    id: "stop18",
    name: "Dundigal Bus Stop",
    latitude: 17.4850,
    longitude: 78.4200,
    routes: ["Route21", "Route22", "Route2"],
    keywords: ["dundigal", "dundi", "outer ring road", "orr"],
  },
  {
    id: "stop19",
    name: "Gandimaisamma",
    latitude: 17.4650,
    longitude: 78.4100,
    routes: ["Route21", "Route23", "Route5"],
    keywords: ["gandimaisamma", "gandi", "maisamma", "temple"],
  },
  {
    id: "stop20",
    name: "Medchal Bus Stand",
    latitude: 17.5200,
    longitude: 78.4800,
    routes: ["Route22", "Route24", "Route25"],
    keywords: ["medchal", "medchal malkajgiri", "district headquarters"],
  },
  {
    id: "stop21",
    name: "Kistapur",
    latitude: 17.5100,
    longitude: 78.5200,
    routes: ["Route24", "Route26", "Route3"],
    keywords: ["kistapur", "kista", "industrial area"],
  },
  {
    id: "stop22",
    name: "Doolapally",
    latitude: 17.4400,
    longitude: 78.4600,
    routes: ["Route23", "Route27", "Route1"],
    keywords: ["doolapally", "doola", "pally", "residential"],
  },
  {
    id: "stop23",
    name: "Rayalapur",
    latitude: 17.4900,
    longitude: 78.4500,
    routes: ["Route25", "Route28", "Route2"],
    keywords: ["rayalapur", "rayal", "outer ring road"],
  },
  {
    id: "stop24",
    name: "Nagulur",
    latitude: 17.4700,
    longitude: 78.4000,
    routes: ["Route26", "Route29", "Route21"],
    keywords: ["nagulur", "nagul", "village"],
  },
  {
    id: "stop25",
    name: "Kompally Bus Stop",
    latitude: 17.5400,
    longitude: 78.4900,
    routes: ["Route27", "Route30", "Route24"],
    keywords: ["kompally", "komp", "residential area"],
  },
  {
    id: "stop26",
    name: "Quthbullapur",
    latitude: 17.5150,
    longitude: 78.4600,
    routes: ["Route28", "Route3", "Route22"],
    keywords: ["quthbullapur", "quthb", "municipality", "industrial"],
  },
];

// Mock bus routes in a city
export const mockBusRoutes: BusRoute[] = [
  {
    id: "Route1",
    name: "Secunderabad - Koti",
    color: "#ef4444",
    stops: ["stop1", "stop13", "stop12", "stop17", "stop2"],
    isActive: true,
  },
  {
    id: "Route2",
    name: "Jeedimetla - Secunderabad",
    color: "#3b82f6",
    stops: ["stop3", "stop1", "stop13", "stop16"],
    isActive: true,
  },
  {
    id: "Route3",
    name: "Afzalgunj - Hitech City",
    color: "#22c55e",
    stops: ["stop4", "stop2", "stop17", "stop12", "stop7"],
    isActive: true,
  },
  {
    id: "Route4",
    name: "Koti - Gachibowli",
    color: "#eab308",
    stops: ["stop2", "stop11", "stop8"],
    isActive: true,
  },
  {
    id: "Route5",
    name: "Jeedimetla - Miyapur",
    color: "#8b5cf6",
    stops: ["stop3", "stop6", "stop9"],
    isActive: true,
  },
  {
    id: "Route6",
    name: "Afzalgunj - Uppal",
    color: "#f97316",
    stops: ["stop4", "stop5", "stop10"],
    isActive: true,
  },
  {
    id: "Route7",
    name: "Secunderabad - Mehdipatnam",
    color: "#06b6d4",
    stops: ["stop1", "stop13", "stop14", "stop17", "stop11"],
    isActive: true,
  },
  {
    id: "Route8",
    name: "Koti - Kukatpally",
    color: "#84cc16",
    stops: ["stop2", "stop14", "stop6"],
    isActive: true,
  },
  {
    id: "Route9",
    name: "Jeedimetla - Jubilee Hills",
    color: "#ec4899",
    stops: ["stop3", "stop6", "stop7", "stop12"],
    isActive: true,
  },
  {
    id: "Route10",
    name: "Afzalgunj - Gachibowli",
    color: "#6366f1",
    stops: ["stop4", "stop11", "stop8"],
    isActive: true,
  },
  {
    id: "Route11",
    name: "Paradise - Madhapur",
    color: "#f59e0b",
    stops: ["stop13", "stop14", "stop15", "stop7"],
    isActive: true,
  },
  {
    id: "Route12",
    name: "Jubilee Hills - Ameerpet",
    color: "#10b981",
    stops: ["stop12", "stop14"],
    isActive: true,
  },
  {
    id: "Route13",
    name: "Dilsukhnagar - Ameerpet",
    color: "#8b5cf6",
    stops: ["stop5", "stop2", "stop14"],
    isActive: true,
  },
  {
    id: "Route14",
    name: "Kukatpally - Ameerpet",
    color: "#ef4444",
    stops: ["stop6", "stop14"],
    isActive: true,
  },
  {
    id: "Route15",
    name: "Hitech City - Madhapur",
    color: "#3b82f6",
    stops: ["stop7", "stop15"],
    isActive: true,
  },
  {
    id: "Route16",
    name: "Gachibowli - Madhapur",
    color: "#22c55e",
    stops: ["stop8", "stop15"],
    isActive: true,
  },
  {
    id: "Route17",
    name: "Miyapur - JBS",
    color: "#eab308",
    stops: ["stop9", "stop6", "stop14", "stop13", "stop16"],
    isActive: true,
  },
  {
    id: "Route18",
    name: "Uppal - JBS",
    color: "#f97316",
    stops: ["stop10", "stop1", "stop16"],
    isActive: true,
  },
  {
    id: "Route19",
    name: "Mehdipatnam - Somajiguda",
    color: "#06b6d4",
    stops: ["stop11", "stop17"],
    isActive: true,
  },
  {
    id: "Route20",
    name: "Jubilee Hills - Somajiguda",
    color: "#84cc16",
    stops: ["stop12", "stop17"],
    isActive: true,
  },
  {
    id: "Route21",
    name: "Dundigal - Gandimaisamma",
    color: "#dc2626",
    stops: ["stop18", "stop24", "stop19"],
    isActive: true,
  },
  {
    id: "Route22",
    name: "Medchal - Dundigal",
    color: "#2563eb",
    stops: ["stop20", "stop26", "stop23", "stop18"],
    isActive: true,
  },
  {
    id: "Route23",
    name: "Gandimaisamma - Doolapally",
    color: "#16a34a",
    stops: ["stop19", "stop22"],
    isActive: true,
  },
  {
    id: "Route24",
    name: "Medchal - Kistapur",
    color: "#ca8a04",
    stops: ["stop20", "stop25", "stop21"],
    isActive: true,
  },
  {
    id: "Route25",
    name: "Rayalapur - Medchal",
    color: "#7c3aed",
    stops: ["stop23", "stop26", "stop20"],
    isActive: true,
  },
  {
    id: "Route26",
    name: "Kistapur - Nagulur",
    color: "#ea580c",
    stops: ["stop21", "stop24"],
    isActive: true,
  },
  {
    id: "Route27",
    name: "Kompally - Doolapally",
    color: "#0891b2",
    stops: ["stop25", "stop26", "stop22"],
    isActive: true,
  },
  {
    id: "Route28",
    name: "Quthbullapur - Rayalapur",
    color: "#65a30d",
    stops: ["stop26", "stop23"],
    isActive: true,
  },
  {
    id: "Route29",
    name: "Nagulur Express",
    color: "#db2777",
    stops: ["stop24", "stop19", "stop18"],
    isActive: true,
  },
  {
    id: "Route30",
    name: "Kompally Circular",
    color: "#4338ca",
    stops: ["stop25", "stop20", "stop21", "stop25"],
    isActive: true,
  },
];

// Mock live bus locations
export const mockLiveBuses: LiveBus[] = [
  { id: "bus1", routeId: "Route1", latitude: 17.43, longitude: 78.49, heading: 180, speed: 30, nextStopId: "stop13", eta: 5 },
  { id: "bus2", routeId: "Route2", latitude: 17.48, longitude: 78.46, heading: 270, speed: 40, nextStopId: "stop1", eta: 10 },
  { id: "bus3", routeId: "Route3", latitude: 17.38, longitude: 78.48, heading: 90, speed: 25, nextStopId: "stop17", eta: 8 },
  { id: "bus4", routeId: "Route4", latitude: 17.4, longitude: 78.45, heading: 0, speed: 35, nextStopId: "stop8", eta: 12 },
  { id: "bus5", routeId: "Route5", latitude: 17.5, longitude: 78.4, heading: 180, speed: 45, nextStopId: "stop9", eta: 3 },
  { id: "bus6", routeId: "Route6", latitude: 17.37, longitude: 78.5, heading: 90, speed: 20, nextStopId: "stop10", eta: 15 },
  { id: "bus7", routeId: "Route7", latitude: 17.42, longitude: 78.47, heading: 270, speed: 38, nextStopId: "stop11", eta: 6 },
  { id: "bus8", routeId: "Route8", latitude: 17.46, longitude: 78.42, heading: 0, speed: 33, nextStopId: "stop6", eta: 9 },
  { id: "bus9", routeId: "Route9", latitude: 17.47, longitude: 78.39, heading: 180, speed: 28, nextStopId: "stop12", eta: 7 },
  { id: "bus10", routeId: "Route10", latitude: 17.41, longitude: 78.4, heading: 90, speed: 42, nextStopId: "stop8", eta: 11 },
  { id: "bus11", routeId: "Route21", latitude: 17.475, longitude: 78.415, heading: 180, speed: 35, nextStopId: "stop19", eta: 8 },
  { id: "bus12", routeId: "Route22", latitude: 17.505, longitude: 78.470, heading: 270, speed: 40, nextStopId: "stop18", eta: 12 },
  { id: "bus13", routeId: "Route23", latitude: 17.452, longitude: 78.435, heading: 90, speed: 28, nextStopId: "stop22", eta: 6 },
  { id: "bus14", routeId: "Route24", latitude: 17.525, longitude: 78.500, heading: 0, speed: 32, nextStopId: "stop21", eta: 9 },
  { id: "bus15", routeId: "Route25", latitude: 17.500, longitude: 78.460, heading: 180, speed: 38, nextStopId: "stop20", eta: 5 },
  { id: "bus16", routeId: "Route27", latitude: 17.530, longitude: 78.475, heading: 270, speed: 30, nextStopId: "stop22", eta: 14 },
];

// Function to calculate distance between two coordinates (Haversine formula)
export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Earth's radius in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

// Find closest bus stop to user location
export function findClosestBusStop(userLat: number, userLon: number): BusStop | null {
  if (mockBusStops.length === 0) return null

  let closest = mockBusStops[0]
  let minDistance = calculateDistance(userLat, userLon, closest.latitude, closest.longitude)

  for (let i = 1; i < mockBusStops.length; i++) {
    const distance = calculateDistance(userLat, userLon, mockBusStops[i].latitude, mockBusStops[i].longitude)
    if (distance < minDistance) {
      minDistance = distance
      closest = mockBusStops[i]
    }
  }

  return closest
}

// Find nearby bus stops within a certain radius (in km)
export function findNearbyBusStops(userLat: number, userLon: number, radiusKm: number = 5): BusStop[] {
  if (mockBusStops.length === 0) return []

  return mockBusStops
    .map(stop => ({
      ...stop,
      distance: calculateDistance(userLat, userLon, stop.latitude, stop.longitude)
    }))
    .filter(stop => stop.distance <= radiusKm)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 10) // Limit to 10 nearest stops
}

// Get buses for a specific route
export function getBusesForRoute(routeId: string): LiveBus[] {
  return mockLiveBuses.filter((bus) => bus.routeId === routeId)
}

export function searchDestinations(query: string, userLat?: number, userLon?: number): BusStop[] {
  if (!query.trim() || query.trim().length < 1) return []

  const searchTerm = query.toLowerCase().trim()
  console.log("[v0] Searching for:", searchTerm)

  const results = mockBusStops
    .filter((stop) => {
      const nameMatch = stop.name.toLowerCase().includes(searchTerm)
      const keywordMatch = stop.keywords?.some((keyword) => keyword.toLowerCase().includes(searchTerm)) || false
      const match = nameMatch || keywordMatch
      if (match) {
        console.log("[v0] Match found:", stop.name, "nameMatch:", nameMatch, "keywordMatch:", keywordMatch)
      }
      return match
    })
    .map(stop => {
      const distance = userLat && userLon ? calculateDistance(userLat, userLon, stop.latitude, stop.longitude) : 0
      return { ...stop, distance }
    })
    .sort((a, b) => {
      // Prioritize exact name matches first
      const aExactMatch = a.name.toLowerCase().startsWith(searchTerm)
      const bExactMatch = b.name.toLowerCase().startsWith(searchTerm)
      if (aExactMatch && !bExactMatch) return -1
      if (!aExactMatch && bExactMatch) return 1
      
      // Then prioritize stops with more routes
      const routeDiff = b.routes.length - a.routes.length;
      if (routeDiff !== 0) {
        return routeDiff;
      }
      // Then sort by distance
      return a.distance - b.distance
    })
    .slice(0, 10)

  console.log("[v0] Search results:", results.length, results.map(r => r.name))
  return results
}

export function getRouteStatus(routeId: string): { isActive: boolean; nextBusEta?: number; reason?: string } {
  const route = mockBusRoutes.find((r) => r.id === routeId)
  if (!route) return { isActive: false, reason: "Route not found" }

  if (!route.isActive) {
    return {
      isActive: false,
      reason: "No buses currently running on this route",
    }
  }

  const routeBuses = mockLiveBuses.filter((bus) => bus.routeId === routeId)
  if (routeBuses.length === 0) {
    return {
      isActive: false,
      reason: "Buses temporarily unavailable",
    }
  }

  const nextBus = routeBuses.reduce((closest, bus) => (bus.eta < closest.eta ? bus : closest))

  return {
    isActive: true,
    nextBusEta: nextBus.eta,
  }
}

export function getRoutesForStop(stopId: string): BusRoute[] {
    const stop = mockBusStops.find(s => s.id === stopId);
    if (!stop) return [];
    return mockBusRoutes.filter(r => stop.routes.includes(r.id));
}

// Get live routes for a specific destination
export function getLiveRoutesForDestination(destinationId: string): { route: BusRoute; status: { isActive: boolean; nextBusEta?: number; reason?: string } }[] {
  const destination = mockBusStops.find(stop => stop.id === destinationId);
  if (!destination) return [];

  // Get all routes that serve this destination
  const routes = mockBusRoutes.filter(route => 
    route.stops.includes(destinationId) && route.isActive
  );

  // Get status for each route
  return routes.map(route => ({
    route,
    status: getRouteStatus(route.id)
  }));
}

export function calculateRealisticETA(
  busLat: number,
  busLon: number,
  stopLat: number,
  stopLon: number,
  currentSpeed: number,
  timeOfDay: number = new Date().getHours(),
): number {
  const distance = calculateDistance(busLat, busLon, stopLat, stopLon)

  // Base time calculation
  const baseTime = (distance * 60) / Math.max(currentSpeed, 5) // Convert to minutes, minimum 5 km/h

  // Traffic factor based on time of day
  let trafficFactor = 1
  if (timeOfDay >= 8 && timeOfDay <= 10)
    trafficFactor = 1.5 // Morning rush
  else if (timeOfDay >= 17 && timeOfDay <= 19)
    trafficFactor = 1.4 // Evening rush
  else if (timeOfDay >= 12 && timeOfDay <= 14) trafficFactor = 1.2 // Lunch time

  // Add stop time (buses don't move continuously)
  const stopTime = Math.random() * 2 + 1 // 1-3 minutes for stops

  return Math.ceil(baseTime * trafficFactor + stopTime)
}

export interface WalkingRoute {
  coordinates: [number, number][]
  distance: number
  duration: number // in minutes
  instructions: string[]
}

export async function calculateWalkingRoute(
  fromLat: number,
  fromLon: number,
  toLat: number,
  toLon: number,
): Promise<WalkingRoute> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 200))

  const distance = calculateDistance(fromLat, fromLon, toLat, toLon)

  // Generate intermediate points for a more realistic route
  const steps = Math.max(3, Math.floor(distance * 10)) // More points for longer distances
  const coordinates: [number, number][] = []

  for (let i = 0; i <= steps; i++) {
    const ratio = i / steps
    const lat = fromLat + (toLat - fromLat) * ratio + (Math.random() - 0.5) * 0.001
    const lon = fromLon + (toLon - fromLon) * ratio + (Math.random() - 0.5) * 0.001
    coordinates.push([lat, lon])
  }

  // Walking speed: approximately 5 km/h
  const duration = Math.ceil(distance * 12) // 12 minutes per km

  const instructions = [
    "Head towards the bus stop",
    distance > 0.5 ? "Continue straight for most of the way" : "Short walk ahead",
    "Arrive at bus stop",
  ].filter(Boolean)

  return {
    coordinates,
    distance,
    duration,
    instructions,
  }
}
