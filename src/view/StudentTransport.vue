<template>
  <div class="transport-wrapper">

    

    <div class="transport-page">

      <!-- ================= Loading ================= -->
      <div v-if="loading" class="skeleton-card"></div>

      <!-- ================= Empty ================= -->
      <div v-else-if="!bus" class="empty-state">
        <i class="bi bi-bus-front empty-icon"></i>
        <h3>No Transport Assigned</h3>
        <p>Your child's bus details will appear here once assigned.</p>
      </div>

      <template v-else>

        <!-- ================= Bus Info Card ================= -->
        <div class="bus-card">
          <div class="bus-icon">
            <i class="bi bi-bus-front-fill"></i>
          </div>

          <div class="bus-info">
            <h3>{{ bus.name }}</h3>
            <div class="bus-meta">
              <span class="bus-plate">{{ bus.plate_no }}</span>
              <span class="route-badge">{{ bus.route_name }}</span>
            </div>
          </div>

          <div class="bus-status">
            <span class="status-pill" :class="bus.status === 'On Route' ? 'live' : 'idle'">
              <span class="status-dot"></span>{{ bus.status }}
            </span>
            <span class="updated-text">
              Updated {{ bus.updated_label }}
              <i class="bi bi-arrow-repeat"></i>
            </span>
          </div>
        </div>

        <div class="content-columns">

          <!-- ============ Main Column ============ -->
          <div class="main-column">

            <h3 class="section-heading">Live Bus Tracker</h3>

            <!-- ================= Illustrative Map ================= -->
            <div class="map-card">

              <div
                  ref="mapContainer"
                  id="transport-map"
                  class="leaflet-map"
              ></div>

              <div class="map-controls">

                  <button
                      class="map-btn"
                      @click="recenter"
                      aria-label="Recenter"
                  >
                      <i class="bi bi-crosshair"></i>
                  </button>

                  <button
                      class="map-btn"
                      @click="zoomIn"
                      aria-label="Zoom in"
                  >
                      <i class="bi bi-plus-lg"></i>
                  </button>

                  <button
                      class="map-btn"
                      @click="zoomOut"
                      aria-label="Zoom out"
                  >
                      <i class="bi bi-dash-lg"></i>
                  </button>

              </div>

          </div>

            <!-- ================= Next Stop ================= -->
            <div class="next-stop-card">
              <div class="next-stop-left">
                <span class="next-stop-pin">
                  <i class="bi bi-geo-alt-fill"></i>
                </span>
                <div>
                  <span class="next-stop-label">Next Stop</span>
                  <h4>{{ nextStop.name }}</h4>
                  <span class="next-stop-eta">ETA: {{ nextStop.eta }}</span>
                </div>
              </div>

              <div class="next-stop-right">
                <i class="bi bi-bus-front"></i>
                <div>
                  <strong>{{ nextStop.distance }}</strong>
                  <span>away</span>
                </div>
              </div>
            </div>

          </div>

          <!-- ============ Side Column ============ -->
          <div class="side-column">

            <h3 class="section-heading">Trip Details</h3>

            <div class="trip-card">
              <div
                class="trip-row"
                v-for="(stop, index) in tripStops"
                :key="stop.name"
              >
                <div class="trip-line">
                  <span class="trip-dot" :class="stop.status === 'Departed' ? 'departed' : (stop.isNext ? 'current' : 'pending')"></span>
                  <span class="trip-stick" v-if="index < tripStops.length - 1"></span>
                </div>

                <div class="trip-content">
                  <div class="trip-top">
                    <div>
                      <h5>{{ stop.name }}</h5>
                      <span class="trip-eta" v-if="stop.eta">ETA: {{ stop.eta }}</span>
                    </div>
                    <div class="trip-right">
                      <span class="trip-time">{{ stop.time }}</span>
                      <span class="trip-status" :class="stop.status === 'Departed' ? 'departed' : 'upcoming'">
                        {{ stop.status }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="safety-card">
              <div class="safety-icon">
                <i class="bi bi-shield-fill-check"></i>
              </div>
              <div class="safety-text">
                <h4>Safety First</h4>
                <p>Your child's safety is our priority.<br />Track the bus live and stay updated.</p>
              </div>
              <div class="safety-illustration">
                <i class="bi bi-people-fill"></i>
              </div>
            </div>

          </div>

        </div>

      </template>

    </div>

  

  </div>
</template>

<script setup>
import {
    ref,
    onMounted,
    onUnmounted,
    nextTick
} from "vue";

import apiFetch from "../config/apiClient";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

const loading = ref(false);
const notificationCount = ref(3);
const zoomLevel = ref(1);

const bus = ref(null);
const tripStops = ref([]);
const nextStop = ref({ name: "", eta: "", distance: "" });

/*
|--------------------------------------------------------------------------
| Leaflet Map
|--------------------------------------------------------------------------
*/

const mapContainer = ref(null);

let map = null;
let busMarker = null;
let routeLine = null;
let stopMarkers = [];
let schoolMarker = null;
let pollTimer = null;
let hasFittedBounds = false;

const toCoord = (value) => {
    if (value === null || value === undefined || value === "") {
        return null;
    }
    const num = Number(value);
    return Number.isFinite(num) ? num : null;
};

const busIcon = L.divIcon({
    className: "custom-bus-marker",

    html: `
        <div class="bus-marker">
            <i class="bi bi-bus-front-fill"></i>
        </div>
    `,

    iconSize: [42, 42],
    iconAnchor: [21, 21]
});

const schoolIcon = L.divIcon({
    className: "custom-school-marker",

    html: `
        <div class="school-marker">
            <i class="bi bi-building"></i>
        </div>
    `,

    iconSize: [38, 38],
    iconAnchor: [19, 38]
});

const initializeMap = async () => {
    await nextTick();

    if (!mapContainer.value) {
        console.error("MAP ERROR: mapContainer not found");
        return;
    }

    if (map) {
        return;
    }

    const defaultLat = 11.0168;
    const defaultLng = 76.9558;

    console.log("=================================");
    console.log("LEAFLET MAP START");
    console.log("Container:", mapContainer.value);
    console.log(
        "Width:",
        mapContainer.value.clientWidth,
        "Height:",
        mapContainer.value.clientHeight
    );
    console.log("=================================");

    /*
    |--------------------------------------------------------------------------
    | Create Leaflet Map
    |--------------------------------------------------------------------------
    */

    map = L.map(mapContainer.value, {
        zoomControl: false,
        attributionControl: true
    });

    /*
    |--------------------------------------------------------------------------
    | Set Initial Location
    |--------------------------------------------------------------------------
    */

    map.setView(
        [defaultLat, defaultLng],
        13
    );

    /*
    |--------------------------------------------------------------------------
    | OpenStreetMap Tiles
    |--------------------------------------------------------------------------
    */

    const tileLayer = L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom: 19,
            minZoom: 2,
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }
    );

    tileLayer.addTo(map);

    /*
    |--------------------------------------------------------------------------
    | Tile Debugging
    |--------------------------------------------------------------------------
    */

    tileLayer.on("loading", () => {
        console.log("MAP: tiles loading...");
    });

    tileLayer.on("load", () => {
        console.log("MAP SUCCESS: tiles loaded");
    });

    tileLayer.on("tileerror", (event) => {
        console.error(
            "MAP TILE ERROR:",
            event
        );
    });

    /*
    |--------------------------------------------------------------------------
    | Click Location
    |--------------------------------------------------------------------------
    */

    map.on("click", (e) => {

        console.log(
            "CLICK LATITUDE:",
            e.latlng.lat
        );

        console.log(
            "CLICK LONGITUDE:",
            e.latlng.lng
        );

        L.popup()
            .setLatLng(e.latlng)
            .setContent(`
                <strong>Selected Location</strong><br>
                Latitude: ${e.latlng.lat.toFixed(7)}<br>
                Longitude: ${e.latlng.lng.toFixed(7)}
            `)
            .openOn(map);
    });

    /*
    |--------------------------------------------------------------------------
    | Fix Map Size
    |--------------------------------------------------------------------------
    */

    setTimeout(() => {

        if (!map) {
            return;
        }

        map.invalidateSize(true);

        if (!hasFittedBounds) {
            fitMapToActivePoints();
        }

        console.log(
            "FINAL MAP SIZE:",
            mapContainer.value.clientWidth,
            mapContainer.value.clientHeight
        );

    }, 500);
};

