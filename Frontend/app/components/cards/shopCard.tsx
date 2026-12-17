"use client";

import Link from "next/link";
import { useState } from "react";

interface Group {
    groupId: string;
    groupName: string;
    cost: number;
    groupQuantity: number;
    groupCategories: string[];
    groupColours: string[];
    groupSizes: string[];
    imageUrl: string[];
}


export default function ShopCard({groupId, groupName, cost, groupCategories, groupColours, groupSizes, groupQuantity, imageUrl}: Group) {

    const [selectedImage, setSelectedImage] = useState(0)

    return (
        <main className = "flex flex-col justify-center lg:items-center p-2">
            <Link href = {`/hireShop/${groupId}`}>        
                <div className = "relative h-67 w-50 lg:h-90 lg:w-68 rounded-xl shadow-2xl border-b-2 border-white">
                    <img src = {imageUrl[selectedImage]} className = "h-full w-full rounded-xl"/>
                    <div className = "absolute bottom-2 left-0 bg-[#484848] opacity-75 w-[90%] rounded-r-xl">
                        <h1 className = "text-white px-2"> {groupName} </h1>
                    </div>
                </div>
            </Link>
        </main>
    );
}