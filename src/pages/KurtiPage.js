import React from 'react';
import ProductPage from '../components/ProductPage';

const KurtiPage = () => {
  const products = [
    { name: 'Cotton Kurti', price: '899', image: '/images/kurti/k1.jpg' },
    { name: 'Silk Kurti', price: '1,499', image: '/images/kurti/k2.jpg' },
    { name: 'Anarkali Kurti', price: '1,999', image: '/images/kurti/k3.jpg' },
    { name: 'Straight Kurti', price: '799', image: '/images/kurti/k4.jpg' },
    { name: 'A-Line Kurti', price: '999', image: '/images/kurti/k5.jpg' },
    { name: 'Embroidered Kurti', price: '1,299', image: '/images/kurti/k6.jpg' },
    { name: 'Printed Kurti', price: '699', image: '/images/kurti/k7.jpg' },
    { name: 'Rayon Kurti', price: '599', image: '/images/kurti/k8.jpg' },
    { name: 'Georgette Kurti', price: '1,199', image: '/images/kurti/k9.jpg' },
    { name: 'Chikankari Kurti', price: '1,799', image: '/images/kurti/k10.jpg' },
    { name: 'Block Print Kurti', price: '899', image: '/images/kurti/k11.jpg' },
    { name: 'Bandhani Kurti', price: '999', image: '/images/kurti/k12.jpg' },
    { name: 'Kalamkari Kurti', price: '1,099', image: '/images/kurti/k13.jpg' },
    { name: 'Ikat Kurti', price: '1,399', image: '/images/kurti/k14.jpg' },
    { name: 'Kurta Set', price: '1,599', image: '/images/kurti/k15.jpg' },
    { name: 'Party Wear Kurti', price: '2,499', image: '/images/kurti/k16.jpg' },
    { name: 'Casual Kurti', price: '499', image: '/images/kurti/k17.jpg' },
    { name: 'Office Wear Kurti', price: '799', image: '/images/kurti/k18.jpg' },
    { name: 'Festive Kurti', price: '1,899', image: '/images/kurti/k19.jpg' },
    { name: 'Designer Kurti', price: '2,999', image: '/images/kurti/k20.jpg' },
  ];

  return <ProductPage title="Kurti Collection" products={products} category="kurti" />;
};

export default KurtiPage;
