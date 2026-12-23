import { describe, it, expect } from 'vitest';
import { activeAmenities, buildLocationSchema } from '../../schemas/locationSchema';
import { LOCATIONS } from '../../data/locations';

describe('activeAmenities', () => {
  it('drops amenities with value: false', () => {
    const amenities = [
      { name: 'Parking', value: true },
      { name: 'Seating', value: false },
      { name: 'Drive-Through', value: false },
      { name: 'Free Wi-Fi', value: true },
    ];
    expect(activeAmenities(amenities).map((a) => a.name)).toEqual(['Parking', 'Free Wi-Fi']);
  });

  it('handles missing or non-array input', () => {
    expect(activeAmenities(undefined)).toEqual([]);
    expect(activeAmenities(null)).toEqual([]);
  });
});

describe('buildLocationSchema amenityFeature', () => {
  it('publishes only amenities the store has', () => {
    const location = {
      ...LOCATIONS[0],
      amenities: [
        { name: 'Parking', value: true },
        { name: 'Drive-Through', value: false },
      ],
    };
    const schema = buildLocationSchema(location);
    expect(schema.amenityFeature.map((a) => a.name)).toEqual(['Parking']);
  });
});
