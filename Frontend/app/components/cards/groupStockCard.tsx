"use client";

import { useState } from "react";

interface Group {
    groupId: string;
    groupName: string;
    cost: number;
    groupQuantity: number;
    groupCategories: string[];
    groupColours: string[];
    groupSizes: CostumeSizeOption[];
    imageUrl: string[];
}

interface CostumeSizeOption {
    name: string;
    displayLabel: string;
}


export default function GroupStockCard({groupId, groupName, cost, groupCategories, groupColours, groupSizes, groupQuantity, imageUrl}: Group) {

    const [selectedImage, setSelectedImage] = useState(0)

    return (
        <main className = "flex flex-col lg:flex-row border-b-2 border-white rounded-xl bg-[#484848] lg:items-center w-full px-2 py-2 space-x-5 text-wrap shadow-2xl">
            <div className = "flex flex-row space-x-2 text-white w-full text-sm lg:text-2xl justify-around items-center">
                <div className = "flex flex-col space-y-2 items-center">
                    <img src = {imageUrl[selectedImage]} className = "h-40 w-50 lg:h-90 lg:w-68 rounded"/>
                    <div className = "flex flex-row gap-1 items-center">
                        {imageUrl.map((image, index) => (
                            <button key = {`${image}-${index}`} onClick = {() => setSelectedImage(index)} className={`rounded border-2 transition ${selectedImage === index ? "border-grey scale-103 opacity-100" : "border-transparent opacity-60 hover:opacity-100"}`}>
                                <img src = {image} className = "h-40 w-50 lg:h-39 lg:w-30 rounded"/>
                            </button>
                        ))}
                    </div>
                </div>
                <p className = "px-10 w-full">
                    {groupId} | {groupName} | Colours: {groupColours.join(", ")} | Sizes:{' '} {groupSizes?.map((size) => size.displayLabel).join(', ')} |  Categories: {groupCategories.join(", ")} | Total quantity: {groupQuantity}
                </p>
            </div>
        </main>
    );
}