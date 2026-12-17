const listing = ({ id, slug, name, city, area, type = 'Apartment', price, guests, beds, baths, description, images, amenities = [] }) => ({
  id,
  slug,
  name,
  city,
  area,
  type,
  price,
  currency: 'USD',
  guests,
  beds,
  baths,
  description,
  images,
  image: images[0],
  amenities,
  sourceUrl: `https://rentals-israel.com/property/${slug}/${id}`,
  verifiedSource: 'Rentals Israel'
});

// Public listing information collected from Rentals-Israel on 2026-12-17.
// Rates are the source site's published nightly asking rates, not guaranteed booking prices.
export const properties = [
  listing({
    id: 1133, slug: 'minchas-yitzchok-1-bedroom-jerusalem', name: 'Minchas Yitzchok Penthouse', city: 'Jerusalem', area: 'Minchas Yitzchok', type: 'Penthouse', price: 380, guests: 4, beds: 1, baths: 1,
    description: 'A brand-new one-bedroom penthouse with an open kitchen and dining area and a large private balcony overlooking Jerusalem. The elevator reaches the fourth floor, followed by two flights of stairs.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1786491496914-5.jpeg','https://d33vyfq028d7az.cloudfront.net/1786491496972-6.jpeg','https://d33vyfq028d7az.cloudfront.net/1786491497003-1.jpeg'],
    amenities: ['Private balcony', 'Jerusalem views', 'Modern kitchen']
  }),
  listing({
    id: 1132, slug: '5-bedroom-villa-in-old-city', name: 'Five-Bedroom Old City Villa', city: 'Safed', area: 'Old City', type: 'Villa', price: 1650, guests: 12, beds: 5, baths: 4,
    description: 'A contemporary five-bedroom villa among the stone streets of Safed’s Old City, with generous living and dining rooms and a fully equipped modern kitchen.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1786361666364-9.jpeg','https://d33vyfq028d7az.cloudfront.net/1786361666439-10.jpeg','https://d33vyfq028d7az.cloudfront.net/1786361666470-1.jpeg'],
    amenities: ['Old City location', 'Group friendly', 'Modern kitchen']
  }),
  listing({
    id: 1130, slug: 'keter-hasimta-old-city-tzfat', name: 'Keter HaSimta', city: 'Safed', area: 'Old City', type: 'Villa', price: 1600, guests: 18, beds: 5, baths: 5,
    description: 'A private five-bedroom Old City residence with three en-suite bedrooms and a large rooftop terrace with lounge areas, outdoor kitchen and gas grill.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785966761826-2d4a1abe-5074-4c63-9806-1236e8f5cb5f.jpeg','https://d33vyfq028d7az.cloudfront.net/1785966761875-77311d1f-9fb0-484e-90b9-ad907769ab93.jpeg','https://d33vyfq028d7az.cloudfront.net/1785966761977-f878519c-2fe9-405c-9a26-0caf16e0d736.jpeg'],
    amenities: ['Rooftop terrace', 'Outdoor kitchen', 'Gas grill']
  }),
  listing({
    id: 1125, slug: 'luxury-4-bedroom-apartment-tiberias', name: 'Keter HaKinneret Penthouse', city: 'Tiberias', area: 'Kiryat Shmuel', type: 'Penthouse', price: 900, guests: 8, beds: 4, baths: 3,
    description: 'A refined penthouse above the Sea of Galilee with panoramic windows, four bedrooms, expansive entertaining space and a fully equipped kitchen.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785765156891-WhatsApp_Image_2026-08-03_at_4.28.16_PM.jpeg','https://d33vyfq028d7az.cloudfront.net/1785765156924-WhatsApp_Image_2026-08-03_at_4.29.22_PM.jpeg','https://d33vyfq028d7az.cloudfront.net/1785765156952-WhatsApp_Image_2026-08-03_at_4.29.36_PM.jpeg'],
    amenities: ['Kinneret views', 'Kosher kitchen', 'Central location']
  }),
  listing({
    id: 1124, slug: 'bronze-at-jerusalem-estates-jerusalem', name: 'Bronze at Jerusalem Estates', city: 'Jerusalem', area: 'Jerusalem Estates', price: 550, guests: 3, beds: 1, baths: 1,
    description: 'A boutique hotel-style residence in Jerusalem Estates with generous living space, a fully equipped kitchen and refined contemporary interiors.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785762645982-1.jpeg','https://d33vyfq028d7az.cloudfront.net/1785762646042-2.jpeg','https://d33vyfq028d7az.cloudfront.net/1785762646084-3.jpeg'],
    amenities: ['Hotel-style residence', 'Equipped kitchen', 'Contemporary design']
  }),
  listing({
    id: 1123, slug: 'tzfat-vista-villa-old-city-safed', name: 'Tzfat Vista Villa', city: 'Safed', area: 'Old City', type: 'Villa', price: 2800, guests: 21, beds: 6, baths: 6,
    description: 'A large Old City villa overlooking Mount Meron and the Galilee, with en-suite bedrooms, children’s rooms, multiple gathering spaces and a Shabbat-ready kitchen.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785635389501-97b5fc25-84a0-40f4-b542-640ce2eba66c.png','https://d33vyfq028d7az.cloudfront.net/1785635389575-8fb8b9cc-8647-4efd-b59b-06de6376ffea.png','https://d33vyfq028d7az.cloudfront.net/1785635389623-2718a41c-a6bb-476c-a37b-1d386306df3e.png'],
    amenities: ['Mount Meron views', 'Shabbat-ready kitchen', 'Family gathering space']
  }),
  listing({
    id: 1122, slug: 'klassika---classics', name: 'Klassika', city: 'Safed', area: 'Safed Citadel', type: 'Villa', price: 1200, guests: 14, beds: 4, baths: 3,
    description: 'A spacious four-bedroom residence at the foot of the Safed Citadel, with a landscaped courtyard, outdoor kitchen, spa jacuzzi and mountain views.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785634628969-247c1680-6a55-4660-9225-63d8e3217bfe.jpeg','https://d33vyfq028d7az.cloudfront.net/1785634629034-b21747c9-2201-4861-a007-dac2a56d7008.jpeg','https://d33vyfq028d7az.cloudfront.net/1785634629101-5587e305-c3da-4a04-9937-0cf2e3a3e312.jpeg'],
    amenities: ['Spa jacuzzi', 'Outdoor kitchen', 'EV charging']
  }),
  listing({
    id: 1121, slug: '3-bedroom-minchat-yitzchak-jerusalem', name: 'Minchat Yitzchak Three-Bedroom', city: 'Jerusalem', area: 'Minchat Yitzchak', price: 550, guests: 6, beds: 3, baths: 3,
    description: 'A comfortable three-bedroom Jerusalem home with modern bathrooms, air conditioning, laundry, fast Wi-Fi and a fully equipped kitchen.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785634216221-d242df91-6519-4a8e-ad18-bc04a5bc0ff9.jpeg','https://d33vyfq028d7az.cloudfront.net/1785634216302-3ebd3a20-3482-4ad1-809c-a08b05b6bc2b.jpeg','https://d33vyfq028d7az.cloudfront.net/1785634216340-09c87e80-4508-417e-8626-690ed46e4b82.jpeg'],
    amenities: ['Air conditioning', 'Laundry', 'High-speed Wi-Fi']
  }),
  listing({
    id: 1119, slug: 'luxury-jerusalem-estates-2-bedroom-jerusalem', name: 'Jerusalem Estates Two-Bedroom', city: 'Jerusalem', area: 'Jerusalem Estates', price: 500, guests: 4, beds: 2, baths: 1,
    description: 'A modern two-bedroom apartment with a private balcony, fully equipped kitchen and easy access to shops and dining.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785633429176-628805e4-44c3-4509-ade0-f5f637b3d7ba.jpeg','https://d33vyfq028d7az.cloudfront.net/1785633429239-cb4bfa42-f925-4f15-9e84-7796d582e9ba.jpg','https://d33vyfq028d7az.cloudfront.net/1785633429274-a3fc8963-ea3a-4edd-a3e7-fa7f6c400d86.jpeg'],
    amenities: ['Private balcony', 'Equipped kitchen', 'Free Wi-Fi']
  }),
  listing({
    id: 1118, slug: 'jerusalem-estates-large-5-bdrm-wbalcony', name: 'Jerusalem Estates Five-Bedroom Balcony Home', city: 'Jerusalem', area: 'Jerusalem Estates', price: 890, guests: 10, beds: 5, baths: 2.5,
    description: 'A large family apartment with five bedrooms, a primary suite with a jetted tub, a private balcony and spacious shared living areas.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785632704933-ab301e40-e1b3-4260-b880-4906a9e02e0d.jpeg','https://d33vyfq028d7az.cloudfront.net/1785632704987-600cb091-285d-4e39-aaee-0be2f137ca62.jpg','https://d33vyfq028d7az.cloudfront.net/1785632705021-b54539e2-05ce-4e69-aa0f-50993c33f73a.jpg'],
    amenities: ['Private balcony', 'Jetted tub', 'Family sized']
  }),
  listing({
    id: 1117, slug: 'jerusalem-estates-large-5-bdrm-wbalcony', name: 'Jerusalem Estates Five-Bedroom Residence', city: 'Jerusalem', area: 'Jerusalem Estates', price: 850, guests: 10, beds: 5, baths: 2.5,
    description: 'A five-bedroom family residence with a primary suite, jetted tub, balcony and comfortable entertaining space.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785632704990-600cb091-285d-4e39-aa0f-50993c33f73a.jpg','https://d33vyfq028d7az.cloudfront.net/1785632705029-b54539e2-05ce-4e69-aa0f-50993c33f73a.jpg','https://d33vyfq028d7az.cloudfront.net/1785632705068-1aa604ea-18e7-4431-9622-bf751d93900d.jpeg'],
    amenities: ['Private balcony', 'Jetted tub', 'Family sized']
  }),
  listing({
    id: 1116, slug: 'stunning-5-bdrm-jerusalem-estates-jerusalem', name: 'Jerusalem Estates Garden Residence', city: 'Jerusalem', area: 'Jerusalem Estates', price: 1350, guests: 10, beds: 5, baths: 3,
    description: 'A five-bedroom garden apartment with a private backyard, parking and a heated resistance pool with a jacuzzi seating area.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785632278148-9904b1c0-5977-4cb1-84c2-87f9ef1547a7.jpeg','https://d33vyfq028d7az.cloudfront.net/1785632278221-caedac3e-a2e9-4a3c-b6da-7cfadb26e05f.jpeg','https://d33vyfq028d7az.cloudfront.net/1785632278289-0d8ce046-33b2-4552-b60e-32ae5571fb45.jpeg'],
    amenities: ['Heated pool', 'Private garden', 'Private parking']
  }),
  listing({
    id: 1115, slug: 'jerusalem-estates-1bdrm-wgarden-jerusalem', name: 'Jerusalem Estates Garden Apartment', city: 'Jerusalem', area: 'Jerusalem Estates', price: 340, guests: 3, beds: 1, baths: 1,
    description: 'A one-bedroom ground-floor apartment with a private garden, equipped kitchen, Wi-Fi, heating and air conditioning.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785631874449-aaf77782-c0ee-4821-8df1-e8bd2ee5a02d.jpeg','https://d33vyfq028d7az.cloudfront.net/1785631874512-57b10bf7-6639-4aad-9bac-cc331fa8e2bd.jpeg','https://d33vyfq028d7az.cloudfront.net/1785631874554-81c651fd-c5d0-45cd-a22d-b04b2ce7afee.jpeg'],
    amenities: ['Private garden', 'Ground floor', 'Free Wi-Fi']
  }),
  listing({
    id: 1114, slug: 'luxury-5-bedroom-garden-apt-jerusalem', name: 'Luxury Five-Bedroom Garden Apartment', city: 'Jerusalem', area: 'Jerusalem Estates', price: 1200, guests: 10, beds: 5, baths: 3,
    description: 'A peaceful five-bedroom Jerusalem Estates apartment with a private backyard, equipped kitchen, premium linens and private parking.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785630646933-7e3ab079-e7d5-4304-a4dd-3d28953f33f7.jpeg','https://d33vyfq028d7az.cloudfront.net/1785630647006-3fec40b7-d9e4-4b4d-b539-90588083186d.jpeg','https://d33vyfq028d7az.cloudfront.net/1785630647043-09699e61-8315-4118-af9a-c4152b433697.jpeg'],
    amenities: ['Private backyard', 'Private parking', 'Premium linens']
  }),
  listing({
    id: 1113, slug: 'jerusalem-estates-2-bedroom-with-massive', name: 'Jerusalem Estates Two-Bedroom Garden Home', city: 'Jerusalem', area: 'Jerusalem Estates', price: 390, guests: 5, beds: 2, baths: 1,
    description: 'A two-bedroom family apartment with a very large outdoor space, trampoline, ping-pong table and comfortable living rooms.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785629948881-ae02588e-205f-4ba4-ac26-365776240d24.jpeg','https://d33vyfq028d7az.cloudfront.net/1785629948941-0e748153-6c0f-4574-8f93-22d9c72d9aac.jpeg','https://d33vyfq028d7az.cloudfront.net/1785629948980-636fd4cf-6c61-4f4f-a72a-47868272db59.jpeg'],
    amenities: ['Large garden', 'Trampoline', 'Ping-pong table']
  }),
  listing({
    id: 1112, slug: 'avanim-tovot-old-city-tzfat', name: 'Avanim Tovot', city: 'Safed', area: 'Old City', price: 450, guests: 2, beds: 1, baths: 1,
    description: 'An intimate stone suite in Safed’s Old City with a spa jacuzzi, lounge, kitchen and preserved historic architecture.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785461515769-2d92f079-729c-437b-8d26-b0e9e47f07b5.jpeg','https://d33vyfq028d7az.cloudfront.net/1785461515876-7653cd22-42a1-4f49-9cfa-60b61519ecd6.jpeg','https://d33vyfq028d7az.cloudfront.net/1785461515994-35a6d7aa-b856-4d27-aa36-240e5783c0f6.jpeg'],
    amenities: ['Spa jacuzzi', 'Historic stone', 'Old City location']
  }),
  listing({
    id: 1110, slug: 'jerusalem-estates-35-bedroom-jerusalem-israel', name: 'Jerusalem Estates 3.5-Bedroom Residence', city: 'Jerusalem', area: 'Jerusalem Estates', price: 670, guests: 10, beds: 3.5, baths: 2.5,
    description: 'A flexible 3.5-bedroom family residence with multiple sleeping arrangements, a kosher kitchen and spacious dining and living areas.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785285023336-15.jpeg','https://d33vyfq028d7az.cloudfront.net/1785285036870-17.jpeg','https://d33vyfq028d7az.cloudfront.net/1785285059699-16.jpeg'],
    amenities: ['Kosher kitchen', 'Family sized', 'Flexible sleeping']
  }),
  listing({
    id: 1109, slug: 'jerusalem-estate-35-bedroom-jerusalem-israel', name: 'Jerusalem Estates Bright 3.5-Bedroom', city: 'Jerusalem', area: 'Jerusalem Estates', price: 750, guests: 6, beds: 3.5, baths: 2.5,
    description: 'A bright and spacious 3.5-bedroom residence with modern finishes, kosher kitchen and comfortable living and dining areas.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785284200151-WhatsApp_Image_2026-01-12_at_12.44.42_AM_(1).jpeg','https://d33vyfq028d7az.cloudfront.net/1785284200206-WhatsApp_Image_2026-01-12_at_12.44.42_AM.jpeg','https://d33vyfq028d7az.cloudfront.net/1785284200235-WhatsApp_Image_2026-01-12_at_12.44.43_AM_(3).jpeg'],
    amenities: ['Kosher kitchen', 'Modern finishes', 'Family sized']
  }),
  listing({
    id: 1108, slug: 'open-sky-4-old-city-tzfat', name: 'Open Sky Suite 4', city: 'Safed', area: 'Old City', type: 'Suite', price: 500, guests: 6, beds: 1, baths: 1,
    description: 'A private premium suite in the Open Sky rooftop complex on Jerusalem Street in the heart of Safed’s Old City.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785282662938-33490d79-7355-41bb-a320-29d023d66794.jpeg','https://d33vyfq028d7az.cloudfront.net/1785282663003-748bb083-350d-4ea1-9b8c-3f1e95c0c22f.jpeg','https://d33vyfq028d7az.cloudfront.net/1785282663047-2b6a24a9-1a11-48a8-aa59-55d5c001569e.jpeg'],
    amenities: ['Rooftop complex', 'Old City location', 'Private suite']
  }),
  listing({
    id: 1106, slug: 'open-sky-3-old-city-tzfat', name: 'Open Sky Suite 3', city: 'Safed', area: 'Old City', type: 'Suite', price: 500, guests: 4, beds: 1, baths: 1,
    description: 'A private luxury suite in the Open Sky rooftop complex, centrally located on Jerusalem Street in Old City Safed.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785282113956-b5282495-86cd-4b83-9908-a709f379f8f8.jpeg','https://d33vyfq028d7az.cloudfront.net/1785282114015-b3e3143a-51a8-434d-9b17-19aba6fec517.jpeg','https://d33vyfq028d7az.cloudfront.net/1785282114054-add87325-18e8-42ef-b64f-a2fb58a8ce85.jpeg'],
    amenities: ['Rooftop complex', 'Old City location', 'Private suite']
  }),
  listing({
    id: 1105, slug: 'open-sky-2-old-city-tzfat', name: 'Open Sky Suite 2', city: 'Safed', area: 'Old City', type: 'Suite', price: 500, guests: 2, beds: 1, baths: 1,
    description: 'A private rooftop hospitality suite on Jerusalem Street, positioned in the center of Safed’s Old City.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785281560829-0a890034-088d-45f5-b733-73923f958d55.jpeg','https://d33vyfq028d7az.cloudfront.net/1785281560867-472c354b-f856-49a1-bee9-e8a5189efd83.jpeg','https://d33vyfq028d7az.cloudfront.net/1785281560901-517a51af-9e45-4977-ac70-b155ee9ee623.jpeg'],
    amenities: ['Rooftop complex', 'Old City location', 'Private suite']
  }),
  listing({
    id: 1103, slug: 'open-sky-1-old-city-tzfat', name: 'Open Sky Suite 1', city: 'Safed', area: 'Old City', type: 'Suite', price: 500, guests: 4, beds: 1, baths: 1,
    description: 'A premium private suite in the Open Sky rooftop complex on Jerusalem Street in Old City Safed.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785280692873-8ae50a6a-e3ef-4959-93ce-e1d4fccba340.jpeg','https://d33vyfq028d7az.cloudfront.net/1785280693162-7038a36d-a451-4489-b229-2e3a8137bb59.jpeg','https://d33vyfq028d7az.cloudfront.net/1785280693207-cf97982d-e36d-454a-a77b-6eca15eeaafb.jpeg'],
    amenities: ['Rooftop complex', 'Old City location', 'Private suite']
  }),
  listing({
    id: 1102, slug: 'jerusalem-estate-3-bedroom-jerusalem', name: 'JE69 Contemporary Residence', city: 'Jerusalem', area: 'Jerusalem Estates', price: 600, guests: 7, beds: 3, baths: 2,
    description: 'A contemporary three-bedroom Jerusalem Estates residence with a kosher kitchen, premium linens and abundant natural light.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785199305196-WhatsApp_Image_2026-01-13_at_12.43.17_PM.jpeg','https://d33vyfq028d7az.cloudfront.net/1785199305247-WhatsApp_Image_2026-01-13_at_12.43.18_PM_(1).jpeg','https://d33vyfq028d7az.cloudfront.net/1785199305279-WhatsApp_Image_2026-01-13_at_12.43.18_PM_(2).jpeg'],
    amenities: ['Kosher kitchen', 'Premium linens', 'Central air conditioning']
  }),
  listing({
    id: 1101, slug: 'golden-estate-old-city-tzfat', name: 'Golden Estate', city: 'Safed', area: 'Artists’ Quarter', type: 'Estate', price: 5000, guests: 30, beds: 9, baths: 8,
    description: 'A landmark private estate above the Artists’ Quarter with panoramic Galilee views, nine bedrooms, chef’s kitchen, rooftop, heated indoor pool, saunas and a private kosher mikvah.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785196273421-e16ad057-61d7-486f-a42a-ac0f0aceb811.jpeg','https://d33vyfq028d7az.cloudfront.net/1785196273486-282b1c6e-8d8b-478a-aa05-eca28ad1caee.jpeg','https://d33vyfq028d7az.cloudfront.net/1785196273526-8f7aa50b-8e34-43a1-8e20-696c079f7c24.jpeg'],
    amenities: ['Indoor pool', 'Private mikvah', 'Saunas', 'Panoramic views']
  }),
  listing({
    id: 1100, slug: 'tzfat-vista-101-old-city-', name: 'Tzfat Vista 101', city: 'Safed', area: 'Old City', type: 'Suite', price: 475, guests: 2, beds: 1, baths: 1,
    description: 'A modern couples’ suite on the penthouse level of a Jerusalem Street property in Safed’s Old City.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785195578432-43d9c537-4856-4e57-b08c-70d833568ed3.png','https://d33vyfq028d7az.cloudfront.net/1785195578499-de5880ca-a598-41b7-afca-539708a3f563.png','https://d33vyfq028d7az.cloudfront.net/1785195578540-906773b8-b9f7-42cd-b2f6-e89aa26b45f8.png'],
    amenities: ['Penthouse level', 'Couples’ suite', 'Old City location']
  }),
  listing({
    id: 1099, slug: 'shaar-haatika-105-old-city-tzfat', name: 'Sha’ar HaAtika 105', city: 'Safed', area: 'Old City', price: 500, guests: 5, beds: 2, baths: 1,
    description: 'A modern two-bedroom apartment near Kikar HaMeginim with an open living room, equipped kitchen and five comfortable beds.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785193426857-adce267b-fa6b-47a3-863b-1d278106512f.jpeg','https://d33vyfq028d7az.cloudfront.net/1785193426913-b82d1da4-205c-4585-ab21-f9df303e65a7.jpeg','https://d33vyfq028d7az.cloudfront.net/1785193426943-d6746836-62f6-4e8f-b73c-dba52230342a.jpeg'],
    amenities: ['Equipped kitchen', 'Old City location', 'Five beds']
  }),
  listing({
    id: 1098, slug: 'tira-baatika-old-city-tzfat', name: 'Tira Ba’Atika', city: 'Safed', area: 'Old City', type: 'Villa', price: 1200, guests: 8, beds: 4, baths: 2,
    description: 'A four-bedroom Old City retreat with a private swimming pool, heated jacuzzi, kosher kitchen and spacious entertaining areas.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1785191329562-3f842209-37b3-4ca8-a27c-2b291e987f46.jpeg','https://d33vyfq028d7az.cloudfront.net/1785191329636-80a24d8c-e440-4d08-b696-4717b2887cc6.jpeg','https://d33vyfq028d7az.cloudfront.net/1785191329672-f9e7b0a6-b82b-454f-a774-89e69b4ebc7c.jpeg'],
    amenities: ['Private pool', 'Heated jacuzzi', 'Kosher kitchen']
  }),
  listing({
    id: 1097, slug: 'jerusalem-estates-3-bedroom', name: 'Jerusalem Estates Three-Bedroom', city: 'Jerusalem', area: 'Jerusalem Estates', price: 620, guests: 6, beds: 3, baths: 2.5,
    description: 'An elegant sixth-floor three-bedroom residence with an en-suite primary bedroom, fully equipped kitchen and refined living areas.',
    images: ['https://d33vyfq028d7az.cloudfront.net/1783647410307-IMG-20260709-WA0318.jpg','https://d33vyfq028d7az.cloudfront.net/1783647410712-IMG-20260709-WA0319.jpg','https://d33vyfq028d7az.cloudfront.net/1783647410741-IMG-20260709-WA0316.jpg'],
    amenities: ['Sixth floor', 'Equipped kitchen', 'Primary en-suite']
  })
];

export const nightlyRateRange = ({ city, beds, guests, style, features }) => {
  const sameCity = properties.filter((property) => property.city === city);
  const closeMatches = sameCity.filter((property) => Math.abs(property.beds - beds) <= 1 && Math.abs(property.guests - guests) <= 5);
  const comparables = closeMatches.length >= 2 ? closeMatches : sameCity.length ? sameCity : properties;
  const sorted = comparables.map((property) => property.price).sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
  const styleFactor = { Comfortable: .88, Premium: 1, Exceptional: 1.16 }[style] || 1;
  const featureFactors = { View: .06, 'Balcony or garden': .05, 'Pool or jacuzzi': .12, 'Kosher / Shabbat ready': .03, 'Parking or elevator': .03 };
  const featureFactor = features.reduce((total, feature) => total + (featureFactors[feature] || 0), 0);
  const guestFactor = Math.max(.86, Math.min(1.18, 1 + (guests - 6) * .018));
  const adjusted = median * styleFactor * guestFactor * (1 + featureFactor);
  return {
    low: Math.round(adjusted * .84 / 10) * 10,
    high: Math.round(adjusted * 1.16 / 10) * 10,
    comparables: comparables.length
  };
};
