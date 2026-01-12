import React from 'react';
import ProductPage from '../components/ProductPage';

const SareePage = () => {
  const products = [
    { name: 'Banarasi Silk Saree', price: '4,999', image: '/images/saree/s1.jpg' },
    { name: 'Kanjivaram Saree', price: '3,499', image: '/images/saree/s2.jpg' },
    { name: 'Chanderi Silk Saree', price: '3,299', image: '/images/saree/s3.jpg' },
    { name: 'Mysore Silk Saree', price: '2,999', image: '/images/saree/s4.jpg' },
    { name: 'Patola Saree', price: '4,299', image: '/images/saree/s5.jpg' },
    { name: 'Tussar Silk Saree', price: '4,599', image: '/images/saree/s6.jpg' },
    { name: 'Georgette Saree', price: '2,499', image: '/images/saree/s7.jpg' },
    { name: 'Chiffon Saree', price: '1,999', image: '/images/saree/s8.jpg' },
    { name: 'Cotton Saree', price: '1,499', image: '/images/saree/s9.jpg' },
    { name: 'Linen Saree', price: '2,299', image: '/images/saree/s10.jpg' },
    { name: 'Bhagalpuri Silk Saree', price: '3,799', image: '/images/saree/s11.jpg' },
    { name: 'Paithani Saree', price: '4,999', image: '/images/saree/s12.jpg' },
    { name: 'Bandhani Saree', price: '2,999', image: '/images/saree/s13.jpg' },
    { name: 'Kalamkari Saree', price: '3,499', image: '/images/saree/s14.jpg' },
    { name: 'Pochampally Saree', price: '4,199', image: '/images/saree/s15.jpg' },
    { name: 'Maheshwari Saree', price: '2,799', image: '/images/saree/s16.jpg' },
    { name: 'Sambalpuri Saree', price: '3,999', image: '/images/saree/s17.jpg' },
    { name: 'Tant Saree', price: '1,799', image: '/images/saree/s18.jpg' },
    { name: 'Bomkai Saree', price: '4,499', image: '/images/saree/s19.jpg' },
    { name: 'Gadwal Saree', price: '3,899', image: '/images/saree/s20.jpg' },
    { name: 'Uppada Saree', price: '4,499', image: '/images/saree/s21.jpg' },
    { name: 'Nauvari Saree', price: '3,499', image: '/images/saree/s23.jpg' },
    { name: 'Kasavu Saree', price: '3,199', image: '/images/saree/s24.jpg' },
    { name: 'Kota Doria Saree', price: '2,599', image: '/images/saree/s244.jpg' },
    { name: 'Muga Silk Saree', price: '4,999', image: '/images/saree/s25.jpg' },
    { name: 'Organza Saree', price: '4,299', image: '/images/saree/s26.jpg' },
    { name: 'Net Saree', price: '3,599', image: '/images/saree/s27.jpg' },
    { name: 'Crepe Saree', price: '2,199', image: '/images/saree/s28.jpg' },
    { name: 'Satin Saree', price: '2,899', image: '/images/saree/s29.jpg' },
    { name: 'Velvet Saree', price: '3,199', image: '/images/saree/s30.jpg' },
  ];

  return <ProductPage title="Saree Collection" products={products} category="saree" />;
};

export default SareePage;
