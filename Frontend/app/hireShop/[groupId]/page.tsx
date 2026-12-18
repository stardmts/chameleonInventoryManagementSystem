"use client";

import NavBar from "../../components/navigationBar";
import Footer from "../../components/footer";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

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

interface CostumeAvailability {
    size: string;
    quantity: number;
}

interface AvailabilityCheck {
    groupId: string;
    startDate: string;
    endDate: string;
}

export default function productPage() {

    const params = useParams();

    const group_Id = params.groupId as string;

    const [group, setGroup] = useState<Group | null>(null);

    const [costumes, setCostumes] = useState<costume[] | null>(null);

    const [costumesByDate, setCostumesByDate] = useState<costume[] | null>(null);

    const [quantities, setQuantities] = useState<Record<string, number>>({});

    const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

    const updateQuantity = (costumeId: string, value: number) => {
        setQuantities((prev) => ({ ...prev, [costumeId]: value }));
    };

    useEffect(() => {

        if (!group_Id) return;

        fetch(`/api/Groups/${group_Id}`)
            .then((response) => {
                if (!response.ok) throw new Error("Group not found")
                return response.json();
            })
            .then((data) => {
                setGroup(data);
            })
            .catch((err) => {
                console.error(err);
            });

        fetch(`/api/Costumes/Group/${group_Id}`)
            .then((response) => {
                if (!response.ok) throw new Error("Costumes not found")
                return response.json();
            })
            .then((data) => {
                setCostumes(data);
            })
            .catch((err) => {
                console.error(err);
            });
            
    }, [group_Id])

    const quantityCheck: AvailabilityCheck = { 
        groupId: group_Id,
        startDate: " ",
        endDate: " "
    }

    const checkAvailability = async (quantityCheck) => {

        const response = await fetch('/api/Groups/CheckAvailability', {
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(quantityCheck)
        })

        if (!response.ok) throw new Error("Check failed")

        const data = await response.json();

        setCostumesByDate(data);

    };

    const [selectedImage, setSelectedImage] = useState(0);

    return (
        <div className = "bg-[#262626]">
            <NavBar />
            <a href = "/hireShop" className = "text-white font-['Calibri'] font-bold px-5">← BACK</a>
            <main className="flex-col w-full bg-[#262626]">
                    {!group ? (
                        <div className="flex-col w-full bg-[#262626] min-h-screen">
                            <Link href="/hireShop" className="underline font-['Calibri'] font-bold">← (UNEXPECTED ERROR) BACK TO THE HIRE SHOP</Link>
                        </div>
                    ) : (
                        <div className = "relative flex flex-row space-x-10 items-center w-full px-10 py-5">
                            <div className = "flex flex-col w-[40%] space-y-2">
                                <img src = {group.imageUrl[selectedImage]} className = "rounded-[30]"/>
                                {/* {group.imageUrl.map((image, index) => (
                                    <button key = {`${image}-${index}`} onClick = {() => setSelectedImage(index)} className={`rounded border-2 transition ${selectedImage === index ? "border-grey scale-103 opacity-100" : "border-transparent opacity-60 hover:opacity-100"}`}>
                                        <img src = {image} className = "w-[25%] rounded-[30]"/>
                                    </button>
                                ))} */}
                            </div>
                            <div className = "flex flex-col bg-[#484848] rounded-[30] w-full text-white space-y-10 items-center py-5">
                                <div className = "flex flex-row w-[80%] justify-between">
                                    <p> date selector here</p>{/* here is the date range selector */}
                                    <button className = "border-2 border-white p-2 text-white rounded-full font-['Calibri'] font-bold"> TOTAL QUANTITY: {group.groupQuantity} </button>
                                </div>
                                <div className = "flex flex-col w-full">
                                    {!(costumesByDate) && (
                                        <div className = "flex flex-col w-full items-center space-y-3">
                                            {costumes?.map((costume) => (
                                                <div key = {costume.costumeId} className = "flex flex-row w-[80%] space-x-5 justify-between">
                                                    <div className = "flex flex-row space-x-5 items-center">
                                                        <div className = "bg-[#323232] p-1 rounded-full border-2 border-white items-center"> {costume.size} </div>
                                                        <h1 className = "font-['Calibri'] font-bold"> TOTAL QUANTITY: {costume.quantity} | CHOOSE YOUR DATES TO SEE AVAILABLE QUANTITY</h1>
                                                    </div>
                                                    <div className = "flex flex-row">
                                                        <div className = "flex flex-col space-y-0">
                                                            <input type = "number" min = "1" max = {costume.quantity} value = {quantities[costume.costumeId] ?? ""} onChange = {(e) => updateQuantity(costume.costumeId, Number(e.target.value))} placeholder = "0" className = "bg-[#484848] lg:w-50 p-2 rounded-l-full border-t-2 border-b-2 border-l-2 border-white"/>
                                                        </div> 
                                                        <button className = "shrink-0 whitespace-nowrap text-sm text-white bg-[#323232] border-2 border-white rounded-r-full px-2 font-['Calibri'] font-bold">ADD TO CART</button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    {(costumesByDate) && (
                                        <div></div>
                                    )}
                                    {/* here is the sizes and add to basket stuff */}
                                </div>
                                <button onClick = {() => setSizeGuideOpen(!sizeGuideOpen)} className = "flex flex-row items-right font-['Calibri'] font-bold">
                                    SIZE GUIDE 📏
                                </button>
                                {(sizeGuideOpen) && (
                                    <div className = "absolute flex flex-col z-50 bottom-[50%] left-[25%] bg-[#262626] w-[50%]">
                                        <div className = "relative flex flex-col">
                                            <button onClick = {() => setSizeGuideOpen(!sizeGuideOpen)} className = "absolute text-white top-2 right-2"> X </button>

                                        </div>
                                    </div>
                                )}
                                {/* size guide on far bottom right in a pop up*/}
                                <div className = "flex flex-row w-[80%] justify-between">
                                    <a  href = "/contact" className = "font-['Calibri'] font-bold hover:underline text-wrap w-[30%]">
                                        NOT FOUND THE RIGHT QUANTITY? CONTACT US, WE MAY HAVE MORE AVAILABLE
                                    </a>
                                    <a  href = "/contact" className = "font-['Calibri'] font-bold hover:underline text-wrap">
                                        BOOK A MEETING WITH US TO PLAN YOUR SHOW
                                    </a>
                                </div>
                            </div>
                        </div>
                    )}
                </main>
            <footer>
                <Footer />
            </footer>
        </div>
    );
}