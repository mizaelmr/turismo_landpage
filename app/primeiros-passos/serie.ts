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
    segundos: 86,
    titulo: { pt: "Cidades de embarque e destinos", es: "Ciudades de embarque y destinos", en: "Boarding cities and destinations" },
    resumo: { pt: "De onde o ônibus sai e para onde ele vai.", es: "De dónde sale el bus y adónde va.", en: "Where the bus leaves from and where it goes." },
  },
  {
    id: "03-pacote",
    segundos: 89,
    titulo: { pt: "Crie seu primeiro pacote", es: "Cree su primer paquete", en: "Create your first package" },
    resumo: { pt: "Datas, valor, vagas e descrição caprichada pela IA.", es: "Fechas, precio, plazas y descripción mejorada con IA.", en: "Dates, price, seats and a description polished by AI." },
  },
  {
    id: "04-site",
    segundos: 102,
    titulo: { pt: "Personalize o seu site", es: "Personalice su sitio", en: "Customize your website" },
    resumo: { pt: "Logo, textos, Google e banners da página inicial.", es: "Logo, textos, Google y banners de la portada.", en: "Logo, texts, Google and homepage banners." },
  },
  {
    id: "05-pagamentos",
    segundos: 72,
    titulo: { pt: "Receba pelo site: PIX e cartão", es: "Cobre en el sitio: PIX y tarjeta", en: "Get paid online: PIX and card" },
    resumo: { pt: "Chave PIX e conexão com Stripe ou Mercado Pago.", es: "Clave PIX y conexión con Stripe o Mercado Pago.", en: "PIX key and Stripe or Mercado Pago connection." },
  },
  {
    id: "06-reservas",
    segundos: 97,
    titulo: { pt: "Reservas e passageiros", es: "Reservas y pasajeros", en: "Bookings and passengers" },
    resumo: { pt: "Acompanhe as vendas e lance as feitas fora do site.", es: "Siga las ventas y registre las hechas fuera del sitio.", en: "Track sales and record the ones made offline." },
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
    titulo: "Cada parte do painel, em menos de 2 minutos.",
    texto: "Oito vídeos curtos e narrados, gravados no próprio sistema. Assista na ordem ou vá direto ao que você precisa agora.",
    aviso: null,
    tutorial: "Tutorial",
    assistindo: "Assistindo",
    proximo: "A seguir",
    total: "8 vídeos · 11 min no total",
  },
  es: {
    eyebrow: "Tutoriales en video",
    titulo: "Cada parte del panel, en menos de 2 minutos.",
    texto: "Ocho videos cortos y narrados, grabados en el propio sistema. Mírelos en orden o vaya directo a lo que necesita ahora.",
    aviso: "Videos narrados en portugués",
    tutorial: "Tutorial",
    assistindo: "Viendo",
    proximo: "A continuación",
    total: "8 videos · 11 min en total",
  },
  en: {
    eyebrow: "Video tutorials",
    titulo: "Every part of the dashboard, in under 2 minutes.",
    texto: "Eight short narrated videos, recorded in the system itself. Watch them in order or jump to what you need right now.",
    aviso: "Videos narrated in Portuguese",
    tutorial: "Tutorial",
    assistindo: "Watching",
    proximo: "Up next",
    total: "8 videos · 11 min in total",
  },
};
