import { useEffect, useState } from "react";

interface Group {
    groupId: string;
    groupName: string;
    groupQuantity: number;
    groupCategories: string[];
    groupColours: string[];
    groupSizes: string[];
    imageUrl: string[];
}


export default function GroupStockCard({groupId, groupName, groupCategories, groupColours, groupSizes, groupQuantity, imageUrl}: Group) {

    const [selectedImage, setSelectedImage] = useState(imageUrl[0] || "")

    return (
        <main className = "flex flex-col lg:flex-row border-b-2 border-white rounded-xl bg-[#484848] lg:items-center w-full px-2 py-2 space-x-5 text-wrap shadow-2xl">
            <div className = "flex flex-row space-x-2 text-white w-full text-sm lg:text-2xl justify-between">
                <div>
                    <img src = {selectedImage} className = "h-40 w-50 lg:h-130 lg:w-120 rounded"/>
                    <div className = "flex flex-row gap-2">
                        {imageUrl.map((image, index) => (
                        <button key = {`${image}-${index}`} onClick = {() => setSelectedImage(image)}>
                            <img src = {image} className = "h-40 w-50 lg:h-65 lg:w-60 rounded"/>
                        </button>
                    ))}
                    </div>
                </div>
                <p>
                    {groupId} | {groupName} | {/*cost: £{cost}*/} | Colour: {groupColours.join(", ")} | Size: {groupSizes.join(", ")} |  Category: {groupCategories.join(", ")} | Total quantity: {groupQuantity} | 
                </p>
            </div>
        </main>
    );
}