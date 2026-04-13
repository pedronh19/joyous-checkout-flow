import { useState, useRef, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Search } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Fix default marker icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

interface Pharmacy {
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

const BRAZIL_CENTER = { lat: -14.235, lng: -51.9253 };
const BRAZIL_ZOOM = 4;

function ChangeView({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 1.2 });
  }, [center, zoom, map]);
  return null;
}

const Farmacias = () => {
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [mapCenter, setMapCenter] = useState<[number, number]>([BRAZIL_CENTER.lat, BRAZIL_CENTER.lng]);
  const [mapZoom, setMapZoom] = useState(BRAZIL_ZOOM);
  const markerRefs = useRef<Record<number, L.Marker>>({});

  const states = useMemo(() => [...new Set(pharmacies.map((p) => p.state))].sort(), []);

  const cities = useMemo(() => {
    if (!selectedState) return [...new Set(pharmacies.map((p) => p.city))].sort();
    return [...new Set(pharmacies.filter((p) => p.state === selectedState).map((p) => p.city))].sort();
  }, [selectedState]);

  const filtered = useMemo(() => {
    return pharmacies.filter((p) => {
      if (selectedState && p.state !== selectedState) return false;
      if (selectedCity && p.city !== selectedCity) return false;
      return true;
    });
  }, [selectedState, selectedCity]);

  const handleStateChange = (value: string) => {
    if (value === "all") {
      setSelectedState("");
      setSelectedCity("");
      setMapCenter([BRAZIL_CENTER.lat, BRAZIL_CENTER.lng]);
      setMapZoom(BRAZIL_ZOOM);
      return;
    }
    setSelectedState(value);
    setSelectedCity("");
    const statePharmacies = pharmacies.filter((p) => p.state === value);
    if (statePharmacies.length > 0) {
      const avgLat = statePharmacies.reduce((s, p) => s + p.lat, 0) / statePharmacies.length;
      const avgLng = statePharmacies.reduce((s, p) => s + p.lng, 0) / statePharmacies.length;
      setMapCenter([avgLat, avgLng]);
      setMapZoom(8);
    }
  };

  const handleCityChange = (value: string) => {
    if (value === "all") {
      setSelectedCity("");
      if (selectedState) {
        handleStateChange(selectedState);
      }
      return;
    }
    setSelectedCity(value);
    const cityPharmacies = pharmacies.filter((p) => p.city === value && (!selectedState || p.state === selectedState));
    if (cityPharmacies.length > 0) {
      const avgLat = cityPharmacies.reduce((s, p) => s + p.lat, 0) / cityPharmacies.length;
      const avgLng = cityPharmacies.reduce((s, p) => s + p.lng, 0) / cityPharmacies.length;
      setMapCenter([avgLat, avgLng]);
      setMapZoom(13);
    }
  };

  const handleCardClick = (pharmacy: Pharmacy, index: number) => {
    setMapCenter([pharmacy.lat, pharmacy.lng]);
    setMapZoom(15);
    setTimeout(() => {
      const marker = markerRefs.current[index];
      if (marker) marker.openPopup();
    }, 1300);
  };

  return (
    <>
      <section className="py-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Farmácias parceiras</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Encontre o Shampoo Piocepse nas melhores farmácias da sua região.
            </p>
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-md mx-auto mb-8">
            <Select value={selectedState || "all"} onValueChange={handleStateChange}>
              <SelectTrigger className="w-full sm:w-48 bg-card">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os estados</SelectItem>
                {states.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCity || "all"} onValueChange={handleCityChange}>
              <SelectTrigger className="w-full sm:w-48 bg-card">
                <SelectValue placeholder="Cidade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as cidades</SelectItem>
                {cities.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="container mx-auto px-4">
          <div className="rounded-xl overflow-hidden border border-border shadow-lg" style={{ height: "450px" }}>
            <MapContainer
              center={mapCenter}
              zoom={mapZoom}
              style={{ height: "100%", width: "100%" }}
              scrollWheelZoom
            >
              <ChangeView center={mapCenter} zoom={mapZoom} />
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {filtered.map((p, i) => (
                <Marker
                  key={`${p.name}-${i}`}
                  position={[p.lat, p.lng]}
                  ref={(ref) => {
                    if (ref) markerRefs.current[i] = ref;
                  }}
                >
                  <Popup maxWidth={280} minWidth={240}>
                    <div className="font-sans">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-32 object-cover rounded-lg mb-3"
                        loading="lazy"
                      />
                      <h3 className="font-bold text-base mb-1" style={{ color: "hsl(var(--foreground))" }}>
                        {p.name}
                      </h3>
                      <div className="space-y-1 text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>
                        <div className="flex items-start gap-2">
                          <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: "hsl(var(--primary))" }} />
                          <span>{p.address}, {p.city} - {p.state}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: "hsl(var(--primary))" }} />
                          <a href={`tel:${p.phone.replace(/\D/g, "")}`} className="hover:underline">
                            {p.phone}
                          </a>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 shrink-0" style={{ color: "hsl(var(--primary))" }} />
                          <span>{p.hours}</span>
                        </div>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 mb-6 text-muted-foreground">
            <Search className="w-4 h-4" />
            <span className="text-sm">{filtered.length} farmácia{filtered.length !== 1 ? "s" : ""} encontrada{filtered.length !== 1 ? "s" : ""}</span>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {filtered.map((p, i) => (
              <motion.div
                key={`${p.name}-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                onClick={() => handleCardClick(p, i)}
                className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              >
                <img src={p.image} alt={p.name} className="w-full h-36 object-cover" loading="lazy" />
                <div className="p-5">
                  <h3 className="font-semibold text-foreground mb-3 text-lg">{p.name}</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{p.address}, {p.city} - {p.state}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-primary shrink-0" />
                      <a href={`tel:${p.phone.replace(/\D/g, "")}`} className="hover:underline" onClick={(e) => e.stopPropagation()}>
                        {p.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary shrink-0" /> {p.hours}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto mt-16 text-center bg-card rounded-xl border border-border p-8">
            <h3 className="font-semibold text-foreground mb-3">Sua farmácia quer ser parceira?</h3>
            <p className="text-sm text-muted-foreground mb-4">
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
