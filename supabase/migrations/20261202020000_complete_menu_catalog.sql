insert into public.menu_items (id, name, category, price, image)
values
  ('lomo-saltado', 'Lomo Saltado', 'Comidas', 32, '/img/lomosaltado7.webp'),
  ('ceviche-mixto', 'Ceviche de Trucha', 'Comidas', 32, '/img/ceviche8.webp'),
  ('chicharron-cerdo', 'Chicharrón de Cerdo', 'Comidas', 30, '/img/chicharron5.jpg'),
  ('papa-huancaina', 'Papa a la Huancaína', 'Comidas', 18, '/img/huancayna.jpg'),
  ('papa-rellena', 'Papa Rellena', 'Comidas', 18, '/img/papa rellena.jpg'),
  ('pachamanca', 'Pachamanca', 'Comidas', 35, '/img/pachamanca.jpg'),
  ('trucha-frita', 'Trucha Frita', 'Comidas', 22, '/img/trucha frita.jpg'),
  ('cuy-picante', 'Cuy Picante', 'Comidas', 25, '/img/cuy picante.jpg'),
  ('cuy-frito', 'Cuy Chactado', 'Comidas', 80, '/img/cuy.jpg'),
  ('jugo-papaya', 'Jugo de Papaya', 'Bebidas', 10, '/img/jugo de papapya.jpg'),
  ('jugo-pina', 'Jugo de Piña', 'Bebidas', 10, '/img/jugo de piña.jpg'),
  ('limonada', 'Limonada', 'Bebidas', 10, '/img/limonada fresca.jpg'),
  ('chicha-morada', 'Chicha Morada (1.5L)', 'Bebidas', 18, '/img/chica morada.jpg'),
  ('inka-kola', 'Inka Kola (1.5L)', 'Bebidas', 12, '/img/inca cola.webp'),
  ('coca-cola', 'Coca Cola (1.5L)', 'Bebidas', 12, '/img/coca cola.jpg'),
  ('chicha-frozen', 'Chicha Frozen', 'Bebidas', 20, '/img/chicha frozen.jpg'),
  ('chicha-jora', 'Chicha de Jora', 'Bebidas', 18, '/img/jora.jpg'),
  ('infusion-muna', 'Infusión de Muña', 'Bebidas', 8, '/img/nuña.jpg'),
  ('helado-artesanal', 'Helado Artesanal', 'Postres', 12, '/img/helados.jpg'),
  ('mazamorra-morada', 'Mazamorra Morada', 'Postres', 5, '/img/masamorra morada.jpg'),
  ('mil-hojas', 'Pastel Mil Hojas', 'Postres', 3, '/img/100 hojas.jpg'),
  ('arroz-con-leche', 'Arroz con Leche', 'Postres', 5, '/img/image.png'),
  ('leche-asada', 'Leche Asada', 'Postres', 2, '/img/leche azada.jpg'),
  ('tartaletas-nata', 'Tartaletas de Nata', 'Postres', 3, '/img/nata.jpg'),
  ('pay-manzana', 'Pay de Manzana', 'Postres', 4, '/img/pay de manzana.avif'),
  ('torta-helada', 'Torta Helada', 'Postres', 5, '/img/torta helada.jpg'),
  ('postres-surtidos', 'Postres Surtidos', 'Postres', 6, '/img/postres.jpg'),
  ('cusquena', 'Cusqueña', 'Cervezas', 10, '/img/cusqueña.jpg'),
  ('pilsen-callao', 'Pilsen Callao', 'Cervezas', 9, '/img/pinsel.jpg'),
  ('cristal', 'Cristal', 'Cervezas', 8, '/img/cristal.jpg')
on conflict (id) do update set
  name = excluded.name,
  category = excluded.category,
  price = excluded.price,
  image = excluded.image;

delete from public.menu_items
where id = 'corona-extra';
