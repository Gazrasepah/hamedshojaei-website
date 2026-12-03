/* Real catalogue data copied from 12gobiking.nl on 1 Dec 2026 (prices, specs, images).
   Images are loaded from 12GO's own media server. */
window.IMG = 'https://www.12gobiking.nl/m/catalog/product/';
window.MEDIA = 'https://www.12gobiking.nl/m/wysiwyg/';

window.EBIKES = [
  { id: 'gazelle-grenoble-c8-hmb', brand: 'Gazelle', model: 'Grenoble C8 HMB 2027', price: 2999.99, list: 3399.99, img: 'g/r/grenoble-c8-hmb_4_.jpg', alt: 'g/r/grenoble-c8-hmb_1_.jpg', rating: 4.7, reviews: 2, type: 'stad', motor: 'Bosch Active Line Plus', nm: 60, gears: 'Nexus 8', drive: 'ketting', range: '60–150 km', stock: true, deal: 'bf', href: 'gazelle-grenoble-c8-hmb.html' },
  { id: 'koga-evia-pt-pro', brand: 'KOGA', model: 'Evia PT Pro', price: 2999.99, list: 4924, img: 'k/o/koga_evia_pro_pro_2025_4_.jpg', rating: 5, reviews: 2, type: 'stad', motor: 'Bosch Performance Line', nm: 75, gears: 'Enviolo', drive: 'riem', range: '75–150 km', stock: true, deal: 'bf' },
  { id: 'batavus-altura-e-go-power-pro', brand: 'Batavus', model: 'Altura E-go Power Pro 2027', price: 2379, list: 3374, img: 'b/a/batavus_altura_e-go_power_pro_zwart_zijaanzicht.png', rating: 4.5, reviews: 14, type: 'stad', motor: 'Bosch Performance Line', nm: 75, gears: 'Nexus 5', drive: 'ketting', range: '60–120 km', stock: true, deal: 'opkoop' },
  { id: 'riese-muller-nevo5-silent-core', brand: 'Riese & Müller', model: 'Nevo5 Silent Core', price: 3599.99, list: 4379, img: 'r/i/riese_m_ller_nevo5_silent_core_grijs_purion_200.png', rating: 4.8, reviews: 4, type: 'stad', motor: 'Bosch Performance Line', nm: 75, gears: 'Nexus 5', drive: 'riem', range: '60–120 km', stock: true, deal: 'award' },
  { id: 'koga-e-f3-6-0', brand: 'KOGA', model: 'E-F3 6.0 2027', price: 2899.99, list: 4124, img: 'k/o/koga_e-f3_6_1_.png', rating: 4.6, reviews: 6, type: 'sport', motor: 'Bosch Performance Line SX', nm: 60, gears: 'Enviolo City', drive: 'riem', range: '60–120 km', stock: true, deal: 'bf' },
  { id: 'sparta-c-grid-energy-smart', brand: 'Sparta', model: 'C-Grid Energy Smart 2027', price: 2199.99, list: 3074, img: 's/p/sparta_c-grid_energy_smart_grijs_zijkant.jpg', rating: 4.6, reviews: 27, type: 'stad', motor: 'Bosch Active Line Plus', nm: 50, gears: 'Nexus 7', drive: 'ketting', range: '45–120 km', stock: true, deal: 'bf' },
  { id: 'batavus-finez-e-go-power-exclusive-smart', brand: 'Batavus', model: 'Finez E-go Power Exclusive Smart', price: 3099.99, list: 4124, img: 'b/a/batavus_finez_e-go_power_exclusive_smart_zwart_dames_zijkant.png', rating: 4.7, reviews: 26, type: 'stad', motor: 'Bosch Active Line Plus', nm: 50, gears: 'Nexus 8', drive: 'riem', range: '75–150 km', stock: true, deal: 'bf' },
  { id: 'stevens-e-4x-tour', brand: 'STEVENS', model: 'E-4X Tour', price: 1999.99, list: 3199.99, img: 's/t/stevens_e-4x_tour_heren_lichtgrijs.png', rating: 4.5, reviews: 4, type: 'sport', motor: 'Bosch Active Line Plus', nm: 50, gears: 'Shimano CUES', drive: 'ketting', range: '', stock: true, deal: 'bf' },
  { id: 'superior-eway-6-2', brand: 'Superior', model: 'eWAY 6.2', price: 2699.99, list: 3249.99, img: 's/u/superior_eway_6.2_blauw.jpg', rating: 0, reviews: 0, type: 'transport', motor: 'Bosch Active Line Plus', nm: 50, gears: 'Nexus 7', drive: 'ketting', range: '60–120 km', stock: true, deal: null },
  { id: 'batavus-finez-e-go-power-smart', brand: 'Batavus', model: 'Finez E-go Power Smart', price: 2799.99, list: 3924, img: 'b/a/batavus_finez_e-go_power_smart_dames_zwart.png', rating: 4.6, reviews: 13, type: 'stad', motor: 'Bosch Active Line Plus', nm: 50, gears: 'Nexus 8', drive: 'ketting', range: '45–120 km', stock: true, deal: 'bf' },
  { id: 'batavus-altura-e-go-smart', brand: 'Batavus', model: 'Altura E-go Smart 2027', price: 1699.99, list: 2424, img: 'b/a/batavus_altura_e-go_dames_zwart_1_1.png', rating: 4, reviews: 1, type: 'stad', motor: 'Bosch Active Line', nm: 40, gears: 'Nexus 7', drive: 'ketting', range: '45–75 km', stock: true, deal: 'bf' },
  { id: 'superior-eway-6-1', brand: 'Superior', model: 'eWAY 6.1', price: 2699.99, list: 3249.99, img: 's/u/superior_eway_6.1.jpg', rating: 5, reviews: 1, type: 'transport', motor: 'Bosch Active Line Plus', nm: 50, gears: 'Nexus 7', drive: 'ketting', range: '60–120 km', stock: true, deal: null },
  { id: 'batavus-altura-e-go-power', brand: 'Batavus', model: 'Altura E-go Power 2027', price: 1999.99, list: 2974, img: 'b/a/batavus_altura_e-go_power_damesfiets_zwart_zijaanzicht.png', rating: 4.4, reviews: 8, type: 'stad', motor: 'Bosch Active Line', nm: 40, gears: 'Nexus 7', drive: 'ketting', range: '', stock: false, deal: 'bf' }
];