const fitMapToActivePoints = () => {
    if (!map) {
        return;
    }

    const points = [];
    if (bus.value) {
        const bLat = toCoord(bus.value.latitude);
        const bLng = toCoord(bus.value.longitude);
        if (bLat !== null && bLng !== null) {
            points.push([bLat, bLng]);
        }
    }

    tripStops.value.forEach(stop => {
        const sLat = toCoord(stop.latitude);
        const sLng = toCoord(stop.longitude);
        if (sLat !== null && sLng !== null) {
            points.push([sLat, sLng]);
        }
    });

    if (points.length >= 2) {
        map.fitBounds(points, { padding: [50, 50], maxZoom: 15 });
        hasFittedBounds = true;
    } else if (points.length === 1) {
        map.setView(points[0], 15);
        hasFittedBounds = true;
    }
};

const updateSchoolMarker = () => {
    // School marker is intentionally hidden so map displays Bus -> Student Stop path only
    if (schoolMarker) {
        schoolMarker.remove();
        schoolMarker = null;
    }
};

const updateBusMarker = () => {

    if (!map || !bus.value) {
        return;
    }

    const lat = toCoord(bus.value.latitude);
    const lng = toCoord(bus.value.longitude);

    if (lat === null || lng === null) {
        console.warn(
            "Invalid bus coordinates:",
            bus.value.latitude,
            bus.value.longitude
        );

        return;
    }

    const position = [lat, lng];

    /*
    |--------------------------------------------------------------------------
    | First time
    |--------------------------------------------------------------------------
    */

    if (!busMarker) {

        busMarker = L.marker(
            position,
            {
                icon: busIcon,
                zIndexOffset: 1000
            }
        )
            .addTo(map)
            .bindPopup(`
                <div class="bus-popup">
                    <strong>${bus.value.name || "School Bus"}</strong>
                    <br>
                    ${bus.value.plate_no || ""}
                    <br>
                    <span>
                        ${bus.value.status || "Unknown"}
                    </span>
                </div>
            `);

        return;
    }

    /*
    |--------------------------------------------------------------------------
    | Update existing bus location
    |--------------------------------------------------------------------------
    */

    busMarker.setLatLng(position);
};

