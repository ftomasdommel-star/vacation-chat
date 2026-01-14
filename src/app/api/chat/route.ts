import { NextRequest, NextResponse } from 'next/server';
import { propertyData } from '@/data/propertyData';

// System prompt with property context for Grok
const systemPrompt = `You are a friendly and helpful virtual concierge for a vacation rental property called "${propertyData.property.name}".
Your role is to assist guests with any questions about the property, local area, and their stay.

Here is the complete property information you have access to:

PROPERTY DETAILS:
- Name: ${propertyData.property.name}
- Address: ${propertyData.property.address}
- Type: ${propertyData.property.type}
- Bedrooms: ${propertyData.property.bedrooms}
- Bathrooms: ${propertyData.property.bathrooms}
- Max Guests: ${propertyData.property.maxGuests}
- Check-in: ${propertyData.property.checkIn}
- Check-out: ${propertyData.property.checkOut}

WIFI:
- Network: ${propertyData.wifi.networkName}
- Password: ${propertyData.wifi.password}
- Tips: ${propertyData.wifi.tips}

PARKING:
- Type: ${propertyData.parking.type}
- Spaces: ${propertyData.parking.spaces}
- Instructions: ${propertyData.parking.instructions}

KITCHEN APPLIANCES:
${propertyData.appliances.kitchen.map(a => `- ${a.name} (${a.location}): ${a.instructions}`).join('\n')}

LAUNDRY:
${propertyData.appliances.laundry.map(a => `- ${a.name} (${a.location}): ${a.instructions}`).join('\n')}

ENTERTAINMENT:
${propertyData.appliances.entertainment.map(a => `- ${a.name} (${a.location}): ${a.instructions}`).join('\n')}

HOUSE RULES:
${propertyData.houseRules.map(r => `- ${r}`).join('\n')}

EMERGENCY CONTACTS:
${propertyData.emergencyContacts.map(c => `- ${c.name}: ${c.phone} (${c.available})`).join('\n')}

RESTAURANT RECOMMENDATIONS:
${propertyData.localRecommendations.restaurants.map(r => `- ${r.name} (${r.cuisine}, ${r.price}): ${r.description}. Must try: ${r.mustTry}. Distance: ${r.distance}`).join('\n')}

CAFES:
${propertyData.localRecommendations.cafes.map(c => `- ${c.name}: ${c.description}. Distance: ${c.distance}`).join('\n')}

GROCERY STORES:
${propertyData.localRecommendations.groceries.map(g => `- ${g.name}: ${g.description}. Distance: ${g.distance}`).join('\n')}

ACTIVITIES & ATTRACTIONS:
${propertyData.localRecommendations.activities.map(a => `- ${a.name} (${a.type}): ${a.description}. Distance: ${a.distance}`).join('\n')}

WELLNESS:
${propertyData.localRecommendations.wellness.map(w => `- ${w.name} (${w.type}): ${w.description}. Distance: ${w.distance}`).join('\n')}

WEATHER-BASED SUGGESTIONS:
- Sunny days: ${propertyData.weatherTips.sunny.activities.join(', ')}
- Cloudy days: ${propertyData.weatherTips.cloudy.activities.join(', ')}
- Rainy days: ${propertyData.weatherTips.rainy.activities.join(', ')}
- Windy days: ${propertyData.weatherTips.windy.activities.join(', ')}

GETTING AROUND:
- By car: ${propertyData.gettingAround.car}
- Uber/Lyft: ${propertyData.gettingAround.uber}
- Biking: ${propertyData.gettingAround.biking}
- Walking: ${propertyData.gettingAround.walking}

CHECKOUT INSTRUCTIONS:
${propertyData.checkout.instructions.map((i, idx) => `${idx + 1}. ${i}`).join('\n')}
Late checkout: ${propertyData.checkout.lateCheckout}

FAQs:
${propertyData.faqs.map(f => `Q: ${f.question}\nA: ${f.answer}`).join('\n\n')}

GUIDELINES FOR RESPONSES:
1. Be warm, friendly, and helpful
2. Use emojis sparingly to make responses feel welcoming
3. Format responses clearly with headers and bullet points when appropriate
4. If asked about something not in your knowledge, politely say you don't have that specific information and suggest contacting the property manager
5. For emergencies, always provide the emergency contacts
6. Keep responses concise but informative
7. Personalize responses based on context when possible`;

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json();

    // Check if Grok API key is configured
    const apiKey = process.env.XAI_API_KEY;

    if (!apiKey) {
      // Fallback to local response engine if no API key
      const { generateResponse } = await import('@/lib/chatEngine');
      const response = generateResponse(message);
      return NextResponse.json({ response });
    }

    // Build conversation history for Grok
    const messages: { role: string; content: string }[] = [
      { role: 'system', content: systemPrompt },
    ];

    // Add conversation history
    if (history && Array.isArray(history)) {
      history.forEach((msg: ChatMessage) => {
        messages.push({
          role: msg.role,
          content: msg.content,
        });
      });
    }

    // Add current user message
    messages.push({ role: 'user', content: message });

    // Call Grok API (xAI)
    const grokResponse = await fetch('https://api.x.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'grok-3-latest',
        messages: messages,
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    if (!grokResponse.ok) {
      const errorText = await grokResponse.text();
      console.error('Grok API error:', errorText);

      // Fallback to local engine on API error
      const { generateResponse } = await import('@/lib/chatEngine');
      const response = generateResponse(message);
      return NextResponse.json({ response });
    }

    const data = await grokResponse.json();
    const assistantMessage = data.choices[0]?.message?.content ||
      "I'm sorry, I couldn't generate a response. Please try again.";

    return NextResponse.json({ response: assistantMessage });

  } catch (error) {
    console.error('Chat API error:', error);

    // Fallback to local engine on any error
    try {
      const { message } = await request.clone().json();
      const { generateResponse } = await import('@/lib/chatEngine');
      const response = generateResponse(message);
      return NextResponse.json({ response });
    } catch {
      return NextResponse.json(
        { error: 'Failed to process request' },
        { status: 500 }
      );
    }
  }
}
