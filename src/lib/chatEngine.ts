import { propertyData } from '@/data/propertyData';

// Simple keyword-based response engine for demo purposes
// In production, this would be replaced with an AI API call

export function generateResponse(userMessage: string): string {
  const message = userMessage.toLowerCase();

  // WiFi related queries
  if (message.includes('wifi') || message.includes('wi-fi') || message.includes('internet') || message.includes('password')) {
    return `📶 **WiFi Information**\n\n**Network:** ${propertyData.wifi.networkName}\n**Password:** ${propertyData.wifi.password}\n\n💡 *Tip: ${propertyData.wifi.tips}*`;
  }

  // Check-in/Check-out
  if (message.includes('check-in') || message.includes('check in') || message.includes('checkin')) {
    return `🔑 **Check-in Information**\n\n**Time:** ${propertyData.property.checkIn}\n**Address:** ${propertyData.property.address}\n\nWelcome to ${propertyData.property.name}! Please let me know if you need any assistance getting settled.`;
  }

  if (message.includes('check-out') || message.includes('check out') || message.includes('checkout')) {
    const instructions = propertyData.checkout.instructions.map((i, idx) => `${idx + 1}. ${i}`).join('\n');
    return `🏠 **Check-out Information**\n\n**Time:** ${propertyData.property.checkOut}\n\n**Instructions:**\n${instructions}\n\n💡 *${propertyData.checkout.lateCheckout}*`;
  }

  // Restaurant recommendations
  if (message.includes('restaurant') || message.includes('eat') || message.includes('food') || message.includes('dinner') || message.includes('lunch') || message.includes('hungry')) {
    const restaurants = propertyData.localRecommendations.restaurants
      .map(r => `**${r.name}** (${r.cuisine}) - ${r.price}\n   📍 ${r.distance} | Must try: ${r.mustTry}\n   ${r.description}`)
      .join('\n\n');
    return `🍽️ **Restaurant Recommendations**\n\n${restaurants}\n\nWould you like more details about any of these, or are you looking for a specific cuisine?`;
  }

  // Coffee/Cafe
  if (message.includes('coffee') || message.includes('cafe') || message.includes('breakfast')) {
    const cafes = propertyData.localRecommendations.cafes
      .map(c => `**${c.name}** - ${c.distance}\n   ${c.description}`)
      .join('\n\n');
    return `☕ **Coffee & Breakfast Spots**\n\n${cafes}\n\nFor a heartier breakfast, I'd also recommend Malibu Farm Cafe on the pier!`;
  }

  // Beach/Activities
  if (message.includes('beach') || message.includes('swim') || message.includes('surf')) {
    const beaches = propertyData.localRecommendations.activities
      .filter(a => a.type.toLowerCase().includes('beach'))
      .map(a => `**${a.name}** - ${a.distance}\n   ${a.description}`)
      .join('\n\n');
    return `🏖️ **Beach Information**\n\n${beaches}\n\n🏄 **Beach Equipment:** Surfboards, boogie boards, chairs, and umbrellas are available in the garage. Please rinse them with the hose after use!\n\n*The beach is just a 5-minute walk from the property via the back stairs.*`;
  }

  // Hiking
  if (message.includes('hike') || message.includes('hiking') || message.includes('trail') || message.includes('walk') || message.includes('nature')) {
    const hikes = propertyData.localRecommendations.activities
      .filter(a => a.type.toLowerCase().includes('hik'))
      .map(a => `**${a.name}** - ${a.distance}\n   ${a.description}`)
      .join('\n\n');
    return `🥾 **Hiking Trails**\n\n${hikes}\n\n💡 *Tip: Bring plenty of water and wear sunscreen. Early morning is the best time to avoid crowds and heat.*`;
  }

  // Weather-based activities
  if (message.includes('weather') || message.includes('rain') || message.includes('sunny') || message.includes('cloudy')) {
    if (message.includes('rain')) {
      return `🌧️ **Rainy Day Ideas**\n\n**Activities:**\n${propertyData.weatherTips.rainy.activities.map(a => `• ${a}`).join('\n')}\n\n**Tips:**\n${propertyData.weatherTips.rainy.tips.map(t => `• ${t}`).join('\n')}`;
    }
    if (message.includes('sunny') || message.includes('sun')) {
      return `☀️ **Sunny Day Ideas**\n\n**Activities:**\n${propertyData.weatherTips.sunny.activities.map(a => `• ${a}`).join('\n')}\n\n**Tips:**\n${propertyData.weatherTips.sunny.tips.map(t => `• ${t}`).join('\n')}`;
    }
    return `🌤️ **Weather-Based Recommendations**\n\nI can suggest activities based on the weather! Just ask me:\n• "What should I do on a sunny day?"\n• "Rainy day activities"\n• "Cloudy day ideas"`;
  }

  // Parking
  if (message.includes('parking') || message.includes('garage') || message.includes('car')) {
    return `🚗 **Parking Information**\n\n**Type:** ${propertyData.parking.type}\n**Spaces:** ${propertyData.parking.spaces}\n\n**Instructions:** ${propertyData.parking.instructions}`;
  }

  // Kitchen/Appliances
  if (message.includes('kitchen') || message.includes('coffee maker') || message.includes('dishwasher') || message.includes('oven') || message.includes('cook')) {
    const appliances = propertyData.appliances.kitchen
      .map(a => `**${a.name}** (${a.location})\n   ${a.instructions}`)
      .join('\n\n');
    return `🍳 **Kitchen Guide**\n\n${appliances}`;
  }

  // Laundry
  if (message.includes('laundry') || message.includes('washer') || message.includes('dryer') || message.includes('wash clothes')) {
    const appliances = propertyData.appliances.laundry
      .map(a => `**${a.name}** (${a.location})\n   ${a.instructions}`)
      .join('\n\n');
    return `🧺 **Laundry Information**\n\n${appliances}\n\n*Detergent pods are provided in the laundry room.*`;
  }

  // TV/Entertainment
  if (message.includes('tv') || message.includes('netflix') || message.includes('entertainment') || message.includes('movie')) {
    const entertainment = propertyData.appliances.entertainment
      .map(a => `**${a.name}** (${a.location})\n   ${a.instructions}`)
      .join('\n\n');
    return `📺 **Entertainment**\n\n${entertainment}`;
  }

  // Emergency/Help
  if (message.includes('emergency') || message.includes('help') || message.includes('urgent') || message.includes('problem') || message.includes('broken')) {
    const contacts = propertyData.emergencyContacts
      .map(c => `**${c.name}**\n   📞 ${c.phone} (${c.available})`)
      .join('\n\n');
    return `🆘 **Emergency Contacts**\n\n${contacts}\n\nFor immediate life-threatening emergencies, please call 911.`;
  }

  // Rules
  if (message.includes('rule') || message.includes('policy') || message.includes('allowed') || message.includes('can i') || message.includes('smoking') || message.includes('pet') || message.includes('party')) {
    const rules = propertyData.houseRules.map(r => `• ${r}`).join('\n');
    return `📋 **House Rules**\n\n${rules}\n\nPlease let me know if you have any questions about these policies!`;
  }

  // Grocery/Shopping
  if (message.includes('grocery') || message.includes('groceries') || message.includes('supermarket') || message.includes('shop') || message.includes('store')) {
    const stores = propertyData.localRecommendations.groceries
      .map(g => `**${g.name}** - ${g.distance}\n   ${g.description}`)
      .join('\n\n');
    return `🛒 **Grocery Stores**\n\n${stores}`;
  }

  // Spa/Wellness
  if (message.includes('spa') || message.includes('relax') || message.includes('yoga') || message.includes('wellness') || message.includes('massage')) {
    const wellness = propertyData.localRecommendations.wellness
      .map(w => `**${w.name}** (${w.type}) - ${w.distance}\n   ${w.description}`)
      .join('\n\n');
    return `🧘 **Wellness & Relaxation**\n\n${wellness}\n\n*For relaxation at home, enjoy the ocean views from the deck or take a peaceful walk on the beach at sunset!*`;
  }

  // Transportation
  if (message.includes('uber') || message.includes('taxi') || message.includes('transport') || message.includes('getting around') || message.includes('bike')) {
    return `🚗 **Getting Around**\n\n**By Car:** ${propertyData.gettingAround.car}\n\n**Uber/Lyft:** ${propertyData.gettingAround.uber}\n\n**Biking:** ${propertyData.gettingAround.biking}\n\n**Walking:** ${propertyData.gettingAround.walking}`;
  }

  // Towels
  if (message.includes('towel')) {
    return `🏖️ **Towels**\n\nBath towels are provided in each bathroom. Beach towels are located in the hall closet - feel free to use them for your beach adventures!\n\n*Please hang wet towels to dry before placing in the laundry.*`;
  }

  // AC/Temperature
  if (message.includes('ac') || message.includes('air conditioning') || message.includes('temperature') || message.includes('thermostat') || message.includes('hot') || message.includes('cold')) {
    return `❄️ **Climate Control**\n\nThe central AC thermostat is located in the hallway. Please keep it at 72°F (22°C) or higher to help conserve energy.\n\n*If you're too warm, opening the windows in the evening brings in a lovely ocean breeze!*`;
  }

  // Trash/Garbage
  if (message.includes('trash') || message.includes('garbage') || message.includes('recycling') || message.includes('bins')) {
    return `🗑️ **Trash & Recycling**\n\n**Trash pickup:** Tuesday morning\n**Recycling pickup:** Thursday morning\n\nBins are located on the side of the house. Please separate recyclables from regular trash.`;
  }

  // Property info
  if (message.includes('property') || message.includes('house') || message.includes('villa') || message.includes('apartment') || message.includes('about')) {
    return `🏠 **About ${propertyData.property.name}**\n\n**Type:** ${propertyData.property.type}\n**Address:** ${propertyData.property.address}\n**Bedrooms:** ${propertyData.property.bedrooms}\n**Bathrooms:** ${propertyData.property.bathrooms}\n**Max Guests:** ${propertyData.property.maxGuests}\n\n**Check-in:** ${propertyData.property.checkIn}\n**Check-out:** ${propertyData.property.checkOut}\n\nWelcome to your beach getaway! Let me know how I can help make your stay amazing.`;
  }

  // Greetings
  if (message.includes('hello') || message.includes('hi') || message.includes('hey') || message.includes('good morning') || message.includes('good afternoon') || message.includes('good evening')) {
    return `👋 Hello and welcome to **${propertyData.property.name}**!\n\nI'm your virtual concierge, here to help you have an amazing stay. I can help you with:\n\n• 📶 WiFi and house information\n• 🍽️ Restaurant recommendations\n• 🏖️ Beach and activity suggestions\n• 🌤️ Weather-based activities\n• 🆘 Emergency contacts\n• And much more!\n\nWhat would you like to know?`;
  }

  // Thank you
  if (message.includes('thank') || message.includes('thanks')) {
    return `You're welcome! 😊 Enjoy your stay at ${propertyData.property.name}. Don't hesitate to ask if you need anything else!`;
  }

  // Default response
  return `I'd be happy to help you with that! Here are some things I can assist with:\n\n• **WiFi & Internet** - "What's the WiFi password?"\n• **Restaurants** - "Where should I eat dinner?"\n• **Beach & Activities** - "What beaches are nearby?"\n• **House Info** - "How do I use the coffee maker?"\n• **Check-in/out** - "What time is checkout?"\n• **Weather Activities** - "What to do on a rainy day?"\n• **Emergency Contacts** - "Who do I call for help?"\n\nTry asking me a specific question about any of these topics!`;
}
