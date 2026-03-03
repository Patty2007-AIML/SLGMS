import React from 'react';
import UserLayout from '../../layouts/UserLayout';
import Button from '../../components/common/Button';

const cartItems = [
  { name: 'Paracetamol', price: 30, qty: 2, img: '/assets/paracetamol.png' },
  { name: 'Allegra 120 mg', price: 60, qty: 1, img: '/assets/allegra.png' }
];

const Cart = () => {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const gst = subtotal * 0.12;
  const total = subtotal + gst;

  return (
    <UserLayout>
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 bg-glass rounded-2xl p-6 shadow-glass">
          <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
          <ul>
            {cartItems.map((item, i) => (
              <li key={i} className="flex items-center justify-between py-3 border-b last:border-b-0">
                <div className="flex items-center gap-4">
                  <img src={item.img} alt={item.name} className="h-12" />
                  <div>
                    <div className="font-bold text-primary">{item.name}</div>
                    <div className="text-gray-500 text-xs">Qty: {item.qty}</div>
                  </div>
                </div>
                <div className="font-semibold">₹{item.price * item.qty}</div>
                <Button className="!px-3 !py-1 !text-xs ml-2">Remove</Button>
              </li>
            ))}
          </ul>
        </div>
        <div className="w-full md:w-80 bg-glass rounded-2xl p-6 shadow-glass h-fit">
          <h3 className="font-semibold mb-4">Price Summary</h3>
          <div className="flex justify-between mb-2"><span>Subtotal</span><span>₹{subtotal}</span></div>
          <div className="flex justify-between mb-2"><span>GST (12%)</span><span>₹{gst.toFixed(2)}</span></div>
          <div className="flex justify-between font-bold text-primary text-lg mb-4"><span>Total</span><span>₹{total.toFixed(2)}</span></div>
          <Button className="w-full">Proceed to Checkout</Button>
        </div>
      </div>
    </UserLayout>
  );
};

export default Cart;