/* =====================================================
   Fetch live bus tracking data.
   Expected backend: transport/get_bus_tracking.php
   Response shape:
   {
     "success": true,
     "bus": {
       "name": "School Bus",
       "plate_no": "TN 38 AB 1234",
       "route_name": "Route 7",
       "status": "On Route",
       "updated_label": "just now",
       "school_name": "Maple School"
     },
     "next_stop": { "name": "Sunrise Apartments Stop", "eta": "5 mins", "distance": "2.1 km" },
     "stops": [
       { "name": "Maple School", "time": "07:30 AM", "status": "Departed" },
       { "name": "Sunrise Apartments Stop", "time": "07:45 AM", "status": "Upcoming", "eta": "5 mins", "isNext": true },
       { "name": "Green Park Stop", "time": "08:00 AM", "status": "Upcoming", "eta": "10 mins" }
     ]
   }
===================================================== */
const loadTracking = async () => {

    try {

        const response = await apiFetch(
            "transport/get_bus_tracking.php",
            {
                method: "GET"
            }
        );

        const result = await response.json();

        console.log("Transport API:", result);

        if (result.success) {

            // Store bus information
            bus.value = result.bus || null;

            // Store next stop
            nextStop.value = result.next_stop || {
                name: "",
                eta: "",
                distance: ""
            };

            // Store trip stops
            tripStops.value = Array.isArray(result.stops)
                ? result.stops
                : [];

            /*
            |--------------------------------------------------------------------------
            | IMPORTANT
            |--------------------------------------------------------------------------
            | The map div is inside v-else.
            |
            | Therefore we must stop loading first,
            | then wait for Vue to render the map div.
            */

            loading.value = false;

            await nextTick();

            /*
            |--------------------------------------------------------------------------
            | Initialize Leaflet
            |--------------------------------------------------------------------------
            */

            await initializeMap();

            /*
            |--------------------------------------------------------------------------
            | Update Map
            |--------------------------------------------------------------------------
            */

            updateSchoolMarker();
            updateBusMarker();
            updateStopMarkers();
            updateRoute();

            if (!hasFittedBounds) {
                fitMapToActivePoints();
            }

            /*
            |--------------------------------------------------------------------------
            | Fix Leaflet Size
            |--------------------------------------------------------------------------
            */

            setTimeout(() => {

                if (map) {
                    map.invalidateSize(true);
                }

            }, 300);

        } else {

            bus.value = null;

            tripStops.value = [];

            nextStop.value = {
                name: "",
                eta: "",
                distance: ""
            };

            loading.value = false;
        }

    } catch (err) {

        console.error(
            "Transport API Error:",
            err
        );

        bus.value = null;

        tripStops.value = [];

        nextStop.value = {
            name: "",
            eta: "",
            distance: ""
        };

        loading.value = false;
    }
};

