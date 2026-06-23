// src/data/serviceImages.js
// ✅ Ye file Services.jsx aur ServiceDetail.jsx dono use karenge

export const SERVICE_IMAGES = {
  'acp-elevation': '/images/services/acp-elevation.jpg',
  'outdoor-advertising': '/images/services/outdoor-advertising.jpg',
  'transit-media': '/images/services/transit-media.jpg',
  'signage-work': '/images/services/signage-work.jpg',
  'printing-solutions': '/images/services/printing-solutions.jpg',
  'newspaper-advertising': '/images/services/newspaper-advertising.jpg',
  'radio-ads': '/images/services/radio-ads.jpg',
  'electronic-media': '/images/services/electronic-media.jpg',
  'airport-branding': '/images/services/airport-branding.jpg',
  'mall-branding': '/images/services/mall-branding.jpg',
  'event-management': '/images/services/event-management.jpg',
  'digital-marketing': '/images/services/digital-marketing.jpg',
  'customize-work': '/images/services/customize-work.jpg',
};

// ✅ Helper function - service ki image return karta hai
export const getServiceImage = (serviceId) => {
  return SERVICE_IMAGES[serviceId] || '/images/services/default.jpg';
};