window.HOME_DEALS = [
  { brand: 'Gazelle', model: 'Grenoble C8 HMB 2027', price: 2999.99, list: 3399.99, img: 'g/r/grenoble-c8-hmb_4_.jpg', rating: 4.7, reviews: 2, href: 'gazelle-grenoble-c8-hmb.html', cat: { nl: 'E-bike', en: 'E-bike' } },
  { brand: 'KOGA', model: 'Evia PT Pro', price: 2999.99, list: 4924, img: 'k/o/koga_evia_pro_pro_2025_4_.jpg', rating: 5, reviews: 2, cat: { nl: 'E-bike', en: 'E-bike' } },
  { brand: 'STEVENS', model: 'Izoard 105 2026', price: 1499.99, list: 2439, img: 's/t/stevens-izoard-105-2026_5_.jpg', rating: 0, reviews: 0, cat: { nl: 'Racefiets', en: 'Road bike' } },
  { brand: 'Garmin', model: 'Forerunner 970', price: 569.99, list: 749.99, img: 'f/o/forerunner_970_8_.png', rating: 4.7, reviews: 3, cat: { nl: 'Sporthorloge', en: 'Sports watch' } },
  { brand: 'AGU', model: 'Original Essential regenpak', price: 79.99, list: 135, img: 'o/r/original_regenpak_zwart.jpg', rating: 4.5, reviews: 39, cat: { nl: 'Regenkleding', en: 'Rainwear' } }
];
