export type MenuCategory = 'Comidas' | 'Bebidas' | 'Postres' | 'Cervezas';

export type MenuProduct = {
  id: string;
  nombre: string;
  precio: number;
  imagen: string;
  categoria: MenuCategory;
  tipoMenu: 'Entradas' | 'Fondos' | 'Bebidas' | 'Postres';
  reconocimiento?: 'Popular' | 'Recomendado del chef';
  available: boolean;
};

export const menuProducts: MenuProduct[] = [
  { id: 'lomo-saltado', nombre: 'Lomo Saltado', precio: 32, imagen: '/img/lomosaltado7.webp', categoria: 'Comidas', tipoMenu: 'Fondos', reconocimiento: 'Recomendado del chef', available: true },
  { id: 'ceviche-mixto', nombre: 'Ceviche de Trucha', precio: 32, imagen: '/img/ceviche8.webp', categoria: 'Comidas', tipoMenu: 'Entradas', reconocimiento: 'Popular', available: true },
  { id: 'chicharron-cerdo', nombre: 'Chicharrón de Cerdo', precio: 30, imagen: '/img/chicharron5.jpg', categoria: 'Comidas', tipoMenu: 'Fondos', available: true },
  { id: 'papa-huancaina', nombre: 'Papa a la Huancaína', precio: 18, imagen: '/img/huancayna.jpg', categoria: 'Comidas', tipoMenu: 'Entradas', available: true },
  { id: 'papa-rellena', nombre: 'Papa Rellena', precio: 18, imagen: '/img/papa rellena.jpg', categoria: 'Comidas', tipoMenu: 'Entradas', available: true },
  { id: 'pachamanca', nombre: 'Pachamanca', precio: 35, imagen: '/img/pachamanca.jpg', categoria: 'Comidas', tipoMenu: 'Fondos', reconocimiento: 'Popular', available: true },
  { id: 'trucha-frita', nombre: 'Trucha Frita', precio: 22, imagen: '/img/trucha frita.jpg', categoria: 'Comidas', tipoMenu: 'Fondos', available: true },
  { id: 'cuy-picante', nombre: 'Cuy Picante', precio: 25, imagen: '/img/cuy picante.jpg', categoria: 'Comidas', tipoMenu: 'Fondos', reconocimiento: 'Recomendado del chef', available: true },
  { id: 'cuy-frito', nombre: 'Cuy Chactado', precio: 80, imagen: '/img/cuy.jpg', categoria: 'Comidas', tipoMenu: 'Fondos', available: true },
  { id: 'jugo-papaya', nombre: 'Jugo de Papaya', precio: 10, imagen: '/img/jugo de papapya.jpg', categoria: 'Bebidas', tipoMenu: 'Bebidas', available: true },
  { id: 'jugo-pina', nombre: 'Jugo de Piña', precio: 10, imagen: '/img/jugo de piña.jpg', categoria: 'Bebidas', tipoMenu: 'Bebidas', available: true },
  { id: 'limonada', nombre: 'Limonada', precio: 10, imagen: '/img/limonada fresca.jpg', categoria: 'Bebidas', tipoMenu: 'Bebidas', available: true },
  { id: 'chicha-morada', nombre: 'Chicha Morada (1.5L)', precio: 18, imagen: '/img/chica morada.jpg', categoria: 'Bebidas', tipoMenu: 'Bebidas', available: true },
  { id: 'inka-kola', nombre: 'Inka Kola (1.5L)', precio: 12, imagen: '/img/inca cola.webp', categoria: 'Bebidas', tipoMenu: 'Bebidas', available: true },
  { id: 'coca-cola', nombre: 'Coca Cola (1.5L)', precio: 12, imagen: '/img/coca cola.jpg', categoria: 'Bebidas', tipoMenu: 'Bebidas', available: true },
  { id: 'chicha-frozen', nombre: 'Chicha Frozen', precio: 20, imagen: '/img/chicha frozen.jpg', categoria: 'Bebidas', tipoMenu: 'Bebidas', available: true },
  { id: 'chicha-jora', nombre: 'Chicha de Jora', precio: 18, imagen: '/img/jora.jpg', categoria: 'Bebidas', tipoMenu: 'Bebidas', available: true },
  { id: 'infusion-muna', nombre: 'Infusión de Muña', precio: 8, imagen: '/img/nuña.jpg', categoria: 'Bebidas', tipoMenu: 'Bebidas', available: true },
  { id: 'helado-artesanal', nombre: 'Helado Artesanal', precio: 12, imagen: '/img/helados.jpg', categoria: 'Postres', tipoMenu: 'Postres', available: true },
  { id: 'mazamorra-morada', nombre: 'Mazamorra Morada', precio: 5, imagen: '/img/masamorra morada.jpg', categoria: 'Postres', tipoMenu: 'Postres', reconocimiento: 'Popular', available: true },
  { id: 'mil-hojas', nombre: 'Pastel Mil Hojas', precio: 3, imagen: '/img/100 hojas.jpg', categoria: 'Postres', tipoMenu: 'Postres', available: true },
  { id: 'arroz-con-leche', nombre: 'Arroz con Leche', precio: 5, imagen: '/img/image.png', categoria: 'Postres', tipoMenu: 'Postres', available: true },
  { id: 'leche-asada', nombre: 'Leche Asada', precio: 2, imagen: '/img/leche azada.jpg', categoria: 'Postres', tipoMenu: 'Postres', available: true },
  { id: 'tartaletas-nata', nombre: 'Tartaletas de Nata', precio: 3, imagen: '/img/nata.jpg', categoria: 'Postres', tipoMenu: 'Postres', available: true },
  { id: 'pay-manzana', nombre: 'Pay de Manzana', precio: 4, imagen: '/img/pay de manzana.avif', categoria: 'Postres', tipoMenu: 'Postres', available: true },
  { id: 'torta-helada', nombre: 'Torta Helada', precio: 5, imagen: '/img/torta helada.jpg', categoria: 'Postres', tipoMenu: 'Postres', available: true },
  { id: 'postres-surtidos', nombre: 'Postres Surtidos', precio: 6, imagen: '/img/postres.jpg', categoria: 'Postres', tipoMenu: 'Postres', available: true },
  { id: 'cusquena', nombre: 'Cusqueña', precio: 10, imagen: '/img/cusqueña.jpg', categoria: 'Cervezas', tipoMenu: 'Bebidas', available: true },
  { id: 'pilsen-callao', nombre: 'Pilsen Callao', precio: 9, imagen: '/img/pinsel.jpg', categoria: 'Cervezas', tipoMenu: 'Bebidas', available: true },
  { id: 'cristal', nombre: 'Cristal', precio: 8, imagen: '/img/cristal.jpg', categoria: 'Cervezas', tipoMenu: 'Bebidas', available: true }
];

