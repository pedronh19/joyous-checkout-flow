import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Search, Maximize2, Minimize2 } from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Pharmacy {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  phone: string;
  hours: string;
  image: string;
  lat: number;
  lng: number;
}

const pharmacies: Pharmacy[] = [
  {
    id: "vr-sao-joao",
    name: "Farmácia São João",
    address: "Rua 33, 215 - Vila Santa Cecília",
    city: "Volta Redonda",
    state: "RJ",
    phone: "(24) 3342-0000",
    hours: "8h às 22h",
    image: "https://images.unsplash.com/photo-1631549916768-4f9e0d4c843e?w=300&h=200&fit=crop",
    lat: -22.5232,
    lng: -44.1042,
  },
  {
    id: "bm-popular",
    name: "Drogaria Popular",
    address: "Av. Joaquim Leite, 100 - Centro",
    city: "Barra Mansa",
    state: "RJ",
    phone: "(24) 3323-0000",
    hours: "7h às 21h",
    image: "https://images.unsplash.com/photo-1576602976047-174e57a47881?w=300&h=200&fit=crop",
    lat: -22.5446,
    lng: -44.1751,
  },
  {
    id: "res-vitoria",
    name: "Farmácia Vitória",
    address: "Rua do Comércio, 50 - Centro",
    city: "Resende",
    state: "RJ",
    phone: "(24) 3355-0000",
    hours: "8h às 20h",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=200&fit=crop",
    lat: -22.4688,
    lng: -44.4469,
  },
  {
    id: "pin-saude-vida",
    name: "Drogaria Saúde & Vida",
    address: "Rua Principal, 300 - Centro",
    city: "Pinheiral",
    state: "RJ",
    phone: "(24) 3356-0000",
    hours: "8h às 19h",
    image: "https://images.unsplash.com/photo-1631549916768-4f9e0d4c843e?w=300&h=200&fit=crop",
    lat: -22.5172,
    lng: -44.0001,
  },
  {
    id: "val-central",
    name: "Farmácia Central",
    address: "Praça da Bandeira, 20 - Centro",
    city: "Valença",
    state: "RJ",
    phone: "(24) 2453-0000",
    hours: "7h30 às 20h",
    image: "https://images.unsplash.com/photo-1576602976047-174e57a47881?w=300&h=200&fit=crop",
    lat: -22.2453,
    lng: -43.7002,
  },
  {
    id: "tr-bem-estar",
    name: "Drogaria Bem Estar",
    address: "Rua Barão do Rio Branco, 88 - Centro",
    city: "Três Rios",
    state: "RJ",
    phone: "(24) 2252-0000",
    hours: "8h às 21h",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=200&fit=crop",
    lat: -22.1168,
    lng: -43.2096,
  },
];

const stateNames: Record<string, string> = {
  AC: "Acre", AL: "Alagoas", AP: "Amapá", AM: "Amazonas", BA: "Bahia",
  CE: "Ceará", DF: "Distrito Federal", ES: "Espírito Santo", GO: "Goiás",
  MA: "Maranhão", MT: "Mato Grosso", MS: "Mato Grosso do Sul", MG: "Minas Gerais",
  PA: "Pará", PB: "Paraíba", PR: "Paraná", PE: "Pernambuco", PI: "Piauí",
  RJ: "Rio de Janeiro", RN: "Rio Grande do Norte", RS: "Rio Grande do Sul",
  RO: "Rondônia", RR: "Roraima", SC: "Santa Catarina", SP: "São Paulo",
  SE: "Sergipe", TO: "Tocantins",
};

const BRAZIL_CENTER: [number, number] = [-14.235, -51.9253];
const BRAZIL_ZOOM = 4;
const BRAZIL_BOUNDS: L.LatLngBoundsExpression = [[5.3, -73.99], [-33.75, -34.79]];

