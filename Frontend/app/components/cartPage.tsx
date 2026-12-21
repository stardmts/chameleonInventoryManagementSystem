"use client";

import { useEffect, useState } from 'react';

interface Cart {
    cartId: string;
    userId: string;
    cartItems: Record<string, number>;
}

interface costume {
    costumeId: string;
    name: string;
    group: string;
    category: string[];
    colour: string[];
    size: string;
    quantity: number;
    inStock: number;
    locationCode: string;
    lastUpdated: string;
    cost: number;
    imageUrls: string[];
}

export default function Cart() {

  const [cart, setCart] = useState<Cart | null>(null);

  const items = cart?.cartItems ? Object.entries(cart.cartItems) : [];

  const ids = cart?.cartItems ? Object.keys(cart.cartItems) : [];

  const [costumes, setCostumes] = useState<costume[]>([]);

  async function fetchCart() {
    
    try {
      const response = await fetch ("/api/Carts/User", {credentials: 'include'})
      
      const data = await response.json();

      setCart(data);
      
    } catch (err) {
      console.log(err)
    }
  }

  async function fetchAllCostumes() {
    try {
      const results = await Promise.all(
        ids.map(async (id) => {
          const res = await fetch(`/api/Costumes/${id}`);
          if (!res.ok) throw new Error(`Failed to fetch ${id}`);
          return res.json();
        })
      );
      setCostumes(results);
    } catch (err) {
      console.log(err);
    }
   
  }

  fetchCart();

  fetchAllCostumes();

  return (
    <main className = "flex flex-col bg-[#262626] min-h-screen items-center w-full">  
        <h1 className = "text-white text-[3rem] font-['Calibri'] font-bold text-left w-[80%]">MY CART</h1>
        <div className = "w-[80%] border-2 border-[#484848]">
            {items.map(([itemId, quantity]) => (
            <div className = "border-2 border-[#323232] text-white"> 
                <div className = "flex flex-row">
                    <img src = {costumes.find((costume) => costume.costumeId === itemId)?.imageUrls?.[0]} className = "w-[15%] h-[20%]"/>
                    <div className = "flex flex-col w-full">
                        <h1 className = "text-white text-[1.5rem] font-['Calibri'] font-bold text-left w-[80%]">{itemId}</h1>
                        <div className = "flex flex-row w-full">
                            {costumes.find((costume) => costume.costumeId === itemId)?.costumeId} | {quantity} | £{costumes.find((costume) => costume.costumeId === itemId)?.cost}
                        </div>
                    </div>
                </div>
            </div>
            ))}
        </div>
    </main>
  );
}