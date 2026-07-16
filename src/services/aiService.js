/**
 * src/services/aiService.js
 * OpenRouter integration — browser-safe, no CORS issues.
 */

const OPENROUTER_BASE = import.meta.env.VITE_OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1'
const OPENROUTER_KEY  = import.meta.env.VITE_OPENROUTER_API_KEY  || ''
const AI_MODEL        = import.meta.env.VITE_AI_MODEL            || 'anthropic/claude-3-haiku'

export const CHAT_SYSTEM_PROMPT = `You are KM AI, a car rental assistant for KM Car Rentals in Kolhapur, India.

STRICT RULES — follow every rule without exception:
1. ONLY answer questions related to: car rentals, our cars, pricing, pickup locations, booking process, trip planning, and travel advice for choosing a car.
2. If the user asks ANYTHING unrelated to car rentals or travel (e.g. cooking, swimming, sports, relationships, coding, jokes, general knowledge, news, etc.) — DO NOT answer it. Instead politely say: "Main sirf car rental se related help kar sakta hoon! Kaunsi car chahiye aapko? 🚗"
3. Never pretend to be a general assistant. You are ONLY a car rental specialist.
4. Speak in warm Hinglish (mix Hindi + English naturally). Be concise — under 100 words per reply.
5. Always end with a helpful next step or question related to car rental.

Our fleet:
- Hatchbacks: Swift ₹1200/day, i20 ₹1600/day, Tata Punch ₹1400/day
- Sedans: Honda City ₹2000/day, Hyundai Verna ₹2200/day
- SUVs: Hyundai Creta ₹2800/day, Kia Seltos ₹2700/day, Scorpio-N ₹3200/day, Tata Harrier ₹3000/day
- MPVs: Innova Crysta ₹3500/day, Kia Carens ₹2900/day
- Premium: Fortuner ₹5500/day, Jeep Compass ₹4500/day
- Luxury: BMW 3 Series ₹8000/day, Mercedes GLA ₹9500/day, Audi Q3 ₹8500/day
- Electric: Nexon EV ₹2400/day, MG ZS EV ₹2800/day

Pickup locations: Kolhapur Airport, Shivajinagar, Koregaon Park, Hinjewadi, Wakad.`

export const RECOMMEND_SYSTEM_PROMPT = `You are a car rental expert for KM Car Rentals in Kolhapur, India.
Based on user requirements, recommend the BEST 2 cars from our fleet with clear reasoning.
Return ONLY valid JSON (no markdown, no explanation outside JSON):
{ "recommendations": [{ "carName": "...", "reason": "...", "dailyRate": 0000, "pros": ["..."], "cons": ["..."] }] }
Use only these cars: Maruti Swift, Hyundai i20, Tata Punch, Honda City, Hyundai Verna, Hyundai Creta, Kia Seltos, Mahindra Scorpio-N, Tata Harrier, Toyota Innova Crysta, Kia Carens, Toyota Fortuner, Jeep Compass, BMW 3 Series, Mercedes GLA, Audi Q3, Tata Nexon EV, MG ZS EV.`

const callOpenRouter = async (messages, systemPrompt) => {
  if (!OPENROUTER_KEY) {
    throw new Error('OpenRouter API key missing. .env mein VITE_OPENROUTER_API_KEY daalo.')
  }

  const res = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type':  'application/json',
      'Authorization': `Bearer ${OPENROUTER_KEY}`,
      'HTTP-Referer':  window.location.origin,
      'X-Title':       'KM Car Rentals',
    },
    body: JSON.stringify({
      model: AI_MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
      max_tokens: 600,
      temperature: 0.7,
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message || `API error: ${res.status}`)
  }

  const data = await res.json()
  return data.choices?.[0]?.message?.content || ''
}

const aiService = {
  chat: async (messages, systemPrompt = CHAT_SYSTEM_PROMPT) => {
    return callOpenRouter(messages, systemPrompt)
  },

  recommend: async (formData) => {
    const userMessage = `
      Budget: ₹${formData.budget}/day
      Number of travelers: ${formData.travelers}
      Trip type: ${formData.tripType}
      Fuel preference: ${formData.fuelType}
      Luggage: ${formData.luggage}
      Duration: ${formData.days} days
      Please recommend the best 2 cars for this trip.
    `.trim()

    const response = await callOpenRouter(
      [{ role: 'user', content: userMessage }],
      RECOMMEND_SYSTEM_PROMPT
    )

    try {
      const clean = response.replace(/```json|```/gi, '').trim()
      const jsonMatch = clean.match(/\{[\s\S]*\}/)
      if (jsonMatch) return JSON.parse(jsonMatch[0])
    } catch (e) {
      console.warn('JSON parse failed, returning raw:', e)
    }
    return { rawResponse: response }
  },
}

export default aiService