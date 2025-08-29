

let map;
let service;
let infowindow;

function initMap(lat = 28.6139, lng = 77.2090) { // Default Delhi
  const location = new google.maps.LatLng(lat, lng);

  map = new google.maps.Map(document.getElementById("map"), {
    center: location,
    zoom: 14,
  });

  const request = {
    location: location,
    radius: 2000,
    type: ["cafe"]
  };

  service = new google.maps.places.PlacesService(map);
  service.nearbySearch(request, callback);
}

function callback(results, status) {
  if (status === google.maps.places.PlacesServiceStatus.OK) {
    for (let i = 0; i < results.length; i++) {
      createMarker(results[i]);
    }
  }
}

function createMarker(place) {
  if (!place.geometry || !place.geometry.location) return;

  const marker = new google.maps.Marker({
    map,
    position: place.geometry.location,
  });

  google.maps.event.addListener(marker, "click", () => {
    if (!infowindow) {
      infowindow = new google.maps.InfoWindow();
    }
    infowindow.setContent(
      `<strong>${place.name}</strong><br>${place.vicinity}<br>
      <a href="https://www.google.com/maps/search/?api=1&query=${place.name}" target="_blank">Get Directions</a>`
    );
    infowindow.open(map, marker);
  });
}

// 🔍 Search by custom location
function findCafes() {
  const locationInput = document.getElementById("locationInput").value;
  const geocoder = new google.maps.Geocoder();

  geocoder.geocode({ address: locationInput }, (results, status) => {
    if (status === "OK") {
      const pos = results[0].geometry.location;
      initMap(pos.lat(), pos.lng());
    } else {
      alert("Location not found: " + status);
    }
  });
}

// 📍 Auto detect current location
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      initMap(position.coords.latitude, position.coords.longitude);
    },
    () => {
      initMap(); // fallback
    }
  );
} else {
  initMap();
}