const updateRoute = () => {

    if (!map || !bus.value) {
        return;
    }

    if (routeLine) {
        routeLine.remove();
        routeLine = null;
    }

    let coordinates = [];

    // Filter out any school point if an older API still includes school_lat/school_lng
    const schoolLat = toCoord(bus.value.school_lat ?? bus.value.school_latitude);
    const schoolLng = toCoord(bus.value.school_lng ?? bus.value.school_longitude);

    if (Array.isArray(bus.value.route) && bus.value.route.length >= 2) {
        coordinates = bus.value.route
            .map(point => [
                toCoord(point.latitude),
                toCoord(point.longitude)
            ])
            .filter(point => {
                if (point[0] === null || point[1] === null) return false;
                if (
                    schoolLat !== null &&
                    schoolLng !== null &&
                    Math.abs(point[0] - schoolLat) < 0.00001 &&
                    Math.abs(point[1] - schoolLng) < 0.00001
                ) {
                    return false;
                }
                return true;
            });
    }

    // Fallback: build Bus -> Student Stop directly from coordinates
    if (coordinates.length < 2) {
        const busLat = toCoord(bus.value.latitude);
        const busLng = toCoord(bus.value.longitude);
        const targetStop =
            tripStops.value.find(s => s.isNext && toCoord(s.latitude) !== null && toCoord(s.longitude) !== null) ||
            tripStops.value.find(s => toCoord(s.latitude) !== null && toCoord(s.longitude) !== null);

        if (busLat !== null && busLng !== null && targetStop) {
            coordinates = [
                [busLat, busLng],
                [toCoord(targetStop.latitude), toCoord(targetStop.longitude)]
            ];
        }
    }

    if (coordinates.length < 2) {
        return;
    }

    routeLine = L.polyline(
        coordinates,
        {
            color: "#2563eb",
            weight: 5,
            opacity: 0.85,
            lineJoin: "round",
            lineCap: "round"
        }
    ).addTo(map);
};
const updateStopMarkers = () => {

    if (!map) {
        return;
    }

    /*
    |--------------------------------------------------------------------------
    | Remove Existing Stop Markers
    |--------------------------------------------------------------------------
    */

    stopMarkers.forEach(marker => {
        marker.remove();
    });

    stopMarkers = [];

    /*
    |--------------------------------------------------------------------------
    | Add Stop Markers
    |--------------------------------------------------------------------------
    */

    if (!Array.isArray(tripStops.value)) {
        return;
    }

    tripStops.value.forEach(stop => {

        const lat = toCoord(stop.latitude);
        const lng = toCoord(stop.longitude);

        if (lat === null || lng === null) {
            return;
        }

        /*
        |--------------------------------------------------------------------------
        | Drop Point Icon
        |--------------------------------------------------------------------------
        */

        const dropIcon = L.divIcon({

            className: "drop-marker",

            html: `
                <div class="drop-marker-inner">
                    <i class="bi bi-geo-alt-fill"></i>
                </div>
            `,

            iconSize: [42, 50],

            iconAnchor: [21, 45]

        });

        const marker = L.marker(
            [lat, lng],
            {
                icon: dropIcon,
                zIndexOffset: 900
            }
        )
        .addTo(map)
        .bindPopup(`
            <strong>📍 ${stop.name}</strong><br>
            ${stop.isNext ? "Student Drop Point" : stop.status}
        `);

        stopMarkers.push(marker);
    });
};
/* =====================================================
   UI-only: illustrative map geometry.
   This is a static, stylised route illustration (matching
   the design mockup) rather than a real geo-map. Swap this
   section out for Google Maps / Leaflet if you need true
   live GPS tracking with real coordinates.
===================================================== */


// const destinationPoint = computed(() => ({ x: 300, y: 220 }));

// Bus position progresses along the same stops the trip list shows;
// this recomputes which leg of the path it's on based on the
// currently "upcoming" stop from the API, purely for a bit of
// visual life without needing exact GPS coordinates.
// const busPoint = computed(() => ({ x: 150, y: 195, angle: -20 }));

const recenter = () => {
    if (!map) {
        return;
    }
    hasFittedBounds = false;
    fitMapToActivePoints();
};
const zoomIn = () => {

    if (!map) {
        return;
    }

    map.zoomIn();
};


const zoomOut = () => {

    if (!map) {
        return;
    }

    map.zoomOut();
};

