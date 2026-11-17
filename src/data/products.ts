
export interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Espiral plástico",
    category: "Encuadernación",
    description: "Espiral para encuadernación de documentos.",
    price: 2500,
    image: "📘",
  },
  {
    id: 2,
    name: "Carátula transparente",
    category: "Accesorios",
    description: "Cubierta para proteger tus documentos.",
    price: 1500,
    image: "📄",
  },
  {
    id: 3,
    name: "Pasta para encuadernación",
    category: "Encuadernación",
    description: "Cubierta resistente para trabajos y documentos.",
    price: 3500,
    image: "📚",
  },
  {
    id: 4,
    name: "Digitalización de documentos",
    category: "Digitalización",
    description: "Servicio de conversión de documentos a PDF.",
    price: 0,
    image: "🖨️",
  },
];
