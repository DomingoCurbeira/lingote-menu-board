// --- CENTRALIZACIÓN DE DATOS DEL LINGOTE ESPAÑOL ---
export const CATEGORIES = [
  { 
    id: 'lingotes', 
    name: 'NUESTROS LINGOTES', 
    description: 'Tortilla de patata premium sobre base artesanal',
    images: ['/clasico.webp', '/tico.webp', '/patron.webp', '/supremo.webp']
  },
  { 
    id: 'promociones', 
    name: 'COMBOS & PROMOS', 
    description: 'Las mejores combinaciones para ahorrar',
    images: ['/bocata.webp', '/promo-real.webp']
  },
  { 
    id: 'postres', 
    name: 'FIN DE FIESTA', 
    description: 'El cierre perfecto para tu experiencia',
    images: ['/torrijona.webp', '/trifle.webp', '/vasca.webp']
  },
  { 
    id: 'bebidas', 
    name: 'PARA REFRESCAR', 
    description: 'Bebidas naturales y calientes',
    images: ['/cas.webp', '/mora.webp', '/chocolate.webp', '/agua.webp']
  }
];

export const MENU_DATA = {
  lingotes: [
    { id: 1, nombre: "Lingote Clásico", precio: 1300, desc: "Tortilla artesanal, jugosa y dorada con alioli casero.", badge: "TOP VENTAS" },
    { id: 2, nombre: "Lingote Tico", precio: 2000, desc: "Fusión criolla con gallo pinto y natilla.", badge: "NACIONAL" },
    { id: 3, nombre: "Lingote Patrón", precio: 3000, desc: "Cerdo mechado, aguacate y cebolla encurtida.", badge: "PREMIUM" },
    { id: 5, nombre: "Lingote Supremo", precio: 4000, desc: "Pinto, cerdo, aguacate y natilla. La gloria.", badge: "LA BESTIA" },
    { id: 4, nombre: "Bocata Español", precio: 2000, desc: "Tortilla de papa con pan artesanal.", badge: "EL SANDWICH" },
  ],
  promociones: [
    {
      id: 'promo-express',
      nombre: 'EL COMBO BOCATA ⚡',
      precio: 3000,
      precioAnterior: 3400,
      ahorro: 400,
      desc: '1 Bocata Real (Pan Artesanal + Tortilla) + 1 Bebida Natural.',
      badge: 'RÁPIDO'
    },
    {
      id: 'duo-tico',
      nombre: 'EL DÚO TICO',
      precio: 3000,
      precioAnterior: 3950,
      ahorro: 950,
      desc: '1 Lingote Tico + 1 Postre a elegir (Limón o Torrijona).',
      badge: 'LOCAL'
    },
    {
      id: 'PROMO-GOLOSA',
      nombre: 'LA TRILOGIA',
      precio: 4000,
      precioAnterior: 5050,
      ahorro: 1050,
      desc: '1 Lingote Clásico + 1 Bebida + 1 Postre a elegir.',
      badge: 'COMPLETO'
    },
    {
      id: 'PROMO-SOLO',
      nombre: 'EL MENU DEL PATRÓN',
      precio: 5000,
      precioAnterior: 6550,
      ahorro: 1550,
      desc: '1 Lingote Patrón + 1 Bebida + 1 Postre a elegir.',
      badge: 'HAMBRIENTOS'
    },
    {
      id: 'promo-supremo-individual',
      nombre: 'COMBO SUPREMO XL',
      precio: 6000,
      precioAnterior: 7350,
      ahorro: 1350,
      desc: '1 Lingote Supremo + 1 Bebida + 1 Postre a elegir.',
      badge: 'TOP'
    },
    {
      id: 'PROMO-REAL',
      nombre: 'PROMO REAL + REGALÍA',
      precio: 10000,
      precioAnterior: 12700,
      ahorro: 2700,
      desc: '2 Lingotes Supremos + 2 Bebidas + 1 Lingote Clásico GRATIS.',
      badge: 'PARA DOS'
    }
  ],
  postres: [
    { id: 30, nombre: "La Torrijona", precio: 1950, desc: "Torrija de Dona con helado de vainilla.", badge: "ÚNICA" },
    { id: 31, nombre: "Mestizaje Caprichoso", precio: 1950, desc: "Triffle de galleta María y cremoso de limón.", badge: "" },
    { id: 32, nombre: "Lingote Vasco", precio: 3000, desc: "Tarta de Queso Vasca, típica española.", badge: "NUEVO" },
  ],
  bebidas: [
    { id: 11, nombre: "Fresco de Cas", precio: 1400, desc: "100% Natural y refrescante (16oz).", badge: "" },
    { id: 12, nombre: "Mora en Leche", precio: 1600, desc: "Cremosa y dulce tradición.", badge: "" },
    { id: 13, nombre: "Chocolate Caliente", precio: 1600, desc: "Intenso y reconfortante.", badge: "" },
    { id: 14, nombre: "Agua Embotellada", precio: 800, desc: "Fría y pura.", badge: "" },
  ]
};
