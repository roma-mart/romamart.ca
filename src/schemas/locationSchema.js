/**
 * Location Schema Builder
 * Converts location data into schema.org LocalBusiness/Place JSON-LD
 *
 * Supports both static data (locations.js) and future API-driven locations
 *
 * @since February 5, 2026
 */

import { safeString } from '../utils/schemaHelpers.js';
import COMPANY_DATA from '../config/company_data.js';
import { parse12hTo24h } from '../utils/dateHelpers.js';

/**
 * Amenities the store actually has. The API returns every amenity row, including
 * value:false entries (Seating, Drive-Through, Delivery...). Publishing those as
 * LocationFeatureSpecification tells search engines the store offers a feature
 * it does not.
 * @param {Array<{name?: string, value?: boolean}>} amenities
 * @returns {Array<{name?: string, value?: boolean}>}
 */
export const activeAmenities = (amenities) =>
  Array.isArray(amenities) ? amenities.filter((a) => a && a.value !== false) : [];

/**
 * Build opening hours specification from location hours data
 * @param {Object} hours - Hours object from location data
 * @returns {Array<Object>|null} Array of OpeningHoursSpecification objects
 */
const buildOpeningHours = (hours) => {
  if (!hours || typeof hours !== 'object') {
    return null;
  }

  const specifications = [];

  // Handle daily hours format (e.g., { Monday: "8:30 AM - 9:00 PM", ... })
  if (hours.daily && typeof hours.daily === 'object') {
    Object.entries(hours.daily).forEach(([day, timeRange]) => {
      if (!timeRange || timeRange === 'Closed' || !timeRange.includes('-')) {
        return;
      }

      const parts = timeRange.split('-').map((t) => t.trim());
      if (parts.length !== 2) return;

      const opens = parse12hTo24h(parts[0]);
      const closes = parse12hTo24h(parts[1]);

      if (opens && closes) {
        specifications.push({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [day],
          opens,
          closes,
        });
      }
    });
  } else if (hours.weekdays && hours.weekends) {
    // Fallback: only runs when hours.daily is not available
    const weekdaysParts = hours.weekdays.split('-').map((t) => t.trim());
    const weekendsParts = hours.weekends.split('-').map((t) => t.trim());

    if (weekdaysParts.length === 2) {
      const opens = parse12hTo24h(weekdaysParts[0]);
      const closes = parse12hTo24h(weekdaysParts[1]);
      if (opens && closes) {
        specifications.push({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens,
          closes,
        });
      }
    }

    if (weekendsParts.length === 2) {
      const opens = parse12hTo24h(weekendsParts[0]);
      const closes = parse12hTo24h(weekendsParts[1]);
      if (opens && closes) {
        specifications.push({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Saturday', 'Sunday'],
          opens,
          closes,
        });
      }
    }
  }

  return specifications.length > 0 ? specifications : null;
};

/**
 * Build a Location schema object as LocalBusiness
 * @param {Object} location - Location object from locations.js or API
 * @param {string} location.id - Unique location identifier
 * @param {string} location.name - Location name
 * @param {string} location.type - Location type (e.g., 'convenience_store')
 * @param {Object} location.address - Address object
 * @param {Object} location.contact - Contact object
 * @param {Object} location.hours - Hours object
 * @param {Object} location.google - Google Maps data
 * @param {Array<string>} location.services - Array of service IDs available at location
 * @param {Array<Object>} location.amenities - Array of amenity objects with name and value
 * @param {Object} options - Optional overrides
 * @returns {Object|null} LocalBusiness schema object
 */
