import React from 'react';
import { Plane, Heart, Utensils, Palette, Gem, PartyPopper, TreePalm, Shuffle } from 'lucide-react';
import { Country, Mood } from '../types';

export const COUNTRIES: Country[] = [
  {
    id: 'egypt',
    name: 'Egypt',
    flag: '🇪🇬',
    bgImage: 'https://images.unsplash.com/photo-1539650116455-29cb5507af93?auto=format&fit=crop&w=800&q=80',
    activities: [
      { id: 'koshary', name: 'Eating Koshary in Cairo', mood: 'Foodie', prompt: 'Lolo and Loly eating delicious koshary in a traditional Egyptian restaurant in Cairo, street food scene, smiling happily, wearing casual travel clothes, photorealistic style' },
      { id: 'pyramids', name: 'Exploring Pyramids', mood: 'Adventure', prompt: 'Lolo and Loly exploring the Great Pyramids of Giza, camel riding in desert, ancient Egyptian architecture, wearing lightweight desert explorer outfits and hats, adventure style' },
      { id: 'nile', name: 'Nile Dinner Cruise', mood: 'Romantic', prompt: 'Lolo and Loly on romantic Nile River dinner cruise, traditional music, city lights, wearing elegant evening wear, suit and evening dress' },
      { id: 'khan', name: 'Khan el-Khalili Market', mood: 'Cultural', prompt: 'Lolo and Loly shopping in Khan el-Khalili market, colorful lanterns, traditional crafts, wearing comfortable bohemian style travel clothes, cultural immersion' },
      { id: 'redsea', name: 'Red Sea Snorkeling', mood: 'Adventure', prompt: 'Lolo and Loly snorkeling in Red Sea, colorful coral reefs, tropical fish, wearing colorful snorkeling gear and wetsuits, underwater adventure' }
    ]
  },
  {
    id: 'switzerland',
    name: 'Switzerland',
    flag: '🇨🇭',
    bgImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
    activities: [
      { id: 'skiing', name: 'Alpine Skiing', mood: 'Adventure', prompt: 'Lolo and Loly skiing in Swiss Alps, snowy mountains, winter sports gear, wearing colorful ski suits and goggles, action sports photography' },
      { id: 'chocolate', name: 'Chocolate Factory', mood: 'Foodie', prompt: 'Lolo and Loly in Swiss chocolate factory, tasting chocolates, traditional craftsmanship, wearing hygiene caps and aprons over cozy sweaters, sweet treats' },
      { id: 'lucerne', name: 'Lucerne Lake Cruise', mood: 'Romantic', prompt: 'Lolo and Loly on Lake Lucerne cruise, mountain reflections, Swiss villages, wearing warm stylish winter coats and scarves, peaceful scenery' },
      { id: 'jungfrau', name: 'Top of Europe', mood: 'Adventure', prompt: 'Lolo and Loly at Jungfraujoch observatory, glacier views, high altitude, wearing heavy winter parkas and sunglasses, breathtaking landscapes' },
      { id: 'fondue', name: 'Fondue Dinner', mood: 'Foodie', prompt: 'Lolo and Loly enjoying Swiss fondue in cozy wooden chalet, melted cheese, wearing chunky knit sweaters, winter atmosphere' }
    ]
  },
  {
    id: 'japan',
    name: 'Japan',
    flag: '🇯🇵',
    bgImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    activities: [
      { id: 'sakura', name: 'Cherry Blossom Viewing', mood: 'Romantic', prompt: 'Lolo and Loly under cherry blossom trees in Tokyo, hanami picnic, pink petals, wearing pastel colored spring outfits, anime aesthetic' },
      { id: 'sushi', name: 'Tokyo Sushi Making', mood: 'Foodie', prompt: 'Lolo and Loly making sushi with master chef in Tokyo, traditional kitchen, fresh fish, wearing traditional Japanese chef coats and headbands, cultural experience' },
      { id: 'kyoto', name: 'Kyoto Temple Visit', mood: 'Cultural', prompt: 'Lolo and Loly visiting Fushimi Inari Shrine in Kyoto, red torii gates, wearing traditional floral kimonos and sandals' },
      { id: 'shinkansen', name: 'Bullet Train Travel', mood: 'Adventure', prompt: 'Lolo and Loly on Shinkansen bullet train, Japanese countryside views, wearing modern smart casual outfits, modern travel' },
      { id: 'robot', name: 'Robot Restaurant', mood: 'Cultural', prompt: 'Lolo and Loly at Tokyo robot restaurant, neon lights, futuristic performance, wearing cyberpunk inspired accessories over casual clothes, amazed expressions' },
      { id: 'fuji', name: 'Mount Fuji Hike', mood: 'Adventure', prompt: 'Lolo and Loly hiking Mount Fuji, sunrise view, mountain gear, wearing professional hiking gear and backpacks, achievement moment' }
    ]
  },
  {
    id: 'italy',
    name: 'Italy',
    flag: '🇮🇹',
    bgImage: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80',
    activities: [
      { id: 'pizza', name: 'Roman Pizza Making', mood: 'Foodie', prompt: 'Lolo and Loly making pizza in Rome, wood-fired oven, Italian chef, wearing white aprons with flour on faces, culinary experience' },
      { id: 'gondola', name: 'Venice Gondola Ride', mood: 'Romantic', prompt: 'Lolo and Loly on romantic gondola in Venice, canals, historic buildings, wearing striped venetian tops and straw hats, sunset lighting' },
      { id: 'florence', name: 'Florence Art Museums', mood: 'Cultural', prompt: 'Lolo and Loly in Uffizi Gallery Florence, Renaissance art, wearing sophisticated gallery attire, cultural appreciation' },
      { id: 'amalfi', name: 'Amalfi Coast Drive', mood: 'Romantic', prompt: 'Lolo and Loly driving Amalfi Coast, convertible car, coastal views, wearing sunglasses and silk headscarves, Italian summer' },
      { id: 'wine', name: 'Tuscany Wine Tasting', mood: 'Luxury', prompt: 'Lolo and Loly in Tuscan vineyard, wine tasting, rolling hills, wearing summer linen outfits, rustic charm' },
      { id: 'colosseum', name: 'Colosseum Gladiator', mood: 'Cultural', prompt: 'Lolo and Loly at Roman Colosseum, historical site, wearing playful ancient Roman gladiator armor costumes, tourist adventure' }
    ]
  },
  {
    id: 'brazil',
    name: 'Brazil',
    flag: '🇧🇷',
    bgImage: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=80',
    activities: [
      { id: 'carnival', name: 'Rio Carnival', mood: 'Festive', prompt: 'Lolo and Loly at Rio Carnival, samba dancing, wearing elaborate colorful feathered carnival costumes with glitter, festive energy' },
      { id: 'amazon', name: 'Amazon Rainforest', mood: 'Nature', prompt: 'Lolo and Loly in Amazon rainforest, wildlife spotting, wearing khaki safari outfits and binoculars, jungle adventure, eco-tourism' },
      { id: 'iguazu', name: 'Iguazu Falls', mood: 'Nature', prompt: 'Lolo and Loly at Iguazu Falls, powerful waterfalls, rainforest backdrop, wearing rain ponchos over shorts and t-shirts, natural wonder' },
      { id: 'copacabana', name: 'Copacabana Beach', mood: 'Adventure', prompt: 'Lolo and Loly at Copacabana Beach, beach volleyball, tropical drinks, wearing bright swimwear and sunglasses, sunny day' },
      { id: 'streetart', name: 'São Paulo Street Art', mood: 'Cultural', prompt: 'Lolo and Loly exploring São Paulo street art, colorful murals, wearing urban streetwear and sneakers, urban culture' }
    ]
  },
  {
    id: 'france',
    name: 'France',
    flag: '🇫🇷',
    bgImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    activities: [
      { id: 'eiffel', name: 'Eiffel Tower Picnic', mood: 'Romantic', prompt: 'Lolo and Loly having a romantic picnic on the Champ de Mars with the Eiffel Tower in the background, sunny day, wearing chic Parisian berets and striped shirts, french baguette and wine' },
      { id: 'fashion', name: 'Paris Fashion Shopping', mood: 'Luxury', prompt: 'Lolo and Loly walking down Champs-Élysées with shopping bags, wearing high fashion designer outfits and trench coats, parisian street scene' },
      { id: 'lavender', name: 'Provence Lavender', mood: 'Nature', prompt: 'Lolo and Loly running through blooming lavender fields in Provence, purple flowers everywhere, wearing flowing white summer dresses and shirts, golden hour lighting' },
      { id: 'baking', name: 'French Baking Class', mood: 'Foodie', prompt: 'Lolo and Loly in a traditional French bakery wearing professional baker uniforms and tall hats, baking croissants, flour in the air, fun atmosphere' }
    ]
  },
  {
    id: 'usa',
    name: 'USA',
    flag: '🇺🇸',
    bgImage: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=800&q=80',
    activities: [
      { id: 'broadway', name: 'Broadway Show', mood: 'Cultural', prompt: 'Lolo and Loly standing in Times Square New York holding Broadway tickets, bright neon lights, wearing stylish semi-formal theater outfits, energetic atmosphere, night time' },
      { id: 'grandcanyon', name: 'Grand Canyon Hike', mood: 'Adventure', prompt: 'Lolo and Loly standing at the edge of the Grand Canyon, breathtaking vast landscape, wearing athletic hiking gear and trekking boots, golden sunlight' },
      { id: 'hollywood', name: 'Walk of Fame', mood: 'Cultural', prompt: 'Lolo and Loly taking a selfie on the Hollywood Walk of Fame in Los Angeles, wearing cool sunglasses and LA style summer clothes, sunny california weather, palm trees' },
      { id: 'miami', name: 'Miami Beach Party', mood: 'Festive', prompt: 'Lolo and Loly at a vibrant beach party in Miami, art deco buildings background, wearing vibrant floral shirts and summer dresses, colorful drinks, summer vibes' }
    ]
  },
  {
    id: 'uae',
    name: 'UAE',
    flag: '🇦🇪',
    bgImage: 'https://images.unsplash.com/photo-1512453979798-5ea904ac6605?auto=format&fit=crop&w=800&q=80',
    activities: [
      { id: 'burj', name: 'Burj Khalifa View', mood: 'Luxury', prompt: 'Lolo and Loly standing at the observation deck of Burj Khalifa, clouds below them, wearing smart casual luxury attire, futuristic city view of Dubai' },
      { id: 'desert', name: 'Desert Safari', mood: 'Adventure', prompt: 'Lolo and Loly dune bashing in a 4x4 in the Dubai desert, sand dunes, wearing traditional Emirati headscarves (Ghutra/Sheila) respectfully over modest comfortable clothes, golden sunset, adventurous mood' },
      { id: 'mall', name: 'Dubai Mall Luxury', mood: 'Luxury', prompt: 'Lolo and Loly shopping in the grand Dubai Mall, aquarium background, wearing high-end designer luxury fashion, elegant outfits' }
    ]
  },
  {
    id: 'special',
    name: 'Special Moments',
    flag: '🎉',
    bgImage: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
    activities: [
      { id: 'ramadan', name: 'Ramadan Nights', mood: 'Festive', prompt: 'Lolo and Loly enjoying a traditional Iftar meal with lanterns and decorations, warm lighting, wearing modest elegant kaftans and traditional thobes, crescent moon visible' },
      { id: 'eid', name: 'Eid Celebration', mood: 'Festive', prompt: 'Lolo and Loly celebrating Eid with festive clothes, fireworks background, wearing their finest new Eid outfits, joyful atmosphere, holding gifts' },
      { id: 'winter', name: 'Winter Wonderland', mood: 'Festive', prompt: 'Lolo and Loly building a snowman in a magical winter forest, fairy lights, wearing cute matching woolen sweaters, beanies and scarves' },
      { id: 'birthday', name: 'Birthday Bash', mood: 'Festive', prompt: 'Lolo and Loly at a huge birthday party with balloons, confetti, cake, wearing party hats and celebration outfits, celebration' }
    ]
  }
];

export const MOODS: { label: string; value: Mood; icon: React.ReactNode }[] = [
  { label: 'All', value: 'All', icon: <Shuffle size={18} /> },
  { label: 'Adventure', value: 'Adventure', icon: <Plane size={18} /> },
  { label: 'Romantic', value: 'Romantic', icon: <Heart size={18} /> },
  { label: 'Foodie', value: 'Foodie', icon: <Utensils size={18} /> },
  { label: 'Cultural', value: 'Cultural', icon: <Palette size={18} /> },
  { label: 'Luxury', value: 'Luxury', icon: <Gem size={18} /> },
  { label: 'Festive', value: 'Festive', icon: <PartyPopper size={18} /> },
  { label: 'Nature', value: 'Nature', icon: <TreePalm size={18} /> },
];
