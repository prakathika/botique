import React from 'react';
import ProductPage from '../components/ProductPage';

const CropTopsPage = () => {
  const products = [
    { name: 'Floral Crop Top', price: '599', image: '/images/croptops/c1.jpg' },
    { name: 'Embroidered Crop Top', price: '899', image: '/images/croptops/c2.jpg' },
    { name: 'Sequin Crop Top', price: '999', image: '/images/croptops/c3.jpg' },
    { name: 'Cotton Crop Top', price: '499', image: '/images/croptops/c4.jpg' },
    { name: 'Silk Crop Top', price: '950', image: '/images/croptops/c5.jpg' },
    { name: 'Off-Shoulder Crop Top', price: '699', image: '/images/croptops/c6.jpg' },
    { name: 'Puff Sleeve Crop Top', price: '799', image: '/images/croptops/c7.jpg' },
    { name: 'Tie-Front Crop Top', price: '550', image: '/images/croptops/c8.jpg' },
    { name: 'Halter Crop Top', price: '649', image: '/images/croptops/c9.jpg' },
    { name: 'Backless Crop Top', price: '749', image: '/images/croptops/c10.jpg' },
    { name: 'Lace Crop Top', price: '850', image: '/images/croptops/c11.jpg' },
    { name: 'Velvet Crop Top', price: '999', image: '/images/croptops/c12.jpg' },
    { name: 'Denim Crop Top', price: '799', image: '/images/croptops/c13.jpg' },
    { name: 'Ruffle Crop Top', price: '650', image: '/images/croptops/c14.jpg' },
    { name: 'Wrap Crop Top', price: '599', image: '/images/croptops/c15.jpg' },
    { name: 'Strappy Crop Top', price: '499', image: '/images/croptops/c16.jpg' },
    { name: 'Bustier Crop Top', price: '899', image: '/images/croptops/c17.jpg' },
    { name: 'Tube Crop Top', price: '450', image: '/images/croptops/c18.jpg' },
    { name: 'Long Sleeve Crop Top', price: '599', image: '/images/croptops/c19.jpg' },
    { name: 'Cropped Blouse', price: '749', image: '/images/croptops/c20.jpg' },
  ];

  return <ProductPage title="Crop Tops Collection" products={products} category="croptops" />;
};

export default CropTopsPage;
