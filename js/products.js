// Data produk FROSTA. Gambar disimpan terpisah di assets/images/.
const PRODUCTS = [
  {
    "id": 1,
    "name": "Nugget Ayam",
    "emoji": "🍗",
    "category": "Ayam & Olahan",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 22000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 41000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 79000
      }
    ],
    "image": "assets/images/nugget-ayam.webp"
  },
  {
    "id": 2,
    "name": "Nugget Ikan",
    "emoji": "🐟",
    "category": "Seafood",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 24000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 45000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 87000
      }
    ],
    "image": "assets/images/nugget-ikan.jpg"
  },
  {
    "id": 3,
    "name": "Sosis Ayam",
    "emoji": "🌭",
    "category": "Ayam & Olahan",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 18000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 34000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 65000
      }
    ],
    "image": "assets/images/sosis-ayam.webp"
  },
  {
    "id": 4,
    "name": "Sosis Sapi",
    "emoji": "🌭",
    "category": "Daging & Bakso",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 23000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 44000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 85000
      }
    ],
    "image": "assets/images/sosis-sapi.webp"
  },
  {
    "id": 5,
    "name": "Bakso Sapi",
    "emoji": "🍡",
    "category": "Daging & Bakso",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 25000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 48000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 92000
      }
    ],
    "image": "assets/images/bakso-sapi.webp"
  },
  {
    "id": 6,
    "name": "Bakso Ayam",
    "emoji": "🍡",
    "category": "Daging & Bakso",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 19000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 36000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 69000
      }
    ],
    "image": "assets/images/bakso-ayam.webp"
  },
  {
    "id": 7,
    "name": "Bakso Ikan",
    "emoji": "🐟",
    "category": "Seafood",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 22000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 42000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 80000
      }
    ],
    "image": "assets/images/bakso-ikan.jpg"
  },
  {
    "id": 8,
    "name": "Dimsum Ayam",
    "emoji": "🥟",
    "category": "Dimsum & Siap Saji",
    "variants": [
      {
        "label": "10 pcs",
        "weight": 10,
        "price": 22000
      },
      {
        "label": "20 pcs",
        "weight": 20,
        "price": 42000
      },
      {
        "label": "40 pcs",
        "weight": 40,
        "price": 79000
      }
    ],
    "image": "assets/images/dimsum-ayam.jpg"
  },
  {
    "id": 9,
    "name": "Dimsum Udang",
    "emoji": "🥟",
    "category": "Dimsum & Siap Saji",
    "variants": [
      {
        "label": "10 pcs",
        "weight": 10,
        "price": 28000
      },
      {
        "label": "20 pcs",
        "weight": 20,
        "price": 54000
      },
      {
        "label": "40 pcs",
        "weight": 40,
        "price": 102000
      }
    ],
    "image": "assets/images/dimsum-udang.webp"
  },
  {
    "id": 10,
    "name": "Siomai Ikan",
    "emoji": "🥟",
    "category": "Seafood",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 24000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 46000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 88000
      }
    ],
    "image": "assets/images/siomay-ikan.webp"
  },
  {
    "id": 11,
    "name": "Kentang Goreng Beku",
    "emoji": "🍟",
    "category": "Camilan Beku",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 16000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 30000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 57000
      }
    ],
    "image": "assets/images/kentang-goreng.webp"
  },
  {
    "id": 12,
    "name": "Tempura Ikan",
    "emoji": "🍤",
    "category": "Seafood",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 23000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 44000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 85000
      }
    ],
    "image": "assets/images/tempura-ikan.jpg"
  },
  {
    "id": 13,
    "name": "Otak-otak Ikan",
    "emoji": "🐟",
    "category": "Seafood",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 22000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 42000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 80000
      }
    ],
    "image": "assets/images/otak-otak-ikan.webp"
  },
  {
    "id": 14,
    "name": "Crab Stick",
    "emoji": "🦀",
    "category": "Seafood",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 26000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 50000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 96000
      }
    ],
    "image": "assets/images/crab-stick.webp"
  },
  {
    "id": 15,
    "name": "Fish Roll",
    "emoji": "🍥",
    "category": "Seafood",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 24000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 46000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 88000
      }
    ],
    "image": "assets/images/fish-roll.jpg"
  },
  {
    "id": 16,
    "name": "Chicken Wings",
    "emoji": "🍗",
    "category": "Ayam & Olahan",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 26000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 50000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 96000
      }
    ],
    "image": "assets/images/chicken-wings.jpg"
  },
  {
    "id": 17,
    "name": "Chicken Karaage",
    "emoji": "🍗",
    "category": "Ayam & Olahan",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 28000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 54000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 104000
      }
    ],
    "image": "assets/images/chicken-karaage.jpg"
  },
  {
    "id": 18,
    "name": "Chicken Katsu",
    "emoji": "🍱",
    "category": "Ayam & Olahan",
    "variants": [
      {
        "label": "1 pcs",
        "weight": 1,
        "price": 18000
      },
      {
        "label": "3 pcs",
        "weight": 3,
        "price": 51000
      },
      {
        "label": "5 pcs",
        "weight": 5,
        "price": 82000
      }
    ],
    "image": "assets/images/ayam-katsu.webp"
  },
  {
    "id": 19,
    "name": "Kebab Beku",
    "emoji": "🌯",
    "category": "Camilan Beku",
    "variants": [
      {
        "label": "5 pcs",
        "weight": 5,
        "price": 35000
      },
      {
        "label": "10 pcs",
        "weight": 10,
        "price": 68000
      },
      {
        "label": "20 pcs",
        "weight": 20,
        "price": 132000
      }
    ],
    "image": "assets/images/kebab-beku.webp"
  },
  {
    "id": 20,
    "name": "Risoles Mayo Beku",
    "emoji": "🥐",
    "category": "Camilan Beku",
    "variants": [
      {
        "label": "5 pcs",
        "weight": 5,
        "price": 25000
      },
      {
        "label": "10 pcs",
        "weight": 10,
        "price": 48000
      },
      {
        "label": "20 pcs",
        "weight": 20,
        "price": 92000
      }
    ],
    "image": "assets/images/risoles-mayo.webp"
  },
  {
    "id": 21,
    "name": "Risoles Ragout Beku",
    "emoji": "🥐",
    "category": "Camilan Beku",
    "variants": [
      {
        "label": "5 pcs",
        "weight": 5,
        "price": 23000
      },
      {
        "label": "10 pcs",
        "weight": 10,
        "price": 44000
      },
      {
        "label": "20 pcs",
        "weight": 20,
        "price": 84000
      }
    ],
    "image": "assets/images/risoles-ragout.jpg"
  },
  {
    "id": 22,
    "name": "Donat Beku",
    "emoji": "🍩",
    "category": "Camilan Beku",
    "variants": [
      {
        "label": "5 pcs",
        "weight": 5,
        "price": 22000
      },
      {
        "label": "10 pcs",
        "weight": 10,
        "price": 42000
      },
      {
        "label": "20 pcs",
        "weight": 20,
        "price": 80000
      }
    ],
    "image": "assets/images/donat-beku.jpg"
  },
  {
    "id": 23,
    "name": "Pempek Kapal Selam",
    "emoji": "🍽️",
    "category": "Makanan Nusantara",
    "variants": [
      {
        "label": "2 pcs",
        "weight": 2,
        "price": 30000
      },
      {
        "label": "5 pcs",
        "weight": 5,
        "price": 72000
      },
      {
        "label": "10 pcs",
        "weight": 10,
        "price": 140000
      }
    ],
    "image": "assets/images/pempek-kapal-selam.jpg"
  },
  {
    "id": 24,
    "name": "Pempek Lenjer",
    "emoji": "🍽️",
    "category": "Makanan Nusantara",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 23000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 44000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 85000
      }
    ],
    "image": "assets/images/pempek-lenjer.jpg"
  },
  {
    "id": 25,
    "name": "Cireng Beku",
    "emoji": "🥠",
    "category": "Makanan Nusantara",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 15000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 28000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 53000
      }
    ],
    "image": "assets/images/cireng.webp"
  },
  {
    "id": 26,
    "name": "Lumpia Ayam Beku",
    "emoji": "🥟",
    "category": "Camilan Beku",
    "variants": [
      {
        "label": "5 pcs",
        "weight": 5,
        "price": 22000
      },
      {
        "label": "10 pcs",
        "weight": 10,
        "price": 42000
      },
      {
        "label": "20 pcs",
        "weight": 20,
        "price": 80000
      }
    ],
    "image": "assets/images/lumpia-ayam.webp"
  },
  {
    "id": 27,
    "name": "Patty Burger Sapi",
    "emoji": "🍔",
    "category": "Daging & Bakso",
    "variants": [
      {
        "label": "2 pcs",
        "weight": 2,
        "price": 22000
      },
      {
        "label": "5 pcs",
        "weight": 5,
        "price": 52000
      },
      {
        "label": "10 pcs",
        "weight": 10,
        "price": 100000
      }
    ],
    "image": "assets/images/patty-burger-sapi.jpg"
  },
  {
    "id": 28,
    "name": "Patty Burger Ayam",
    "emoji": "🍔",
    "category": "Ayam & Olahan",
    "variants": [
      {
        "label": "2 pcs",
        "weight": 2,
        "price": 18000
      },
      {
        "label": "5 pcs",
        "weight": 5,
        "price": 42000
      },
      {
        "label": "10 pcs",
        "weight": 10,
        "price": 80000
      }
    ],
    "image": "assets/images/patty-burger-ayam.jpg"
  },
  {
    "id": 29,
    "name": "Udang Kupas Beku",
    "emoji": "🦐",
    "category": "Seafood",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 38000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 73000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 140000
      }
    ],
    "image": "assets/images/udang-kupas-beku.jpg"
  },
  {
    "id": 30,
    "name": "Cumi Ring Beku",
    "emoji": "🦑",
    "category": "Seafood",
    "variants": [
      {
        "label": "250 gram",
        "weight": 250,
        "price": 32000
      },
      {
        "label": "500 gram",
        "weight": 500,
        "price": 61000
      },
      {
        "label": "1000 gram",
        "weight": 1000,
        "price": 118000
      }
    ],
    "image": "assets/images/cumi-ring-beku.jpg"
  }
];
