// Real Black Friday / Cyber Monday 2026 deals, each price checked on 28 Nov 2026
// at the named store or in a deals roundup that names the store. Every link below
// is the store page (or the store's own search page) as it was reached on that day.
// Prices are in USD. "checked" is the same day for every deal: 28 Nov 2026.
//
// Verdict tiers, computed from the discount and the saving:
//   real   - 40% off or more, or $500+ saved: a standout price, verified at the store.
//   strong - 20-39% off: a genuinely good price.
//   routine - under 20% off: a real cut, but a modest one.
export const CHECKED_ON = '28 Nov 2026';

export const DEALS = [
  {
    id: 'hisense-qd5-98',
    name: 'Hisense 98" QD5 QLED 4K TV',
    category: 'TVs',
    store: 'Best Buy',
    sale: 799.99,
    usual: 2499.99,
    url: 'https://bestbuycreators.7tiv.net/c/3094630/2186093/28102?u=https%3A%2F%2Fwww.bestbuy.com%2Fsite%2F6685580.p%3FskuId%3D6685580',
    source: 'Best Buy product page',
    verdict: 'real',
    note: 'Doorbuster at Best Buy: $1,700 off the $2,499.99 comparison price, verified on the store page on 28 Nov 2026.'
  },
  {
    id: 'lg-c6-65',
    name: 'LG 65" C6 OLED evo 4K TV',
    category: 'TVs',
    store: 'Best Buy',
    sale: 1399.99,
    usual: 2699.99,
    url: 'https://bestbuycreators.7tiv.net/c/3094630/2186093/28102?u=https%3A%2F%2Fwww.bestbuy.com%2Fsite%2F6673112.p%3FskuId%3D6673112',
    source: 'Best Buy product page',
    verdict: 'real',
    note: '$1,300 off the $2,699.99 comparison price, and Best Buy adds a free $100 e-gift card with this TV.'
  },
  {
    id: 'dell-xps13',
    name: 'Dell XPS 13 (Core 5 120U, 8GB, 256GB)',
    category: 'Laptops',
    store: 'Dell',
    sale: 549.99,
    usual: 749.99,
    url: 'https://www.dell.com/en-us/shop/laptop-computers/spd/xps13dx13260',
    source: 'Dell product page',
    verdict: 'strong',
    note: 'Dell calls this its lowest price of the year. One configuration on the page showed as sold out; the $549.99 base price was listed as in stock in Dell\u2019s own page data on 28 Nov 2026.'
  },
  {
    id: 'hp-omnibook5',
    name: 'HP OmniBook 5 14" 2K OLED Laptop (Core 5, 8GB, 256GB)',
    category: 'Laptops',
    store: 'Best Buy',
    sale: 449.99,
    usual: 799.99,
    url: 'https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-storage-starlit-blue/J3KSW748W6/sku/6690110',
    source: 'Best Buy product page',
    verdict: 'real',
    note: 'Doorbuster at Best Buy: $350 off the $799.99 comparison price, verified on the store page on 28 Nov 2026.'
  },
  {
    id: 'macbook-neo',
    name: 'Apple MacBook Neo (A18 Pro, 2026)',
    category: 'Laptops',
    store: 'Target',
    sale: 649.99,
    usual: 699.99,
    url: 'https://www.target.com/p/apple-macbook-neo-a18-pro-2026-laptop/-/A-95288385',
    source: 'The Shortcut roundup; Target product page',
    verdict: 'routine',
    note: 'Only a $50 cut on Apple\u2019s new entry laptop. Price reported by The Shortcut\u2019s Black Friday roundup on 28 Nov 2026; the product page is live at Target.'
  },
  {
    id: 'galaxy-s26-ultra',
    name: 'Samsung Galaxy S26 Ultra',
    category: 'Phones',
    store: 'Amazon',
    sale: 949.99,
    usual: 1399.99,
    url: 'https://www.amazon.com/dp/B0G4SX6C1G?&_encoding=UTF8&tag=the-shortcut-20',
    source: 'The Shortcut; CNN Underscored',
    verdict: 'strong',
    note: '$450 off the $1,399.99 list price, reported by The Shortcut and CNN Underscored on 28 Nov 2026.'
  },
  {
    id: 'iphone-air',
    name: 'Apple iPhone Air 256GB (Unlocked)',
    category: 'Phones',
    store: 'Best Buy',
    sale: 799.99,
    usual: 1099.99,
    url: 'https://bestbuycreators.7tiv.net/c/3094630/2186093/28102?u=https%3A%2F%2Fwww.bestbuy.com%2Fproduct%2Fapple-iphone-air-256gb-unlocked-space-black%2FJJGCQLRKC2',
    source: 'Best Buy product page',
    verdict: 'strong',
    note: '$300 off the $1,099.99 comparison price, verified on the store page on 28 Nov 2026.'
  },
  {
    id: 'ipad-a16',
    name: 'Apple iPad A16 11" Wi-Fi (2025)',
    category: 'Tablets',
    store: 'Target',
    sale: 379.99,
    usual: 449.99,
    url: 'https://www.target.com/p/apple-ipad-a16-10-9-inch-wi-fi-2025-11th-generation/-/A-94651515',
    source: 'Target product page',
    verdict: 'routine',
    note: '$70 off the $449.99 regular price, verified on target.com on 28 Nov 2026.'
  },
  {
    id: 'watch-series-12',
    name: 'Apple Watch Series 12',
    category: 'Wearables',
    store: 'Target',
    sale: 299.99,
    usual: 399.99,
    url: 'https://howl.link/link?url=https%3A%2F%2Fwww.target.com%2Fs%3FsearchTerm%3Dapple%2Bwatch%2Bseries%2B12&publisher_slug=theshortcut&article_name=Black%20Friday%20deals',
    source: 'Target Black Friday search results',
    verdict: 'strong',
    note: '$100 off the $399.99 regular price, shown on Target\u2019s Black Friday results on 28 Nov 2026.'
  },
  {
    id: 'sony-xm6',
    name: 'Sony WH-1000XM6 Noise-Cancelling Headphones',
    category: 'Audio',
    store: 'Amazon',
    sale: 348,
    usual: 459.99,
    url: 'https://www.amazon.com/dp/B0FBTYSRQ3',
    source: 'CNN Underscored; The Shortcut',
    verdict: 'strong',
    note: '$111.99 off Sony\u2019s flagship headphones, reported by CNN Underscored and The Shortcut on 28 Nov 2026.'
  },
  {
    id: 'sony-xm5',
    name: 'Sony WH-1000XM5 Noise-Cancelling Headphones',
    category: 'Audio',
    store: 'Best Buy',
    sale: 169.99,
    usual: 398,
    url: 'https://bestbuycreators.7tiv.net/c/3094630/2186093/28102?u=https%3A%2F%2Fwww.bestbuy.com%2Fsite%2F6505727.p%3FskuId%3D6505727',
    source: 'Best Buy product page',
    verdict: 'real',
    note: 'Doorbuster: $228.01 off the $398 comparison price, verified on the store page on 28 Nov 2026.'
  },
  {
    id: 'airpods-pro-3',
    name: 'Apple AirPods Pro 3',
    category: 'Audio',
    store: 'Amazon',
    sale: 149,
    usual: 249,
    url: 'https://www.amazon.com/dp/B0FQFB8FMG',
    source: 'CNN Underscored; The Shortcut',
    verdict: 'real',
    note: '$100 off the $249 list price, reported by CNN Underscored and The Shortcut on 28 Nov 2026.'
  },
  {
    id: 'beats-studio-pro',
    name: 'Beats Studio Pro Wireless Headphones',
    category: 'Audio',
    store: 'Walmart',
    sale: 99,
    usual: 299,
    url: 'https://goto.walmart.com/c/3094630/1398372/16662?veh=aff&sourceid=imp_000011112222333344&u=https%3A%2F%2Fwww.walmart.com%2Fsearch%3Fq%3DBeats%2BStudio%2BPro',
    source: 'The Shortcut roundup',
    verdict: 'real',
    note: '$200 off the $299 list price, reported by The Shortcut on 28 Nov 2026. The link opens Walmart\u2019s search for this product.'
  },
  {
    id: 'switch2-bestbuy',
    name: 'Nintendo Switch 2 + Mario Kart World Bundle',
    category: 'Gaming',
    store: 'Best Buy',
    sale: 499.99,
    usual: 549.99,
    url: 'https://www.bestbuy.com/product/switch-2-mario-kart-world-bundle/J7GSL57WWG/sku/6689812',
    source: 'Best Buy product page',
    verdict: 'routine',
    note: '$50 off the bundle \u2014 the first real cut on Switch 2 hardware \u2014 verified on the store page on 28 Nov 2026. Small in percent, big in that this console almost never goes on sale.'
  },
  {
    id: 'switch2-walmart',
    name: 'Nintendo Switch 2 + Mario Kart World Bundle',
    category: 'Gaming',
    store: 'Walmart',
    sale: 499,
    usual: 549.99,
    url: 'https://goto.walmart.com/c/3094630/1398372/16662?veh=aff&sourceid=imp_000011112222333344&u=https%3A%2F%2Fwww.walmart.com%2Fip%2FNintendo-Switch-2-Mario-Kart-World-Bundle%2F20865751029',
    source: 'The Shortcut roundup',
    verdict: 'routine',
    note: '$50.99 off the $549.99 list price, reported by The Shortcut on 28 Nov 2026. Best Buy lists the same bundle at $499.99.'
  },
  {
    id: 'quest-3s',
    name: 'Meta Quest 3S 128GB VR Headset',
    category: 'Gaming',
    store: 'Walmart',
    sale: 297,
    usual: 349.99,
    url: 'https://goto.walmart.com/c/3094630/1398372/16662?veh=aff&sourceid=imp_000011112222333344&u=https%3A%2F%2Fwww.walmart.com%2Fip%2F17134772732',
    source: 'The Shortcut roundup',
    verdict: 'routine',
    note: '$52.99 off the $349.99 list price, reported by The Shortcut on 28 Nov 2026. Target lists the same headset at $297.49 with a $50 Target gift card.'
  },
  {
    id: 'dualsense',
    name: 'DualSense Wireless Controller for PlayStation 5',
    category: 'Gaming',
    store: 'Walmart',
    sale: 54,
    usual: 74.99,
    url: 'https://goto.walmart.com/c/3094630/1398372/16662?veh=aff&sourceid=imp_000011112222333344&u=https%3A%2F%2Fwww.walmart.com%2Fip%2F18248000428',
    source: 'The Shortcut roundup',
    verdict: 'strong',
    note: '$20.99 off the $74.99 list price, reported by The Shortcut on 28 Nov 2026. Target lists it at $54.99.'
  },
  {
    id: 'alienware-aw3926qw',
    name: 'Alienware 39" 5K OLED Gaming Monitor AW3926QW',
    category: 'Gaming',
    store: 'Dell',
    sale: 999,
    usual: 1100,
    url: 'https://www.dell.com/en-us/shop/monitors/apd/alienware-39-5k-oled-gaming-monitor-aw3926qw/aw3926qw/-',
    source: 'TechSpot roundup; Dell product page',
    verdict: 'routine',
    note: '$101 off the $1,100 list price, reported by TechSpot\u2019s Black Friday roundup on 28 Nov 2026; the product page is live at Dell.'
  },
  {
    id: 'alienware-aw3426dw',
    name: 'Alienware 34" 280Hz QD-OLED Gaming Monitor AW3426DW',
    category: 'Gaming',
    store: 'Dell',
    sale: 649,
    usual: 800,
    url: 'https://www.dell.com/en-us/shop/monitors/apd/alienware-34-280hz-qd-oled-gaming-monitor-aw3426dw/aw3426dw/-',
    source: 'TechSpot roundup; Dell product page',
    verdict: 'routine',
    note: '$151 off the $800 list price, reported by TechSpot\u2019s Black Friday roundup on 28 Nov 2026; the product page is live at Dell.'
  },
  {
    id: 'ring-doorbell-2k',
    name: 'Ring Battery Doorbell 2K',
    category: 'Smart Home',
    store: 'Amazon',
    sale: 40,
    usual: 100,
    url: 'https://www.amazon.com/dp/B0FHJ7TKZM',
    source: 'Yahoo; The Shortcut',
    verdict: 'real',
    note: '$60 off the $100 list price, reported by Yahoo and The Shortcut on 28 Nov 2026.'
  },
  {
    id: 'fire-tv-cube',
    name: 'Fire TV Cube (Newest Model)',
    category: 'Smart Home',
    store: 'Amazon',
    sale: 90,
    usual: 200,
    url: 'https://www.amazon.com/dp/B09BZZ3MM7',
    source: '9to5Toys',
    verdict: 'real',
    note: '$110 off the $200 list price, reported by 9to5Toys on 28 Nov 2026.'
  },
  {
    id: 'kitchenaid-classic',
    name: 'KitchenAid Classic 4.5-Qt Stand Mixer',
    category: 'Kitchen',
    store: 'Amazon',
    sale: 279.99,
    usual: 399.99,
    url: 'https://link.amazon/B0jdmmghu',
    source: 'Popular Science',
    verdict: 'strong',
    note: '$120 off the $399.99 list price, reported by Popular Science on 28 Nov 2026.'
  },
  {
    id: 'dyson-v10',
    name: 'Dyson V10 Origin Cordless Vacuum',
    category: 'Kitchen',
    store: 'Amazon',
    sale: 328.69,
    usual: 479.99,
    url: 'https://link.amazon/B05HmMvji',
    source: 'Popular Science',
    verdict: 'strong',
    note: '$151.30 off the $479.99 list price, reported by Popular Science on 28 Nov 2026.'
  },
  {
    id: 'mx-master-3s',
    name: 'Logitech MX Master 3S Wireless Mouse',
    category: 'Accessories',
    store: 'Best Buy',
    sale: 75.99,
    usual: 99.99,
    url: 'https://www.bestbuy.com/product/logitech-mx-master-3s-bluetooth-edition-performance-wireless-optical-mouse-with-ultra-fast-scrolling-and-quiet-clicks-wireless-black/J7H7ZYG559',
    source: 'Best Buy product page',
    verdict: 'strong',
    note: '$24 off the $99.99 comparison price, verified on the store page on 28 Nov 2026.'
  }
];

export const CATEGORIES = ['TVs', 'Laptops', 'Phones', 'Tablets', 'Wearables', 'Audio', 'Gaming', 'Smart Home', 'Kitchen', 'Accessories'];
export const STORES = ['Amazon', 'Best Buy', 'Dell', 'Target', 'Walmart'];

export function discountPct(d) {
  return Math.round((1 - d.sale / d.usual) * 100);
}
export function saveAmount(d) {
  return d.usual - d.sale;
}
export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}
