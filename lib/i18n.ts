export type Language = 'es' | 'en';

export const translations = {
  es: {
    nav: {
      menu: 'Menú',
      about: 'Nosotros',
      hours: 'Horarios',
    },
    hero: {
      eyebrow: 'Cafetería',
      tagline: 'Donde el café\nse convierte\nen ritual',
      subtitle: 'Repostería artesanal · Café de especialidad · Limón Centro',
      cta: 'Ver menú',
    },
    about: {
      title: 'Un rincón para\ndetenerse',
      paragraph:
        'En Stecafe, cada taza cuenta una historia. Nacidos en el corazón de Limón Centro, somos ese espacio donde el aroma del café recién molido se mezcla con la calidez del Caribe. Un lugar para leer, conversar, o simplemente existir.',
      cards: [
        {
          icon: 'flame',
          title: 'Ambiente acogedor',
          desc: 'Madera oscura, luz cálida y la brisa caribeña.',
        },
        {
          icon: 'leaf',
          title: 'Repostería artesanal',
          desc: 'Elaborada con amor cada mañana.',
        },
        {
          icon: 'cup',
          title: 'Café de especialidad',
          desc: 'Granos seleccionados, preparación cuidadosa.',
        },
      ],
    },
    menu: {
      title: 'Nuestra carta',
      categories: [
        {
          id: 'hot',
          label: 'Bebidas calientes',
          items: [
            { name: 'Espresso', desc: 'Concentrado puro, carácter intenso', price: '₡ —' },
            { name: 'Americano', desc: 'Espresso con agua caliente', price: '₡ —' },
            { name: 'Cappuccino', desc: 'Espresso, leche vaporizada, espuma', price: '₡ —' },
            { name: 'Café con leche', desc: 'Suave y reconfortante', price: '₡ —' },
            { name: 'Chocolate caliente', desc: 'Cacao puro, toque de vainilla', price: '₡ —' },
          ],
        },
        {
          id: 'cold',
          label: 'Bebidas frías',
          items: [
            { name: 'Cold Brew', desc: 'Infusión lenta, 18 horas', price: '₡ —' },
            { name: 'Frappé artesanal', desc: 'Café, hielo, crema batida', price: '₡ —' },
            { name: 'Limonada de café', desc: 'Limón Caribe, espresso, miel', price: '₡ —' },
            { name: 'Té helado', desc: 'Infusiones de temporada', price: '₡ —' },
          ],
        },
        {
          id: 'pastries',
          label: 'Repostería',
          items: [
            {
              name: 'Rollito de parmesano',
              desc: 'Masa hojaldrada, parmesano curado, hierbas frescas',
              price: '₡ —',
            },
            {
              name: 'Pastel de zanahoria',
              desc: 'Zanahoria fresca, canela, glaseado de queso crema',
              price: '₡ —',
            },
            {
              name: 'Crocante alemán',
              desc: 'Masa de almendras, caramelo tostado',
              price: '₡ —',
            },
            {
              name: 'Italiano',
              desc: 'Bizcocho suave, crema pastelera, fruta fresca',
              price: '₡ —',
            },
          ],
        },
        {
          id: 'food',
          label: 'Comidas',
          items: [
            {
              name: 'Sándwich tostado',
              desc: 'Pan artesanal, queso fundido, tomate asado',
              price: '₡ —',
            },
            {
              name: 'Tostada de aguacate',
              desc: 'Pan de masa madre, aguacate, semillas, chile',
              price: '₡ —',
            },
            {
              name: 'Bowl de granola',
              desc: 'Avena, fruta tropical, miel de caña',
              price: '₡ —',
            },
          ],
        },
      ],
    },
    gallery: {
      title: 'La atmósfera',
      captions: [
        'Mañanas lentas',
        'Luz de tarde',
        'El rincón secreto',
        'Repostería fresca',
        'Café en proceso',
        'Conexiones reales',
      ],
    },
    hours: {
      title: 'Horarios &\nubicación',
      address: 'Centro de Limón, Limón, Costa Rica',
      schedule: [
        { day: 'Lunes – Viernes', time: '7:00 am – 8:00 pm' },
        { day: 'Sábado', time: '8:00 am – 9:00 pm' },
        { day: 'Domingo', time: '9:00 am – 6:00 pm' },
      ],
      mapNote: 'Limón Centro, frente al Parque Vargas',
    },
    whatsapp: { label: 'WhatsApp' },
    footer: {
      tagline: 'Café, comunidad y el Caribe.',
      instagram: '@cafeteria_stecafe',
      copyright: '© 2025 Cafetería Stecafe. Todos los derechos reservados.',
    },
  },

  en: {
    nav: {
      menu: 'Menu',
      about: 'About',
      hours: 'Hours',
    },
    hero: {
      eyebrow: 'Cafetería',
      tagline: 'Where coffee\nbecomes\nritual',
      subtitle: 'Artisan pastries · Specialty coffee · Limón Centro',
      cta: 'See menu',
    },
    about: {
      title: 'A corner to\nslow down',
      paragraph:
        'At Stecafe, every cup tells a story. Born in the heart of Limón Centro, we are that space where the aroma of freshly ground coffee blends with the warmth of the Caribbean. A place to read, connect, or simply be.',
      cards: [
        {
          icon: 'flame',
          title: 'Cozy atmosphere',
          desc: 'Dark wood, warm light and the Caribbean breeze.',
        },
        {
          icon: 'leaf',
          title: 'Artisan pastries',
          desc: 'Crafted with love every morning.',
        },
        {
          icon: 'cup',
          title: 'Specialty coffee',
          desc: 'Selected beans, careful preparation.',
        },
      ],
    },
    menu: {
      title: 'Our menu',
      categories: [
        {
          id: 'hot',
          label: 'Hot drinks',
          items: [
            { name: 'Espresso', desc: 'Pure concentrate, intense character', price: '₡ —' },
            { name: 'Americano', desc: 'Espresso with hot water', price: '₡ —' },
            { name: 'Cappuccino', desc: 'Espresso, steamed milk, foam', price: '₡ —' },
            { name: 'Café con leche', desc: 'Soft and comforting', price: '₡ —' },
            { name: 'Hot chocolate', desc: 'Pure cacao, hint of vanilla', price: '₡ —' },
          ],
        },
        {
          id: 'cold',
          label: 'Cold drinks',
          items: [
            { name: 'Cold Brew', desc: 'Slow infusion, 18 hours', price: '₡ —' },
            { name: 'Artisan frappé', desc: 'Coffee, ice, whipped cream', price: '₡ —' },
            { name: 'Coffee lemonade', desc: 'Caribbean lime, espresso, honey', price: '₡ —' },
            { name: 'Iced tea', desc: 'Seasonal infusions', price: '₡ —' },
          ],
        },
        {
          id: 'pastries',
          label: 'Pastries',
          items: [
            {
              name: 'Parmesan roll',
              desc: 'Puff pastry, aged parmesan, fresh herbs',
              price: '₡ —',
            },
            {
              name: 'Carrot cake',
              desc: 'Fresh carrot, cinnamon, cream cheese glaze',
              price: '₡ —',
            },
            {
              name: 'German crunchy',
              desc: 'Almond dough, toasted caramel',
              price: '₡ —',
            },
            {
              name: 'Italiano',
              desc: 'Light sponge, pastry cream, fresh fruit',
              price: '₡ —',
            },
          ],
        },
        {
          id: 'food',
          label: 'Food',
          items: [
            {
              name: 'Toasted sandwich',
              desc: 'Artisan bread, melted cheese, roasted tomato',
              price: '₡ —',
            },
            {
              name: 'Avocado toast',
              desc: 'Sourdough, avocado, seeds, chili',
              price: '₡ —',
            },
            {
              name: 'Granola bowl',
              desc: 'Oats, tropical fruit, sugarcane honey',
              price: '₡ —',
            },
          ],
        },
      ],
    },
    gallery: {
      title: 'The atmosphere',
      captions: [
        'Slow mornings',
        'Afternoon light',
        'The secret corner',
        'Fresh pastries',
        'Coffee in progress',
        'Real connections',
      ],
    },
    hours: {
      title: 'Hours &\nlocation',
      address: 'Downtown Limón, Limón, Costa Rica',
      schedule: [
        { day: 'Monday – Friday', time: '7:00 am – 8:00 pm' },
        { day: 'Saturday', time: '8:00 am – 9:00 pm' },
        { day: 'Sunday', time: '9:00 am – 6:00 pm' },
      ],
      mapNote: 'Limón Centro, across from Parque Vargas',
    },
    whatsapp: { label: 'WhatsApp' },
    footer: {
      tagline: 'Coffee, community and the Caribbean.',
      instagram: '@cafeteria_stecafe',
      copyright: '© 2025 Cafetería Stecafe. All rights reserved.',
    },
  },
} as const;

export type T = typeof translations['es'];
