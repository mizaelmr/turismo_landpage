import type { Locale } from "@/_content/i18n";

// Série de tutoriais em vídeo (narrados em português), um por parte do painel.
// Arquivos em public/primeiros-passos/tutoriais/<id>.mp4 e <id>.jpg (capa).
// Gerados em onboarding/tutoriais (lib/gravador.mjs + lib/editor.py).
export type Tutorial = { id: string; segundos: number; titulo: Record<Locale, string>; resumo: Record<Locale, string> };

export const tutoriais: Tutorial[] = [
  {
    id: "01-onibus",
    segundos: 92,
    titulo: { pt: "Cadastre seu ônibus e o mapa de poltronas", es: "Registre su bus y el mapa de asientos", en: "Add your bus and seat map" },
    resumo: { pt: "Tipo, placa, classe e o mapa que se monta sozinho.", es: "Tipo, placa, clase y el mapa que se arma solo.", en: "Type, plate, class and a map that builds itself." },
  },
  {
    id: "02-cidades-destinos",
    segundos: 151,
    titulo: { pt: "Cidades, rotas e destinos", es: "Ciudades, rutas y destinos", en: "Cities, routes and destinations" },
    resumo: { pt: "Pontos de embarque, rotas com horários e destinos.", es: "Puntos de embarque, rutas con horarios y destinos.", en: "Boarding points, timed routes and destinations." },
  },
  {
    id: "03-pacote",
    segundos: 119,
    titulo: { pt: "Crie seu primeiro pacote", es: "Cree su primer paquete", en: "Create your first package" },
    resumo: { pt: "Datas, rota, preços com desconto no PIX e descrição pela IA.", es: "Fechas, ruta, precios con descuento PIX y descripción con IA.", en: "Dates, route, prices with PIX discount and an AI description." },
  },
  {
    id: "04-site",
    segundos: 107,
    titulo: { pt: "Personalize o seu site", es: "Personalice su sitio", en: "Customize your website" },
    resumo: { pt: "Logo, textos, Google e banners da página inicial.", es: "Logo, textos, Google y banners de la portada.", en: "Logo, texts, Google and homepage banners." },
  },
  {
    id: "05-pagamentos",
    segundos: 76,
    titulo: { pt: "Receba pelo site: PIX e cartão", es: "Cobre en el sitio: PIX y tarjeta", en: "Get paid online: PIX and card" },
    resumo: { pt: "Chave PIX e conexão com Mercado Pago ou Stripe.", es: "Clave PIX y conexión con Mercado Pago o Stripe.", en: "PIX key and Mercado Pago or Stripe connection." },
  },
  {
    id: "06-reservas",
    segundos: 106,
    titulo: { pt: "Reservas e passageiros", es: "Reservas y pasajeros", en: "Bookings and passengers" },
    resumo: { pt: "Lance vendas feitas fora do site e imprima o comprovante.", es: "Registre ventas hechas fuera del sitio e imprima el comprobante.", en: "Record offline sales and print the receipt." },
  },
  {
    id: "07-embarque",
    segundos: 58,
    titulo: { pt: "Embarque por QR Code", es: "Embarque con código QR", en: "QR code boarding" },
    resumo: { pt: "Leia o cartão de embarque pela câmera do celular.", es: "Lea la tarjeta de embarque con la cámara del celular.", en: "Scan the boarding pass with your phone camera." },
  },
  {
    id: "08-whatsapp",
    segundos: 66,
    titulo: { pt: "WhatsApp automático (Pro+)", es: "WhatsApp automático (Pro+)", en: "Automatic WhatsApp (Pro+)" },
    resumo: { pt: "Mensagens com o nome e o número da sua agência.", es: "Mensajes con el nombre y el número de su agencia.", en: "Messages with your agency's name and number." },
  },
  {
    id: "09-contrato",
    segundos: 86,
    titulo: { pt: "Contrato de viagem", es: "Contrato de viaje", en: "Travel contract" },
    resumo: { pt: "O cliente aceita o seu contrato ao reservar; a IA ajusta o texto.", es: "El cliente acepta su contrato al reservar; la IA ajusta el texto.", en: "Customers accept your contract when booking; AI adapts the text." },
  },
  {
    id: "10-resultado",
    segundos: 75,
    titulo: { pt: "Resultado por pacote", es: "Resultado por paquete", en: "Results per package" },
    resumo: { pt: "Lucro de cada viagem, custos e o caixa da empresa.", es: "Ganancia de cada viaje, costos y la caja de la empresa.", en: "Profit per trip, costs and the company reserve." },
  },
  {
    id: "11-aparencia",
    segundos: 64,
    titulo: { pt: "Aparência do site", es: "Apariencia del sitio", en: "Website appearance" },
    resumo: { pt: "Tema, cores, fonte e cantos com a cara da sua agência.", es: "Tema, colores, fuente y bordes con el estilo de su agencia.", en: "Theme, colors, font and corners in your agency's style." },
  },
];

export type TextosTutoriais = {
  eyebrow: string;
  titulo: string;
  texto: string;
  aviso: string | null;
  tutorial: string;
  assistindo: string;
  proximo: string;
  total: string;
};

export const textosTutoriais: Record<Locale, TextosTutoriais> = {
  pt: {
    eyebrow: "Tutoriais em vídeo",
    titulo: "Cada parte do painel, em poucos minutos.",
    texto: "Onze vídeos curtos e narrados, gravados no próprio sistema. Assista na ordem ou vá direto ao que você precisa agora.",
    aviso: null,
    tutorial: "Tutorial",
    assistindo: "Assistindo",
    proximo: "A seguir",
    total: "11 vídeos · 17 min no total",
  },
  es: {
    eyebrow: "Tutoriales en video",
    titulo: "Cada parte del panel, en pocos minutos.",
    texto: "Once videos cortos y narrados, grabados en el propio sistema. Mírelos en orden o vaya directo a lo que necesita ahora.",
    aviso: "Videos narrados en portugués",
    tutorial: "Tutorial",
    assistindo: "Viendo",
    proximo: "A continuación",
    total: "11 videos · 17 min en total",
  },
  en: {
    eyebrow: "Video tutorials",
    titulo: "Every part of the dashboard, in a few minutes.",
    texto: "Eleven short narrated videos, recorded in the system itself. Watch them in order or jump to what you need right now.",
    aviso: "Videos narrated in Portuguese",
    tutorial: "Tutorial",
    assistindo: "Watching",
    proximo: "Up next",
    total: "11 videos · 17 min in total",
  },
};