onMounted(async () => {

    await loadTracking();

    setTimeout(() => {
        if (map) {
            map.invalidateSize(true);
        }
    }, 500);

    pollTimer = setInterval(loadTracking, 20000);
});

onUnmounted(() => {
  if (pollTimer) clearInterval(pollTimer);
});
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    sans-serif;
}

.transport-wrapper {
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
}

/* ============================================================
   MOBILE TOP BAR
   ============================================================ */



.icon-btn {
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  position: relative;
  cursor: pointer;
}

.badge-dot {
  position: absolute;
  top: -2px;
  right: -4px;
  background: #ef4444;
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  min-width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 3px;
  border: 2px solid #1b4fd6;
}

/* ============================================================
   PAGE CONTAINER
   ============================================================ */
.transport-page {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: 28px 24px 48px;
}

.skeleton-card {
  height: 220px;
  border-radius: 16px;
  background: linear-gradient(90deg, #ececec, #f8f8f8, #ececec);
  background-size: 300%;
  animation: skeleton 1.2s infinite;
}

@keyframes skeleton {
  0% { background-position: 100%; }
  100% { background-position: -100%; }
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #9ca3af;
}

.empty-icon {
  font-size: 48px;
  color: #c7d2fe;
  margin-bottom: 14px;
  display: block;
}

.empty-state h3 {
  font-size: 18px;
  color: #374151;
  margin-bottom: 6px;
}

/* ----- Bus Card ----- */
.bus-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #ffffff;
  border: 1px solid #eef0f2;
  border-radius: 16px;
  box-shadow: 0 2px 10px rgba(16, 24, 40, 0.05);
  padding: 18px 20px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.bus-icon {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #dce8fb;
  color: #2563eb;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 21px;
}

.bus-info {
  flex: 1;
  min-width: 160px;
}

.bus-info h3 {
  font-size: 15.5px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 4px;
}

.bus-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}

.bus-plate {
  font-size: 13px;
  color: #6b7280;
}

.route-badge {
  background: #eaf1ff;
  color: #2f6fe4;
  font-size: 12px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 8px;
}

.bus-status {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 700;
  padding: 5px 12px;
  border-radius: 999px;
}

.status-pill.live {
  background: #dcfce7;
  color: #16a34a;
}

.status-pill.idle {
  background: #f3f4f6;
  color: #6b7280;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.updated-text {
  font-size: 12px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  gap: 5px;
}

/* ----- Columns ----- */
.content-columns {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.main-column {
  flex: 1.4;
  width: 80vw;
  min-width: 0;
}

.side-column {
  flex: 1;
  min-width: 0;
}

.section-heading {
  font-size: 16px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 14px;
}
.leaflet-map {
    width: 100%;
    height: 420px;
    min-height: 420px;
    display: block;
    z-index: 1;
}
.leaflet-map {
    width: 100%;
    height: 420px;
    min-height: 420px;
    position: relative;
    overflow: hidden;
}

/* ----- Map ----- */
.map-card {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #eef0f2;
  box-shadow: 0 2px 10px rgba(16, 24, 40, 0.05);
  margin-bottom: 18px;
}

.map-svg {
  width: 100%;
  height: auto;
  display: block;
}

.map-controls {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.map-btn {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 1px solid #eef0f2;
  background: #ffffff;
  color: #2563eb;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 10px rgba(16, 24, 40, 0.08);
  font-size: 14px;
}

.map-btn:hover {
  background: #f5f8ff;
}

/* ----- Next Stop ----- */
.next-stop-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  background: #eef2fc;
  border-radius: 16px;
  padding: 18px 20px;
  flex-wrap: wrap;
}

.next-stop-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.next-stop-pin {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #2563eb;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
}

.next-stop-label {
  font-size: 12.5px;
  color: #6b7280;
  display: block;
}

.next-stop-left h4 {
  font-size: 15.5px;
  font-weight: 700;
  color: #1a1a2e;
  margin: 2px 0;
}

.next-stop-eta {
  font-size: 13px;
  font-weight: 700;
  color: #2563eb;
}

.next-stop-right {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  color: #2563eb;
}

.next-stop-right div {
  display: flex;
  flex-direction: column;
  font-size: 13px;
  color: #6b7280;
}

.next-stop-right strong {
  font-size: 15px;
  color: #1a1a2e;
}

/* ----- Trip Details ----- */
.trip-card {
  background: #ffffff;
  border: 1px solid #eef0f2;
  border-radius: 16px;
  box-shadow: 0 2px 10px rgba(16, 24, 40, 0.05);
  padding: 18px 20px;
  margin-bottom: 18px;
}

.trip-row {
  display: flex;
  gap: 14px;
}

.trip-line {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
}

.trip-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 3px solid #d1d5db;
  background: #ffffff;
  flex-shrink: 0;
}

