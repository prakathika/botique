import React from 'react';
import ProductPage from '../components/ProductPage';

const LenghaPage = () => {
  const products = [
    { name: 'Bridal Lehenga Red', price: '2,999', image: '/images/lengha/len1.jpg' },
    { name: 'Designer Lehenga', price: '1,849', image: '/images/lengha/l.jpg' },
    { name: 'Party Wear Lehenga', price: '1,299', image: '/images/lengha/l0.jpg' },
    { name: 'Silk Lehenga', price: '1,599', image: '/images/lengha/l1.jpg' },
    { name: 'Velvet Lehenga', price: '2,299', image: '/images/lengha/l2.jpg' },
    { name: 'Georgette Lehenga', price: '1,999', image: '/images/lengha/l20.jpg' },
    { name: 'Net Lehenga', price: '1,149', image: '/images/lengha/l21.jpg' },
    { name: 'Banarasi Lehenga', price: '2,899', image: '/images/lengha/l23.jpg' },
    { name: 'Sequin Lehenga', price: '1,499', image: '/images/lengha/l24.jpg' },
    { name: 'Embroidered Lehenga', price: '1,999', image: '/images/lengha/l25.jpg' },
    { name: 'A-Line Lehenga', price: '1,899', image: '/images/lengha/l26.jpg' },
    { name: 'Mermaid Lehenga', price: '1,649', image: '/images/lengha/l27.jpg' },
    { name: 'Floral Lehenga', price: '1,099', image: '/images/lengha/l28.jpg' },
    { name: 'Mirror Work Lehenga', price: '2,199', image: '/images/lengha/le 2.jpg' },
    { name: 'Zari Work Lehenga', price: '2,499', image: '/images/lengha/le 3.jpg' },
    { name: 'Pastel Lehenga', price: '1,399', image: '/images/lengha/le 4.jpg' },
    { name: 'Maroon Bridal Lehenga', price: '2,999', image: '/images/lengha/le5.jpg' },
    { name: 'Green Lehenga', price: '1,199', image: '/images/lengha/le7.jpg' },
    { name: 'Blue Lehenga', price: '1,049', image: '/images/lengha/le 8.jpg' },
    { name: 'Pink Lehenga', price: '1,249', image: '/images/lengha/le9.jpg' },
    { name: 'Gold Lehenga', price: '2,799', image: '/images/lengha/le 10.jpg' },
    { name: 'Black Lehenga', price: '1,449', image: '/images/lengha/le 11.jpg' },
    { name: 'White Lehenga', price: '1,549', image: '/images/lengha/le 12.jpg' },
    { name: 'Orange Lehenga', price: '1,949', image: '/images/lengha/le 13.jpg' },
    { name: 'Yellow Lehenga', price: '1,849', image: '/images/lengha/le 14.jpg' },
    { name: 'Purple Lehenga', price: '1,349', image: '/images/lengha/le 15.jpg' },
    { name: 'Peach Lehenga', price: '1,199', image: '/images/lengha/le 16.jpg' },
    { name: 'Coral Lehenga', price: '1,099', image: '/images/lengha/122.jpg' },
    { name: 'Turquoise Lehenga', price: '1,299', image: '/images/lengha/129.jpg' },
    { name: 'Magenta Lehenga', price: '1,699', image: '/images/lengha/130.jpg' },
  ];

  return <ProductPage title="Lengha Collection" products={products} category="lengha" />;
};

export default LenghaPage;
