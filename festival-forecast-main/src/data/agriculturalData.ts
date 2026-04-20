export interface Product {
  id: string;
  name: string;
  emoji: string;
  unit: string;
}

export interface Festival {
  name: string;
  month: number;
  tamilName: string;
  description: string;
  keyProducts: string[];
}

export interface MonthlyData {
  month: string;
  monthIndex: number;
  demand: number;
  predictedDemand: number;
  rainfall: number;
  marketPrice: number;
  isFestival: boolean;
  festivalName?: string;
}

export interface Recommendation {
  product: string;
  action: "increase" | "decrease" | "maintain";
  confidence: number;
  reason: string;
  predictedDemand: number;
  avgDemand: number;
}

export const PRODUCTS: Product[] = [
  { id: "banana", name: "Banana", emoji: "🍌", unit: "tonnes" },
  { id: "coconut", name: "Coconut", emoji: "🥥", unit: "tonnes" },
  { id: "sugarcane", name: "Sugarcane", emoji: "🎋", unit: "tonnes" },
  { id: "flowers", name: "Flowers", emoji: "🌸", unit: "tonnes" },
  { id: "rice", name: "Rice", emoji: "🌾", unit: "tonnes" },
  { id: "turmeric", name: "Turmeric", emoji: "✨", unit: "tonnes" },
];

export const FESTIVALS: Festival[] = [
  { name: "Pongal", month: 1, tamilName: "பொங்கல்", description: "Harvest festival celebrating the Sun God", keyProducts: ["rice", "sugarcane", "turmeric", "banana"] },
  { name: "Tamil New Year", month: 4, tamilName: "தமிழ் புத்தாண்டு", description: "Beginning of the Tamil calendar year", keyProducts: ["flowers", "banana", "coconut", "turmeric"] },
  { name: "Aadi Perukku", month: 8, tamilName: "ஆடிப்பெருக்கு", description: "Festival celebrating the abundance of water", keyProducts: ["banana", "coconut", "flowers", "rice"] },
  { name: "Vinayagar Chaturthi", month: 9, tamilName: "விநாயகர் சதுர்த்தி", description: "Birthday of Lord Ganesha", keyProducts: ["coconut", "banana", "flowers", "sugarcane"] },
  { name: "Deepavali", month: 10, tamilName: "தீபாவளி", description: "Festival of lights", keyProducts: ["flowers", "banana", "coconut", "rice"] },
  { name: "Karthigai Deepam", month: 12, tamilName: "கார்த்திகை தீபம்", description: "Festival of lamps", keyProducts: ["flowers", "coconut", "banana", "rice"] },
];

export const DISTRICTS = [
  "All Districts", "Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem",
  "Tirunelveli", "Erode", "Vellore", "Thoothukudi", "Thanjavur",
  "Dindigul", "Kanchipuram", "Cuddalore", "Nagapattinam",
];

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function generateMonthlyData(productId: string): MonthlyData[] {
  const baseDemand: Record<string, number> = {
    banana: 450, coconut: 380, sugarcane: 300, flowers: 250, rice: 520, turmeric: 180,
  };
  const base = baseDemand[productId] || 300;
  const festivalMonths = new Map(FESTIVALS.map(f => [f.month, f.name]));

  return MONTH_NAMES.map((month, i) => {
    const monthNum = i + 1;
    const isFestival = festivalMonths.has(monthNum);
    const festivalBoost = isFestival ? (Math.random() * 0.4 + 0.3) : 0;
    const seasonal = Math.sin((monthNum / 12) * Math.PI * 2) * 0.15;
    const noise = (Math.random() - 0.5) * 0.2;
    const demand = Math.round(base * (1 + festivalBoost + seasonal + noise));
    const predictedDemand = Math.round(demand * (1 + (Math.random() - 0.5) * 0.1));
    const rainfall = Math.round(40 + Math.random() * 200 + (monthNum >= 6 && monthNum <= 11 ? 100 : 0));
    const marketPrice = Math.round((base / 10) * (1 + festivalBoost * 0.5 + (Math.random() - 0.5) * 0.3));

    return {
      month, monthIndex: monthNum, demand, predictedDemand,
      rainfall, marketPrice, isFestival,
      festivalName: festivalMonths.get(monthNum),
    };
  });
}

export function getProductData(productId: string): MonthlyData[] {
  return generateMonthlyData(productId);
}

export function getRecommendation(productId: string, data: MonthlyData[]): Recommendation {
  const product = PRODUCTS.find(p => p.id === productId)!;
  const avgDemand = data.reduce((s, d) => s + d.demand, 0) / data.length;
  const upcomingFestivals = data.filter(d => d.isFestival);
  const avgFestivalDemand = upcomingFestivals.length > 0
    ? upcomingFestivals.reduce((s, d) => s + d.predictedDemand, 0) / upcomingFestivals.length
    : avgDemand;
  const ratio = avgFestivalDemand / avgDemand;

  let action: "increase" | "decrease" | "maintain";
  let reason: string;
  if (ratio > 1.2) {
    action = "increase";
    reason = `Festival demand for ${product.name} is ${Math.round((ratio - 1) * 100)}% above average. Key festivals: ${upcomingFestivals.map(f => f.festivalName).join(", ")}.`;
  } else if (ratio < 0.85) {
    action = "decrease";
    reason = `Predicted demand for ${product.name} is below average by ${Math.round((1 - ratio) * 100)}%.`;
  } else {
    action = "maintain";
    reason = `Demand for ${product.name} is stable around the average level.`;
  }

  return {
    product: product.name, action, confidence: Math.round(70 + Math.random() * 25),
    reason, predictedDemand: Math.round(avgFestivalDemand), avgDemand: Math.round(avgDemand),
  };
}