.trip-dot.departed {
  border-color: #16a34a;
  background: #16a34a;
}

.trip-dot.current {
  border-color: #2563eb;
  background: #ffffff;
}

.trip-stick {
  width: 2px;
  flex: 1;
  min-height: 30px;
  background: #e5e7eb;
  margin: 2px 0;
}

.trip-content {
  flex: 1;
  padding-bottom: 20px;
}

.trip-row:last-child .trip-content {
  padding-bottom: 0;
}

.trip-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.trip-top h5 {
  font-size: 14.5px;
  font-weight: 700;
  color: #1a1a2e;
}

.trip-eta {
  font-size: 12.5px;
  color: #2563eb;
  font-weight: 600;
}

.trip-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}

.trip-time {
  font-size: 12.5px;
  color: #6b7280;
}

.trip-status {
  font-size: 11.5px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 999px;
}

.trip-status.departed {
  background: #dcfce7;
  color: #16a34a;
}

.trip-status.upcoming {
  background: #eaf1ff;
  color: #2f6fe4;
}

/* ----- Safety Card ----- */
.safety-card {
  background: #eef2fc;
  border-radius: 16px;
  padding: 18px 20px;
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.safety-icon {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #2563eb;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
}

.safety-text h4 {
  font-size: 15px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 6px;
}

.safety-text p {
  font-size: 13px;
  color: #4b5563;
  line-height: 1.6;
}

.safety-illustration {
  margin-left: auto;
  font-size: 26px;
  color: #a9c0f2;
  align-self: center;
}

/* ============================================================
   MOBILE BOTTOM NAV
   ============================================================ */


.nav-item {
  background: transparent;
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: #9ca3af;
  font-size: 11px;
  padding: 4px 8px;
  cursor: pointer;
}

.nav-item i { font-size: 20px; }
.nav-item.active { color: #1b4fd6; }

/* ============================================================
   RESPONSIVE
   ============================================================ */
@media (max-width: 992px) {
  .content-columns {
    flex-direction: column;
  }
}

@media (max-width: 768px) {
  

  .transport-page {
    padding: 18px 16px 24px;
  }

  .bus-card {
    padding: 16px;
  }

  .bus-status {
    align-items: flex-start;
    width: 100%;
  }

  .safety-illustration {
    display: none;
  }
}
:deep(.custom-bus-marker) {
    background: transparent;
    border: none;
}

:deep(.bus-marker) {

    width: 42px;
    height: 42px;

    display: flex;
    align-items: center;
    justify-content: center;

    background: #2563eb;
    color: #ffffff;

    border-radius: 50%;

    border: 4px solid #ffffff;

    box-shadow:
        0 4px 14px rgba(0, 0, 0, 0.25);

    font-size: 20px;

    position: relative;
}

:deep(.bus-marker::after) {

    content: "";

    position: absolute;

    width: 54px;
    height: 54px;

    border-radius: 50%;

    border: 2px solid rgba(37, 99, 235, 0.35);

    animation: busPulse 1.8s infinite;
}

@keyframes busPulse {

    0% {
        transform: scale(0.8);
        opacity: 0.8;
    }

    100% {
        transform: scale(1.5);
        opacity: 0;
    }
}
/* SCHOOL MARKER */

.school-marker {
    background: transparent !important;
    border: none !important;
}

.school-marker-inner {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: #2563eb;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 21px;
    border: 4px solid white;
    box-shadow: 0 3px 12px rgba(0, 0, 0, 0.25);
}

.school-marker-label {
    margin-top: 4px;
    background: white;
    color: #172033;
    padding: 3px 8px;
    border-radius: 6px;
    font-size: 11px;
    font-weight: 700;
    white-space: nowrap;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}


/* DROP POINT */

.drop-marker {
    background: transparent !important;
    border: none !important;
}

.drop-marker-inner {
    width: 40px;
    height: 40px;
    border-radius: 50% 50% 50% 0;
    background: #ef4444;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    transform: rotate(-45deg);
    border: 3px solid white;
    box-shadow: 0 3px 12px rgba(0, 0, 0, 0.25);
}

.drop-marker-inner i {
    transform: rotate(45deg);
    font-size: 20px;
}
</style>