export interface Product {
  id: string;
  categoryId: string;
  imageUrl: string;
  title: string;
}

export interface Category {
  id: string;
  name: string;
}

export const categories: Category[] = [
  { id: 'all', name: 'All Products' },
  { id: 'finials', name: 'Curtain Finials' },
  { id: 'crystal-finials', name: 'Crystal Finials' },
  { id: 'brackets', name: 'Curtain Brackets' },
  { id: 'handles', name: 'Hardware Handles' },
  { id: 'accessories', name: 'Accessories' }
];

export const products: Product[] = [
  { id: '1', categoryId: 'finials', imageUrl: '/assets/1.jpg', title: 'Copper Urn Finial' },
  { id: '2', categoryId: 'finials', imageUrl: '/assets/2.jpg', title: 'Antique Brass Leaf Finial' },
  { id: '3', categoryId: 'finials', imageUrl: '/assets/3.jpg', title: 'Antique Horse Carriage Finial' },
  { id: '4', categoryId: 'finials', imageUrl: '/assets/4.jpg', title: 'Silver & Copper Finial' },
  { id: '5', categoryId: 'finials', imageUrl: '/assets/5.jpg', title: 'Black & Gold Crown Finial' },
  { id: '6', categoryId: 'crystal-finials', imageUrl: '/assets/6.jpg', title: 'Crystal Ball Finial Gold' },
  { id: '7', categoryId: 'finials', imageUrl: '/assets/7.jpg', title: 'Copper Urn Finial Set' },
  { id: '8', categoryId: 'finials', imageUrl: '/assets/8.jpg', title: 'Silver & Black Striped Finial' },
  { id: '9', categoryId: 'finials', imageUrl: '/assets/9.jpg', title: 'Bronze Finial' },
  { id: '10', categoryId: 'finials', imageUrl: '/assets/10.jpg', title: 'Copper & Black Pointed Finial' },
  { id: '11', categoryId: 'finials', imageUrl: '/assets/11.jpg', title: 'Copper Floral Finial' },
  { id: '12', categoryId: 'finials', imageUrl: '/assets/12.jpg', title: 'Silver & Copper Swan Finial' },
  { id: '13', categoryId: 'handles', imageUrl: '/assets/13.jpg', title: 'Premium Long Handles' },
  { id: '14', categoryId: 'handles', imageUrl: '/assets/14.jpg', title: 'Gold & Black Long Handles' },
  { id: '15', categoryId: 'handles', imageUrl: '/assets/15.jpg', title: 'Copper Grooved Handles' },
  { id: '16', categoryId: 'handles', imageUrl: '/assets/16.jpg', title: 'Black Handles with Copper Ball' },
  { id: '17', categoryId: 'finials', imageUrl: '/assets/17.jpg', title: 'Silver & Black Pointed Finial' },
  { id: '18', categoryId: 'crystal-finials', imageUrl: '/assets/18.jpg', title: 'Crystal Ball Finial Set' },
  { id: '19', categoryId: 'finials', imageUrl: '/assets/19.jpg', title: 'Copper Pointed Finial' },
  { id: '20', categoryId: 'crystal-finials', imageUrl: '/assets/20.jpg', title: 'Assorted Crystal Finials' },
  { id: '21', categoryId: 'finials', imageUrl: '/assets/21.jpg', title: 'Copper Flat Top Finial' },
  { id: '22', categoryId: 'finials', imageUrl: '/assets/22.jpg', title: 'Copper & Black Finial Set' },
  { id: '23', categoryId: 'handles', imageUrl: '/assets/23.jpg', title: 'Copper & Black Handles' },
  { id: '24', categoryId: 'handles', imageUrl: '/assets/24.jpg', title: 'Assorted Hardware Handles' },
  { id: '25', categoryId: 'finials', imageUrl: '/assets/25.jpg', title: 'Copper & Silver Round Finial' },
  { id: '26', categoryId: 'finials', imageUrl: '/assets/26.jpg', title: 'Black Urn Finial' },
  { id: '27', categoryId: 'crystal-finials', imageUrl: '/assets/27.jpg', title: 'Premium Crystal Finials' },
  { id: '28', categoryId: 'finials', imageUrl: '/assets/28.jpg', title: 'Silver & Brown Finial' },
  { id: '29', categoryId: 'finials', imageUrl: '/assets/29.jpg', title: 'Black & Gold Pointed Finial' },
  { id: '33', categoryId: 'accessories', imageUrl: '/assets/33.jpg', title: 'New Accessory 1' },
  { id: '34', categoryId: 'accessories', imageUrl: '/assets/34.jpg', title: 'New Accessory 2' },
  { id: '35', categoryId: 'accessories', imageUrl: '/assets/35.webp', title: 'New Accessory 3' }
];

export const shopImages = {
  exterior: '/assets/30.jpg',
  interior: '/assets/31.jpg',
  exteriorClose: '/assets/32.jpg',
};

export const businessInfo = {
  name: 'Shri Vishwakarma Hardware & Electrical',
  phone: '+91 9257883976',
  phoneDisplay: '+91 925788 3976',
  email: 'vishwakarmahardware551@gmail.com',
  address: 'Durga Complex, Ambgaon Pathar Road, Pune, Maharashtra – 411046',
  whatsappNumber: '919257883976',
  mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15136.21634354273!2d73.844455!3d18.445728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2eac92b774643%3A0xe54b9d5c80dbb728!2sDurga%20Complex!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin'
};