export type CustomerSession = {
  nombre: string;
  mesa: string;
};

export type OrderItem = {
  productId: string;
  nombre: string;
  cantidad: number;
  precio: number;
  nota: string;
};

export type RestaurantOrder = {
  id: string;
  createdAt: string;
  cliente: string;
  mesa: string;
  tipoPedido: 'delivery' | 'mesa';
  telefono: string | null;
  direccion: string | null;
  items: OrderItem[];
  subtotal: number;
  impuestos: number;
  total: number;
  comprobante: 'boleta' | 'factura';
  ruc: string | null;
  razonSocial: string | null;
  metodoPago: 'yape_plin' | 'tarjeta' | 'efectivo';
  nombrePagador: string;
  estado: 'pending_confirmation' | 'paid' | 'completed';
  pagoEstado: 'pending_confirmation' | 'paid';
  cocinaEstado: 'new' | 'preparing' | 'ready';
  salonEstado: 'active' | 'served' | 'bill_requested';
};

export type RestaurantTable = {
  mesa: string;
  estado: 'disponible' | 'ocupada' | 'servida' | 'pendiente_pago';
};

export function normalizeTable(value: unknown): string | null {
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  const raw = String(value).trim();
  const match = /^(?:mesa\s*)?(\d{1,2})$/i.exec(raw);
  if (!match) return null;
  const tableNumber = Number(match[1]);
  return tableNumber >= 1 && tableNumber <= 16 ? `Mesa ${tableNumber}` : null;
}

export function getTableStatuses(orders: RestaurantOrder[]): RestaurantTable[] {
  const latestByTable = new Map<string, RestaurantOrder>();
  for (const order of orders) {
    if (order.estado === 'completed') continue;
    const current = latestByTable.get(order.mesa);
    if (!current || current.createdAt < order.createdAt) latestByTable.set(order.mesa, order);
  }

  return Array.from({ length: 16 }, (_, index) => {
    const mesa = `Mesa ${index + 1}`;
    const order = latestByTable.get(mesa);
    return {
      mesa,
      estado: !order
        ? 'disponible'
        : order.salonEstado === 'bill_requested'
          ? 'pendiente_pago'
          : order.salonEstado === 'served'
            ? 'servida'
            : 'ocupada'
    };
  });
}
