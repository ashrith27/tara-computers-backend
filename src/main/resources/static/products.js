// Tara Computers – Product Data

const TARA_PRODUCTS = [
  // Laptops
  {
    id: 'p1',
    name: 'Dell Inspiron 14',
    category: 'Laptops',
    brand: 'Dell',
    type: 'Business laptop',
    price: 54999,
    rating: 4.3,
    inStock: true,
    meta: 'i5 12th Gen • 8GB • 512GB SSD',
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747489/pexels-photo-3747489.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747488/pexels-photo-3747488.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Rajesh Kumar',
        rating: 4,
        date: '2025-10-15',
        comment: 'Great laptop for office work. Battery life is impressive.'
      },
      {
        id: 2,
        userName: 'Priya Sharma',
        rating: 5,
        date: '2025-11-02',
        comment: 'Excellent performance and build quality. Worth every penny!'
      }
    ]
  },
  {
    id: 'p2',
    name: 'HP Victus 16 Gaming',
    category: 'Laptops',
    brand: 'HP',
    type: 'Gaming laptop',
    price: 89999,
    rating: 4.5,
    inStock: true,
    meta: 'Ryzen 7 • RTX 4060 • 16GB RAM',
    image: 'https://images.pexels.com/photos/907173/pexels-photo-907173.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/907173/pexels-photo-907173.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747486/pexels-photo-3747486.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747487/pexels-photo-3747487.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Amit Patel',
        rating: 5,
        date: '2025-09-20',
        comment: 'Fantastic gaming performance. RTX 4060 runs all games smoothly.'
      },
      {
        id: 2,
        userName: 'Sneha Gupta',
        rating: 4,
        date: '2025-10-28',
        comment: 'Good value for money gaming laptop. Cooling could be better.'
      }
    ]
  },
  {
    id: 'p3',
    name: 'Lenovo IdeaPad Slim 3',
    category: 'Laptops',
    brand: 'Lenovo',
    type: 'Business laptop',
    price: 47999,
    rating: 4.1,
    inStock: false,
    meta: 'i3 12th Gen • 8GB • 512GB SSD',
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747484/pexels-photo-3747484.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747485/pexels-photo-3747485.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Vikram Singh',
        rating: 4,
        date: '2025-08-15',
        comment: 'Decent budget laptop for students. Good keyboard and display.'
      }
    ]
  },
  {
    id: 'p4',
    name: 'ASUS TUF Gaming F15',
    category: 'Laptops',
    brand: 'ASUS',
    type: 'Gaming laptop',
    price: 82999,
    rating: 4.4,
    inStock: true,
    meta: 'i5 12th Gen • RTX 3050 • 16GB RAM',
    image: 'https://images.pexels.com/photos/907173/pexels-photo-907173.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/907173/pexels-photo-907173.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747482/pexels-photo-3747482.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747483/pexels-photo-3747483.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Rohan Mehta',
        rating: 5,
        date: '2025-10-05',
        comment: 'Solid gaming laptop with great build quality. Runs all modern games well.'
      },
      {
        id: 2,
        userName: 'Anjali Verma',
        rating: 4,
        date: '2025-11-12',
        comment: 'Good performance but a bit heavy for travel.'
      }
    ]
  },
  // Computers
  {
    id: 'p5',
    name: 'Custom Gaming PC – RTX 4060',
    category: 'Computers',
    brand: 'Custom',
    type: 'All-in-one',
    price: 89999,
    rating: 4.6,
    inStock: true,
    meta: 'Ryzen 5 • 16GB • 1TB SSD',
    image: 'https://images.pexels.com/photos/907221/pexels-photo-907221.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/907221/pexels-photo-907221.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747480/pexels-photo-3747480.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747481/pexels-photo-3747481.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Deepak Reddy',
        rating: 5,
        date: '2025-09-10',
        comment: 'Best custom PC I\'ve ever owned. Performance is outstanding!'
      },
      {
        id: 2,
        userName: 'Kavita Nair',
        rating: 5,
        date: '2025-10-22',
        comment: 'Tara Computers did an excellent job building this PC. Highly recommended!'
      }
    ]
  },
  {
    id: 'p6',
    name: 'Business Desktop Bundle',
    category: 'Computers',
    brand: 'HP',
    type: 'All-in-one',
    price: 52999,
    rating: 4.0,
    inStock: true,
    meta: 'Core i5 • 8GB • 1TB HDD • 22" Monitor',
    image: 'https://images.pexels.com/photos/907173/pexels-photo-907173.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/907173/pexels-photo-907173.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747478/pexels-photo-3747478.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747479/pexels-photo-3747479.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Suresh Pillai',
        rating: 4,
        date: '2025-08-30',
        comment: 'Good bundle for office use. Setup was easy and quick.'
      }
    ]
  },
  // Routers
  {
    id: 'p7',
    name: 'TP-Link Archer AX10',
    category: 'Routers',
    brand: 'TP-Link',
    type: 'Wi-Fi router',
    price: 3499,
    rating: 4.3,
    inStock: true,
    meta: 'Wi-Fi 6 • Dual-band',
    image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747476/pexels-photo-3747476.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Neha Joshi',
        rating: 4,
        date: '2025-10-18',
        comment: 'Excellent Wi-Fi coverage for my 2BHK apartment. Easy setup.'
      },
      {
        id: 2,
        userName: 'Manoj Tiwari',
        rating: 5,
        date: '2025-11-05',
        comment: 'Fast and reliable internet. Great value for money.'
      }
    ]
  },
  {
    id: 'p8',
    name: 'D-Link DIR-650IN',
    category: 'Routers',
    brand: 'D-Link',
    type: 'Wi-Fi router',
    price: 1799,
    rating: 4.0,
    inStock: true,
    meta: '300 Mbps • 4 Antennas',
    image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747474/pexels-photo-3747474.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Ritu Malhotra',
        rating: 4,
        date: '2025-09-12',
        comment: 'Budget-friendly router that gets the job done. Good for small homes.'
      }
    ]
  },
  {
    id: 'p13',
    name: 'Office Networking Bundle',
    category: 'Routers',
    brand: 'Bundle',
    type: 'Wi-Fi router',
    price: 11999,
    rating: 4.2,
    inStock: true,
    meta: 'Router + Switch + Structured cabling',
    image: 'https://images.pexels.com/photos/907221/pexels-photo-907221.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/907221/pexels-photo-907221.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747472/pexels-photo-3747472.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Arjun Bose',
        rating: 5,
        date: '2025-10-25',
        comment: 'Complete networking solution for our small office. Professional installation.'
      }
    ]
  },
  // CCTV
  {
    id: 'p9',
    name: 'Hikvision 4 Camera CCTV Kit',
    category: 'CCTV Cameras',
    brand: 'Hikvision',
    type: 'CCTV kit',
    price: 18999,
    rating: 4.4,
    inStock: true,
    meta: '4 x 2MP Cameras + DVR + 1TB',
    image: 'https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747470/pexels-photo-3747470.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747471/pexels-photo-3747471.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Vijay Krishnan',
        rating: 4,
        date: '2025-09-05',
        comment: 'Reliable security system. Clear footage and easy to install.'
      },
      {
        id: 2,
        userName: 'Shalini Rao',
        rating: 5,
        date: '2025-10-17',
        comment: 'Great value CCTV kit. Remote viewing works perfectly.'
      }
    ]
  },
  {
    id: 'p10',
    name: 'Dahua 8 Channel CCTV Kit',
    category: 'CCTV Cameras',
    brand: 'Dahua',
    type: 'CCTV kit',
    price: 26999,
    rating: 4.2,
    inStock: false,
    meta: '8 x 2MP Cameras + DVR',
    image: 'https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747468/pexels-photo-3747468.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Rakesh Menon',
        rating: 4,
        date: '2025-08-22',
        comment: 'Good for larger properties. Solid build quality.'
      }
    ]
  },
  // Printers
  {
    id: 'p11',
    name: 'Canon Pixma TR4720',
    category: 'Printers',
    brand: 'Canon',
    type: 'InkTank printer',
    price: 5756,
    rating: 4.3,
    inStock: true,
    meta: 'All-in-One • Wi-Fi',
    image: './assests/images/printers/canon_12.jpg',
    images: ['./assests/images/printers/canon_12.jpg',
        './assests/images/printers/canon_11.jpg'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Meera Desai',
        rating: 5,
        date: '2025-10-30',
        comment: 'Cost-effective printing solution. Low running costs with refillable tanks.'
      },
      {
        id: 2,
        userName: 'Karan Shah',
        rating: 4,
        date: '2025-11-15',
        comment: 'Good print quality and wireless connectivity works well.'
      }
    ]
  },
  {
    id: 'p12',
    name: 'HP LaserJet Pro MFP',
    category: 'Printers',
    brand: 'HP',
    type: 'Laser printer',
    price: 21499,
    rating: 4.1,
    inStock: true,
    meta: 'Mono Laser • Duplex',
    image: 'https://images.pexels.com/photos/1918127/pexels-photo-1918127.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1918127/pexels-photo-1918127.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3747464/pexels-photo-3747464.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Anil Kumar',
        rating: 4,
        date: '2025-09-18',
        comment: 'Fast printing speed and reliable performance for office use.'
      }
    ]
  },
];

// Make productsData globally accessible
window.productsData = TARA_PRODUCTS;

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = TARA_PRODUCTS;
}