const defaultIcon = L.icon({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const popupMarkup = (pharmacy: Pharmacy) => `
  <div style="width:240px;font-family:inherit;">
    <img
      src="${pharmacy.image}"
      alt="${pharmacy.name}"
      style="width:100%;height:128px;object-fit:cover;border-radius:12px;margin-bottom:12px;"
    />
    <h3 style="margin:0 0 8px 0;font-size:16px;line-height:1.3;font-weight:700;color:hsl(var(--foreground));">
      ${pharmacy.name}
    </h3>
    <div style="display:grid;gap:8px;font-size:13px;color:hsl(var(--muted-foreground));line-height:1.45;">
      <div><strong style="color:hsl(var(--foreground));">Endereço:</strong> ${pharmacy.address}, ${pharmacy.city} - ${pharmacy.state}</div>
      <div><strong style="color:hsl(var(--foreground));">Telefone:</strong> <a href="tel:${pharmacy.phone.replace(/\D/g, "")}" style="color:hsl(var(--primary));text-decoration:none;">${pharmacy.phone}</a></div>
      <div><strong style="color:hsl(var(--foreground));">Horário:</strong> ${pharmacy.hours}</div>
    </div>
  </div>
`;

const getAverageCenter = (items: Pharmacy[]): [number, number] => {
  if (items.length === 0) return BRAZIL_CENTER;
  const avgLat = items.reduce((sum, item) => sum + item.lat, 0) / items.length;
  const avgLng = items.reduce((sum, item) => sum + item.lng, 0) / items.length;
  return [avgLat, avgLng];
};

const getDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const Farmacias = () => {
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [activePharmacyId, setActivePharmacyId] = useState<string | null>(null);
  const [geolocated, setGeolocated] = useState(false);
  const [mapExpanded, setMapExpanded] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const markerRefs = useRef<Record<string, L.Marker>>({});

  const states = useMemo(() => [...new Set(pharmacies.map((p) => p.state))].sort(), []);

  const cities = useMemo(() => {
    const source = selectedState ? pharmacies.filter((p) => p.state === selectedState) : pharmacies;
    return [...new Set(source.map((p) => p.city))].sort();
  }, [selectedState]);

  const filtered = useMemo(() => {
    return pharmacies.filter((p) => {
      if (selectedState && p.state !== selectedState) return false;
      if (selectedCity && p.city !== selectedCity) return false;
      return true;
    });
  }, [selectedState, selectedCity]);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: BRAZIL_CENTER,
      zoom: BRAZIL_ZOOM,
      scrollWheelZoom: false,
      zoomControl: true,
      dragging: false,
      minZoom: 4,
      maxBounds: BRAZIL_BOUNDS,
      maxBoundsViscosity: 1.0,
    });

    // Enable dragging only when zoomed in beyond minimum
    const toggleDragging = () => {
      if (map.getZoom() > BRAZIL_ZOOM) {
        map.dragging.enable();
      } else {
        map.dragging.disable();
        map.setView(BRAZIL_CENTER, BRAZIL_ZOOM);
      }
    };
    map.on("zoomend", toggleDragging);

    // Base layer without labels
    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
    }).addTo(map);

    // Labels-only layer with blue CSS filter
    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png", {
      className: "map-labels-blue",
      pane: "overlayPane",
    }).addTo(map);

    // Fetch Brazil GeoJSON and mask everything outside
    fetch("https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson")
      .then((res) => res.json())
      .then((data) => {
        const brazil = data.features.find(
          (f: any) => f.properties.name === "Brazil" || f.properties["ISO3166-1-Alpha-3"] === "BRA" || f.properties.ADMIN === "Brazil" || f.properties.ISO_A3 === "BRA"
        );
        if (!brazil) return;

        // Create an inverted polygon: big outer ring minus Brazil's shape
        const outerRing: [number, number][] = [
          [-90, -180], [-90, 180], [90, 180], [90, -180], [-90, -180],
        ];

        const brazilCoords = brazil.geometry.type === "MultiPolygon"
          ? brazil.geometry.coordinates
          : [brazil.geometry.coordinates];

        const holes = brazilCoords.flatMap((polygon: number[][][]) =>
          polygon.map((ring: number[][]) =>
            ring.map(([lng, lat]: number[]) => [lat, lng] as [number, number])
          )
        );

        const canvasRenderer = L.canvas();
        L.polygon([outerRing, ...holes], {
          color: "transparent",
          fillColor: "#000000",
          fillOpacity: 0.35,
          interactive: false,
          renderer: canvasRenderer,
        }).addTo(map);
      })
      .catch(() => {});

    mapRef.current = map;
    markersLayerRef.current = L.layerGroup().addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
      markerRefs.current = {};
    };
  }, []);

  // Geolocation: focus on nearest pharmacy on load
  useEffect(() => {
    if (geolocated || !mapRef.current) return;
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const nearest = pharmacies.reduce((closest, pharmacy) => {
          const dist = getDistance(latitude, longitude, pharmacy.lat, pharmacy.lng);
          const closestDist = getDistance(latitude, longitude, closest.lat, closest.lng);
          return dist < closestDist ? pharmacy : closest;
        }, pharmacies[0]);

        if (nearest) {
          setSelectedState(nearest.state);
          setSelectedCity(nearest.city);
          setGeolocated(true);
        }
      },
      () => {},
      { timeout: 5000 }
    );
  }, [geolocated]);

  useEffect(() => {
    const map = mapRef.current;
    const layerGroup = markersLayerRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();
    markerRefs.current = {};

    filtered.forEach((pharmacy) => {
      const marker = L.marker([pharmacy.lat, pharmacy.lng], { icon: defaultIcon })
        .bindPopup(popupMarkup(pharmacy), {
          maxWidth: 280,
          minWidth: 240,
          className: "pharmacy-popup",
        })
        .addTo(layerGroup);

      marker.on("click", () => setActivePharmacyId(pharmacy.id));
      markerRefs.current[pharmacy.id] = marker;
    });

    if (activePharmacyId && markerRefs.current[activePharmacyId]) {
      markerRefs.current[activePharmacyId].openPopup();
    }
  }, [filtered, activePharmacyId]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (activePharmacyId) {
      const pharmacy = filtered.find((item) => item.id === activePharmacyId) ?? pharmacies.find((item) => item.id === activePharmacyId);
      if (!pharmacy) return;
      map.flyTo([pharmacy.lat, pharmacy.lng], 15, { duration: 1.2 });
      window.setTimeout(() => markerRefs.current[pharmacy.id]?.openPopup(), 900);
      return;
    }

    if (selectedCity) {
      map.flyTo(getAverageCenter(filtered), 13, { duration: 1.2 });
      return;
    }

    if (selectedState) {
      map.flyTo(getAverageCenter(filtered), 8, { duration: 1.2 });
      return;
    }

    map.flyTo(BRAZIL_CENTER, BRAZIL_ZOOM, { duration: 1.2 });
  }, [selectedState, selectedCity, activePharmacyId, filtered]);

  const handleStateChange = (value: string) => {
    setActivePharmacyId(null);
    if (value === "all") {
      setSelectedState("");
      setSelectedCity("");
      return;
    }

    setSelectedState(value);
    setSelectedCity("");
  };

  const handleCityChange = (value: string) => {
    setActivePharmacyId(null);
    if (value === "all") {
      setSelectedCity("");
      return;
    }

    setSelectedCity(value);
  };

  const handleCardClick = (pharmacy: Pharmacy) => {
    setActivePharmacyId(pharmacy.id);
  };

  return (
    <>
      <section className="relative overflow-hidden py-24" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 -left-32 w-[400px] h-[400px] rounded-full bg-primary/20 blur-3xl"
          />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="mb-4 text-4xl md:text-6xl font-serif text-primary-foreground">
              Farmácias <span className="text-gradient-gold">parceiras</span>
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-primary-foreground/60 font-light">
              Encontre o Shampoo Piocepse nas melhores farmácias da sua região.
            </p>
          </motion.div>

          <div className="relative z-[1000] mx-auto flex max-w-md flex-col items-center justify-center gap-3 sm:flex-row">
            <Select value={selectedState || "all"} onValueChange={handleStateChange}>
              <SelectTrigger className={`w-full sm:w-48 transition-colors ${selectedState ? "border-accent bg-accent/20 text-primary-foreground [&>span]:font-semibold" : "bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground"}`}>
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent className="z-[9999]">
                <SelectItem value="all">Todos os estados</SelectItem>
                {states.map((state) => (
                <SelectItem key={state} value={state}>
                    {stateNames[state] || state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCity || "all"} onValueChange={handleCityChange}>
              <SelectTrigger className={`w-full sm:w-48 transition-colors ${selectedCity ? "border-accent bg-accent/20 text-primary-foreground [&>span]:font-semibold" : "bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground"}`}>
                <SelectValue placeholder="Cidade" />
              </SelectTrigger>
              <SelectContent className="z-[9999]">
                <SelectItem value="all">Todas as cidades</SelectItem>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      <section className="bg-background pt-6">
        <div className="container mx-auto px-4">
          <div
            className="relative overflow-hidden rounded-xl border border-border shadow-lg transition-[height] duration-300"
            style={{ height: mapExpanded ? "600px" : "280px" }}
          >
            <div ref={mapContainerRef} className="h-full w-full" />
            <button
              type="button"
              onClick={() => {
                setMapExpanded((prev) => {
                  const next = !prev;
                  if (mapRef.current) {
                    if (next) {
                      mapRef.current.scrollWheelZoom.enable();
                    } else {
                      mapRef.current.scrollWheelZoom.disable();
                    }
                    setTimeout(() => mapRef.current?.invalidateSize(), 320);
                  }
                  return next;
                });
              }}
              aria-label={mapExpanded ? "Reduzir mapa" : "Aumentar mapa"}
              className="absolute left-[10px] top-[80px] z-[400] flex h-[30px] w-[30px] items-center justify-center rounded-[4px] border border-[rgba(0,0,0,0.2)] bg-white text-foreground shadow hover:bg-secondary"
            >
              {mapExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
          </div>
          {!mapExpanded && (
            <p className="mt-2 text-center text-xs text-muted-foreground">
              Use o botão <Maximize2 className="inline h-3 w-3" /> para aumentar o mapa e ativar o zoom com o scroll.
            </p>
          )}
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mb-6 flex items-center gap-2 text-muted-foreground">
            <Search className="h-4 w-4" />
            <span className="text-sm">
              {filtered.length} farmácia{filtered.length !== 1 ? "s" : ""} encontrada{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>

          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((pharmacy, index) => (
              <motion.div
                key={pharmacy.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                onClick={() => handleCardClick(pharmacy)}
                className="cursor-pointer overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg"
              >
                <img src={pharmacy.image} alt={pharmacy.name} className="h-36 w-full object-cover" loading="lazy" />
                <div className="p-5">
                  <h3 className="mb-3 text-lg font-semibold text-foreground">{pharmacy.name}</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>
                        {pharmacy.address}, {pharmacy.city} - {pharmacy.state}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 shrink-0 text-primary" />
                      <a
                        href={`tel:${pharmacy.phone.replace(/\D/g, "")}`}
                        className="hover:underline"
                        onClick={(event) => event.stopPropagation()}
                      >
                        {pharmacy.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 shrink-0 text-primary" />
                      {pharmacy.hours}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mx-auto mt-16 max-w-2xl rounded-xl border border-border bg-card p-8 text-center">
            <h3 className="mb-3 font-semibold text-foreground">Sua farmácia quer ser parceira?</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              Entre em contato conosco para saber como incluir o Shampoo Piocepse no catálogo da sua farmácia.
            </p>
            <a href="mailto:contato@piocepse.com.br" className="text-sm font-semibold text-primary hover:underline">
              contato@piocepse.com.br
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Farmacias;
