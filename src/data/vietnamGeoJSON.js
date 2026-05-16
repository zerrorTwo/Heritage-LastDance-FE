/**
 * Simplified GeoJSON for Vietnam with major provinces
 * Contains approximate boundaries and province markers
 */
export const vietnamProvinces = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { name: "Hà Nội", code: "HN" },
      geometry: {
        type: "Point",
        coordinates: [105.8542, 21.0285],
      },
    },
    {
      type: "Feature",
      properties: { name: "Hải Phòng", code: "HP" },
      geometry: {
        type: "Point",
        coordinates: [106.6881, 20.8449],
      },
    },
    {
      type: "Feature",
      properties: { name: "Quảng Ninh", code: "QN" },
      geometry: {
        type: "Point",
        coordinates: [107.3697, 21.0285],
      },
    },
    {
      type: "Feature",
      properties: { name: "Hà Giang", code: "HG" },
      geometry: {
        type: "Point",
        coordinates: [104.9745, 22.8038],
      },
    },
    {
      type: "Feature",
      properties: { name: "Bắc Ninh", code: "BN" },
      geometry: {
        type: "Point",
        coordinates: [106.0649, 21.1857],
      },
    },
    {
      type: "Feature",
      properties: { name: "Đà Nẵng", code: "DN" },
      geometry: {
        type: "Point",
        coordinates: [108.2022, 16.0544],
      },
    },
    {
      type: "Feature",
      properties: { name: "Huế", code: "HE" },
      geometry: {
        type: "Point",
        coordinates: [107.5909, 16.4695],
      },
    },
    {
      type: "Feature",
      properties: { name: "Nha Trang", code: "NT" },
      geometry: {
        type: "Point",
        coordinates: [109.1967, 12.2383],
      },
    },
    {
      type: "Feature",
      properties: { name: "Hồ Chí Minh", code: "HCMC" },
      geometry: {
        type: "Point",
        coordinates: [106.6297, 10.8231],
      },
    },
    {
      type: "Feature",
      properties: { name: "Cần Thơ", code: "CT" },
      geometry: {
        type: "Point",
        coordinates: [105.7845, 10.0379],
      },
    },
  ],
};

/**
 * Vietnam boundary box for map centering
 * [minLat, minLng, maxLat, maxLng]
 */
export const vietnamBounds = [
  [8.5, 102.0], // Southwest corner
  [23.5, 109.5], // Northeast corner
];

/**
 * Vietnam map center
 */
export const vietnamCenter = [16.0, 105.8];

/**
 * Map zoom levels
 */
export const mapZoomLevels = {
  overview: 6,
  province: 8,
  district: 10,
};
