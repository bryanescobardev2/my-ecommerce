const img = (id, w = 600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const heroImage = img('1441986300917-64674bd600d8', 1200)

export const categories = [
  { id: 'tecnologia', name: 'Tecnología', items: 120, image: img('1498049794561-7780e7231661') },
  { id: 'moda', name: 'Moda', items: 340, image: img('1445205170230-053b83016050') },
  { id: 'hogar', name: 'Hogar', items: 210, image: img('1484101403633-562f891dc89a') },
  { id: 'deportes', name: 'Deportes', items: 95, image: img('1517836357463-d25dfeac3438') },
]

export const products = [
  { id: 1, name: 'Audífonos Inalámbricos', category: 'Tecnología', price: 89.99, oldPrice: 119.99, rating: 4.8, image: img('1505740420928-5e560c06d30e') },
  { id: 2, name: 'Reloj Minimalista', category: 'Accesorios', price: 149.0, rating: 4.6, image: img('1523275335684-37898b6baf30') },
  { id: 3, name: 'Tenis Urbanos', category: 'Moda', price: 74.5, oldPrice: 99.0, rating: 4.7, image: img('1542291026-7eec264c27ff') },
  { id: 4, name: 'Cámara Instantánea', category: 'Tecnología', price: 129.0, rating: 4.5, image: img('1526170375885-4d8ecf77b99f') },
  { id: 5, name: 'Lentes de Sol', category: 'Accesorios', price: 39.99, rating: 4.4, image: img('1572635196237-14b3f281503f') },
  { id: 6, name: 'Mochila de Viaje', category: 'Moda', price: 59.0, oldPrice: 79.0, rating: 4.9, image: img('1553062407-98eeb64c6a62') },
  { id: 7, name: 'Perfume Clásico', category: 'Belleza', price: 64.0, rating: 4.6, image: img('1541643600914-78b084683601') },
  { id: 8, name: 'Laptop Ultradelgada', category: 'Tecnología', price: 899.0, oldPrice: 1049.0, rating: 4.8, image: img('1496181133206-80ce9b88a853') },
]

export const benefits = [
  { icon: 'truck', title: 'Envío gratis', text: 'En compras mayores a $50 a todo el país.' },
  { icon: 'lock', title: 'Pago seguro', text: 'Tus datos protegidos con cifrado de extremo a extremo.' },
  { icon: 'refresh', title: 'Devoluciones fáciles', text: 'Tienes 30 días para cambiar o devolver tu pedido.' },
  { icon: 'chat', title: 'Soporte 24/7', text: 'Te ayudamos por chat, correo o WhatsApp.' },
]
