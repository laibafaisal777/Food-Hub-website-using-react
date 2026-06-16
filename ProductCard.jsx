import React from 'react';

export default function ProductCard({ item }) {
  // Static placeholder for veg/non-veg indicator based on category
  const isVeg = item.category === 'breakfast' || item.category === 'soups' || item.category === 'pizza';

  return (
    <div style={{ 
      border: '1px solid #f1f5f9', 
      padding: '20px', 
      borderRadius: '20px', 
      textAlign: 'center', 
      backgroundColor: '#fff', 
      boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
      transition: 'box-shadow 0.3s ease-in-out'
    }}
    onMouseOver={(e) => e.currentTarget.style.boxShadow = '0 8px 18px rgba(0,0,0,0.07)'}
    onMouseOut={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.03)'}
    >
      <img src={item.image} alt={item.name} style={{ width: '100%', height: '180px', borderRadius: '15px', objectFit: 'cover', marginBottom: '15px' }} />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <h3 style={{ margin: '0', color: '#2d3748', fontSize: '1.2rem', textAlign: 'left' }}>{item.name}</h3>
        <div style={{ width: '15px', height: '15px', borderRadius: '50%', background: isVeg ? '#48bb78' : '#e53e3e', border: isVeg ? 'none' : '1px solid #fff' }}></div>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <p style={{ margin: '0', fontSize: '1.3rem', fontWeight: 'bold', color: '#28a745' }}>Rs {item.price}/-</p>
        <p style={{ margin: '0', fontSize: '0.9rem', color: isVeg ? '#48bb78' : '#e53e3e', fontWeight: 'bold' }}>{isVeg ? 'veg' : 'non_veg'}</p>
      </div>

      <button style={{ background: '#28a745', color: '#fff', border: 'none', padding: '15px', width: '100%', borderRadius: '10px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' }}>Add to Dish</button>
    </div>
  );
}