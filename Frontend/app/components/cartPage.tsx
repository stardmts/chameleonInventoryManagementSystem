"use client";

import { useEffect, useState } from 'react';

interface Cart {
    cartId: string;
    userId: string;
    cartItems: Record<string, number>;
    total: number;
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

interface CartItem {
  costumeId: string;
  quantity: number;
}

export default function Cart() {

  const [cart, setCart] = useState<Cart | null>(null);

  const [costumes, setCostumes] = useState<costume[]>([]);

  useEffect(() => {
    async function loadCart() {
      try {
        const response = await fetch("/api/Carts/User", { credentials: "include" });
        if (!response.ok) throw new Error(`Failed to fetch cart: ${response.status}`);
        const data: Cart = await response.json();
        setCart(data);

        const results = await Promise.all(
          Object.keys(data.cartItems ?? {}).map(async (id) => {
            const res = await fetch(`/api/Costumes/${id}`, { credentials: "include" });
            if (!res.ok) throw new Error(`Failed to fetch ${id}`);
            return res.json();
          })
        );
        setCostumes(results);
      } catch (err) {
        console.log(err);
      }
    }

    loadCart();
  }, []);

  const items = Object.entries(cart?.cartItems ?? {});

  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const updateQuantity = (costumeId: string, value: number) => {
    setQuantities((prev) => ({ ...prev, [costumeId]: value }));
  };

  const updateItem = async (costumeId: string, quantity: number) => {
    try {

      const payload: CartItem = {
        costumeId: costumeId,
        quantity: quantity,
      }
    
      const response = await fetch(`/api/Carts/updateItem`, {
        method: 'PATCH',
        headers: {
        'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(payload),
        })
    
        if(!response.ok) {
          throw new Error('Http error' + response.status)
        }
               
      } catch (err) {
        console.error("Cart update error", err)
      }

  };

  const removeItem = async (costumeId: string, quantity: number) => {
    try {

      const payload: CartItem = {
        costumeId: costumeId,
        quantity: quantity,
      }
    
      const response = await fetch(`/api/Carts/removeItem`, {
        method: 'PATCH',
        headers: {
        'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(payload),
        })
    
        if(!response.ok) {
          throw new Error('Http error' + response.status)
        }

      } catch (err) {
        console.error("Cart update error", err)
      }
      
  };

  const [deletes, setDeletes] = useState(false);

  return (
    <main className = "relative flex flex-col bg-[#262626] min-h-screen items-center w-full">  
        <h1 className = "text-white text-[3rem] font-['Calibri'] font-bold text-left w-[80%]">MY CART</h1>
        <div className = "flex flex-col space-y-2 w-[80%] border-2 border-[#484848] items-center rounded-xl py-2">
            {items.map(([itemId, quantity]) => (
            <div className = "border-2 border-[#323232] text-white w-[99%] rounded-xl"> 
                <div className = "flex flex-row space-x-5 p-2">
                    <img src = {costumes.find((costume) => costume.costumeId === itemId)?.imageUrls?.[0]} className = "w-[6%] h-[8%] rounded-xl"/>
                    <div className = "flex flex-col w-full">
                        <h1 className = "text-white text-[1.5rem] font-['Calibri'] font-bold text-left w-[80%]">{itemId}</h1>
                        <div className = "flex flex-row w-full font-['Calibri'] font-bold">
                            {costumes.find((costume) => costume.costumeId === itemId)?.name} | QUANTITY: {quantity} | COST PER ITEM: £{costumes.find((costume) => costume.costumeId === itemId)?.cost}
                        </div>
                        <div className = "flex flex-row space-x-5 p-2 justify-between">
                          <div className = "flex flex-row space-x-2">
                            <input type = "number" min = "1" max = {quantity} value = {quantities[costumes.find((costume) => costume.costumeId === itemId)?.costumeId] ?? ""} onChange = {(e) => updateQuantity(costumes.find((costume) => costume.costumeId === itemId)?.costumeId, Number(e.target.value))} placeholder = {String(quantity)} className = "bg-[#484848] lg:w-25 border-2 border-white rounded-full"/>
                            <button onClick = {() => {updateItem(itemId, (quantities[costumes.find((costume) => costume.costumeId === itemId)?.costumeId]))}} className = "text-white bg-[#484848] border-2 border-white rounded-full p-1 font-['Calibri'] font-bold">UPDATE</button>
                          </div>
                          <button onClick = {() => setDeletes(!deletes)}>
                            {(!deletes) && (
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M3 6h18"/>
                                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                                <line x1="10" y1="11" x2="10" y2="17"/>
                                <line x1="14" y1="11" x2="14" y2="17"/>
                              </svg>
                            )}
                            {(deletes) && (
                              <div className = "flex flex-row w-96">
                                <header className = "text-white font-['Calibri'] font-bold">ARE YOU SURE?</header>
                                <div className = "flex flex-row space-x-2 w-full">
                                    <button onClick = {() => removeItem(itemId, quantity)} className = "w-[50%] bg-[#0e9729] p-1 rounded-xl font-['Calibri'] font-bold">YES</button>
                                    <button onClick = {() => setDeletes(!deletes)} className = "w-[50%] bg-[#ff1200] p-1 rounded-xl font-['Calibri'] font-bold">NO</button>
                                </div>
                            </div>
                            )}
                          </button>
                        </div>
                    </div>
                </div>
            </div>
            ))}
        </div>
        <h1 className = "text-white text-[1.5rem] font-['Calibri'] font-bold text-left w-[80%]">SUBTOTAL: £{cart?.total}</h1>
        <h1 className = "text-white text-[1.5rem] font-['Calibri'] font-bold text-left w-[80%]">VAT: £</h1>
        <h1 className = "text-white text-[1.5rem] font-['Calibri'] font-bold text-left w-[80%]">TOTAL: £{cart?.total}</h1>
    </main>
  );
}