export const buildLocationSchema = (location, _options = {}) => {
  if (!location || typeof location !== 'object') {
    return null;
  }

  const cd = _options.companyData || COMPANY_DATA;
  const name = safeString(location.name);
  if (!name) {
    return null;
  }

  const address = location.address || {};
  const contact = location.contact || {};
  const coords = location.google?.coordinates || {};
  const hours = location.hours || {};
  const id = location.id ? safeString(location.id) : '';

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    ...(id ? { '@id': `${cd.baseUrl}/#location-${id}` } : {}),
    name,
    ...(location.shortName ? { alternateName: safeString(location.shortName) } : {}),
    ...(location.description ? { description: safeString(location.description) } : {}),
    url: `${cd.baseUrl}${cd.endpoints.locations}`,
    telephone: safeString(contact.phone || cd.contact.phone),
    email: safeString(contact.email || cd.contact.email),
    address: {
      '@type': 'PostalAddress',
      streetAddress: safeString(address.street),
      addressLocality: safeString(address.city),
      addressRegion: safeString(address.province),
      postalCode: safeString(address.postalCode),
      addressCountry: address.country || cd.defaults.country,
    },
  };

  // Add geo coordinates if available
  if (coords.lat && coords.lng) {
    schema.geo = {
      '@type': 'GeoCoordinates',
      latitude: coords.lat,
      longitude: coords.lng,
    };
  }

  // Add Google Maps link if available
  if (location.google?.mapLink) {
    schema.hasMap = safeString(location.google.mapLink);
  }

  // Add opening hours
  const openingHours = buildOpeningHours(hours);
  if (openingHours) {
    schema.openingHoursSpecification = openingHours;
  }

  // Add primary photo if available
  if (location.photos?.primary) {
    schema.image = safeString(location.photos.primary);
  }

  // Add logo
  schema.logo = cd.logoUrl;

  // Add amenities from location data (Google-recognized names, API-ready structure)
  const amenities = activeAmenities(location.amenities);
  if (amenities.length > 0) {
    schema.amenityFeature = amenities.map((amenity) => ({
      '@type': 'LocationFeatureSpecification',
      name: safeString(amenity.name),
      value: amenity.value,
    }));
  }

  // Add services available at location (as keywords for now, will link to Service schemas later)
  if (location.services && Array.isArray(location.services) && location.services.length > 0) {
    schema.additionalProperty = location.services.map((serviceId, index) => ({
      '@type': 'PropertyValue',
      name: 'Available Service',
      value: safeString(serviceId),
      propertyID: `service-${index + 1}`,
    }));
  }

  // Add price range if this is headquarters (primary location)
  if (location.isPrimary || location.metadata?.isHeadquarters) {
    schema.priceRange = cd.defaults.priceRange;
  }

  // Add currencies accepted (CAD + crypto, reflecting the in-store Bitcoin ATM/payment)
  schema.currenciesAccepted = [cd.defaults.currency, ...(cd.defaults.cryptoCurrencies || [])].join(', ');

  // Add area served: prefer caller-supplied derivation (API locations set), fall back to SSOT
  schema.areaServed = _options.areaServed || cd.serviceArea;

  // Add aggregate rating if provided via options (fetched from Places API at build time).
  // Explicit null/undefined check (not truthy) so a legitimate reviewCount of 0 (new listings) emits.
  const ar = _options.aggregateRating;
  if (
    ar?.ratingValue !== null &&
    ar?.ratingValue !== undefined &&
    ar?.reviewCount !== null &&
    ar?.reviewCount !== undefined
  ) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: _options.aggregateRating.ratingValue,
      reviewCount: _options.aggregateRating.reviewCount,
      bestRating: 5,
      worstRating: 1,
    };
  }

  // Add brand
  schema.brand = {
    '@type': 'Brand',
    name: cd.dba,
  };

  // Link to parent organization
  schema.parentOrganization = {
    '@id': `${cd.baseUrl}/#organization`,
  };

  return schema;
};

/**
 * Build multiple location schemas as ItemList
 * @param {Array<Object>} locations - Array of location objects
 * @param {Object} options - Optional overrides for all locations
 * @returns {Object|null} ItemList schema with LocalBusiness items
 */
export const buildLocationListSchema = (locations, _options = {}) => {
  if (!locations || !Array.isArray(locations) || locations.length === 0) {
    return null;
  }

  // Derive areaServed from the passed locations set (API-first).
  // Falls back to COMPANY_DATA.serviceArea (SSOT) if no cities can be extracted.
  const cd = _options.companyData || COMPANY_DATA;
  const derivedCities = [...new Set(locations.map((loc) => loc.address?.city).filter(Boolean))];
  const derivedAreaServed =
    derivedCities.length > 0 ? derivedCities.map((name) => ({ '@type': 'City', name })) : cd.serviceArea;

  const locationSchemas = locations
    .map((location) => {
      // Gate the fetched rating to only the location whose placeId was used to fetch it.
      // Prevents one location's rating from being applied to every location in a multi-location list.
      const ratingForLocation =
        _options.aggregateRating?.placeId && _options.aggregateRating.placeId === location.google?.placeId
          ? _options.aggregateRating
          : null;
      return buildLocationSchema(location, {
        ..._options,
        areaServed: derivedAreaServed,
        aggregateRating: ratingForLocation,
      });
    })
    .filter(Boolean);

  if (locationSchemas.length === 0) {
    return null;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    numberOfItems: locationSchemas.length,
    itemListElement: locationSchemas.map((location, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: location,
    })),
  };
};
