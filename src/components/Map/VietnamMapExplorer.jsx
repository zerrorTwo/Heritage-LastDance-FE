"use client";

import { useState, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import VietnamMap from "./VietnamMap";
import { provinceCenters } from "~/data/provinceCenters";
import { vietnamEventsMockData } from "~/data/vietnamEventsMockData";
import { MapPin, Calendar, ChevronRight } from "lucide-react";

function findNearestProvince(lat, lng) {
  let nearest = null;
  let minDist = Infinity;
  for (const [name, center] of Object.entries(provinceCenters)) {
    const dlat = lat - center.lat;
    const dlng = lng - center.lng;
    const dist = dlat * dlat + dlng * dlng;
    if (dist < minDist) {
      minDist = dist;
      nearest = name;
    }
  }
  return nearest;
}

const VietnamMapExplorer = () => {
  const { t } = useTranslation();
  const [clickedLatLng, setClickedLatLng] = useState(null);
  const [selectedProvince, setSelectedProvince] = useState(null);

  const provinceEvents = useMemo(() => {
    if (!selectedProvince) return [];
    return vietnamEventsMockData.filter(
      (e) => e.province === selectedProvince,
    );
  }, [selectedProvince]);

  const handleMapClick = useCallback((latlng) => {
    const { lat, lng } = latlng;
    const province = findNearestProvince(lat, lng);
    setSelectedProvince(province);
    const center = provinceCenters[province];
    if (center) {
      setClickedLatLng({ lat: center.lat, lng: center.lng });
    }
  }, []);

  const handleProvinceSelect = useCallback((provinceName) => {
    setSelectedProvince(provinceName);
    const center = provinceCenters[provinceName];
    if (center) {
      setClickedLatLng({ lat: center.lat, lng: center.lng });
    }
  }, []);

  return (
    <div className="w-full h-full flex flex-col relative z-0">
      {/* Header */}
      <div className="relative z-10 p-4 shrink-0">
        <div className="bg-gradient-to-r from-gold/10 to-amber-100/10 dark:from-gold/5 dark:to-amber-950/10 rounded-2xl p-4 border border-gold/20 dark:border-gold/10 pointer-events-auto shadow-sm">
          <h2 className="text-lg sm:text-2xl font-bold text-foreground dark:text-white">
            {t("explore.mapTitle")}
          </h2>
        </div>
      </div>

      {/* Main content: map + info panel */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 gap-0 px-4 pb-4">
        {/* Map — 40% */}
        <div className="w-full lg:w-2/5 h-[50vh] lg:h-full min-h-0 relative z-0 rounded-lg overflow-hidden shadow-lg">
          <VietnamMap
            selectedProvince={selectedProvince}
            onProvinceSelect={handleProvinceSelect}
            onMapClick={handleMapClick}
            focusLatLng={clickedLatLng}
          />
        </div>

        {/* Province info panel — 60% */}
        <div className="w-full lg:w-3/5 lg:h-full overflow-y-auto bg-muted/10 dark:bg-slate-950/50 border-t lg:border-t-0 lg:border-l border-border/20 dark:border-amber-950/20 rounded-r-lg">
          {selectedProvince ? (
            <div className="p-4 lg:p-6">
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin size={18} className="text-gold" />
                  <h3 className="text-xl font-bold text-foreground dark:text-white">
                    {selectedProvince}
                  </h3>
                </div>
                <p className="text-sm text-text3/60 dark:text-text3/50">
                  {t("explore.eventsCount", { count: provinceEvents.length })}
                </p>
              </div>

              {provinceEvents.length > 0 ? (
                <div className="space-y-2">
                  {provinceEvents.map((event) => (
                    <div
                      key={event.id}
                      className="group flex items-start gap-3 p-3 rounded-xl bg-background/60 dark:bg-slate-900/60 border border-border/30 dark:border-amber-950/20 hover:border-gold/40 dark:hover:border-amber-500/30 transition-all cursor-pointer hover:shadow-md"
                      onClick={() => {
                        const latlng = { lat: event.lat, lng: event.lng };
                        setClickedLatLng(latlng);
                      }}
                    >
                      <span className="text-2xl shrink-0 mt-0.5">
                        {event.icon}
                      </span>
                      <div className="flex-1 min-w-0">
                        <span className="text-[11px] px-2 py-0.5 rounded bg-gold/10 text-gold dark:text-amber-300 font-semibold">
                          {event.category}
                        </span>
                        <h4 className="text-sm font-bold text-foreground dark:text-white mt-1.5 leading-snug line-clamp-2">
                          {event.title}
                        </h4>
                        <p className="text-xs text-text3/60 dark:text-text3/50 mt-1 line-clamp-2">
                          {event.description}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-[10px] text-text3/40 font-mono">
                          <span className="flex items-center gap-1">
                            <Calendar size={10} />
                            {event.year}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={10} />
                            {event.province}
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        size={16}
                        className="shrink-0 mt-1 text-text3/20 group-hover:text-gold/50 transition-colors"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-text3/40">
                  <p className="text-sm">{t("explore.noEvents")}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-text3/30">
              <div className="text-center p-8">
                <MapPin size={40} className="mx-auto mb-3 opacity-30" />
                <p className="text-sm">{t("explore.selectProvince")}</p>
                <p className="text-xs mt-1">{t("explore.selectProvinceHint")}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VietnamMapExplorer;
