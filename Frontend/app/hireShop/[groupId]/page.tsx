"use client";

import NavBar from "../../components/navigationBar";
import Footer from "../../components/footer";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "../../../context/AuthContext";
import { useRouter } from "next/navigation";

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

interface costume {
    costumeId: string;
    name: string;
    group: string;
    category: string[];
    colour: string[];
    size: CostumeSizeOption;
    quantity: number;
    inStock: number;
    locationCode: string;
    lastUpdated: string;
    cost: number;
    imageUrls: string[];
}

interface CostumeSizeOption {
    name: string;
    displayLabel: string;
}

interface CostumeAvailability {
    costumeId: string;
    size: CostumeSizeOption;
    quantity: number;
    cost: number;
}

interface AvailabilityCheck {
    groupId: string;
    startDate: string;
    endDate: string;
}

interface CartItem {
    costumeId: string;
    quantity: number;
}

export default function productPage() {

    const { isSignedIn } = useAuth();

    const router = useRouter();

    const params = useParams();

    const group_id = params.groupId as string;

    const [group, setGroup] = useState<Group | null>(null);

    const [costumes, setCostumes] = useState<costume[] | null>(null);

    const [costumesByDate, setCostumesByDate] = useState<CostumeAvailability[] | null>(null);

    const [quantities, setQuantities] = useState<Record<string, number>>({});

    const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

    const [dateRange, setDateRange] = useState<{ from: string; to: string }>(getDefaultHireRange);

    function getDefaultHireRange() {
        const from = new Date();
        const to = new Date(from);
        to.setDate(from.getDate() + 14);

        return {
            from: toInputDate(from),
            to: toInputDate(to),
        }
    }

    function toInputDate(date: Date): string {
        return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
    }

    const updateQuantity = (costumeId: string, value: number) => {
        setQuantities((prev) => ({ ...prev, [costumeId]: value }));
    };

    useEffect(() => {

        if (!group_id) return;

        fetch(`/api/Groups/${group_id}`)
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

        fetch(`/api/Costumes/Group/${group_id}`)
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
            
    }, [group_id])

    const checkAvailability = async (startDate: string, endDate: string) => {

        const quantityCheck: AvailabilityCheck = { 
            groupId: group_id,
            startDate: startDate,
            endDate: endDate
        }

        const response = await fetch('/api/Groups/CheckAvailability', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(quantityCheck)
        })

        if (!response.ok) throw new Error(`failed to check availability ${response.status}`)

        const data = await response.json();

        setCostumesByDate(data);

    };

    const [selectedImage, setSelectedImage] = useState(0);

    const addToCart = async (costumeId: string, quantity: number) => {

        const payload: CartItem = {
            costumeId: costumeId,
            quantity: quantity
        }

        try {

            const response = await fetch('/api/Carts/addItem', {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify(payload)
            })

            if (!response.ok) {
                throw new Error("Failed to add item to cart" + response.status + response.body)
            }
        
        } catch (err) {
            console.log("Failed to add item to cart" + err)
        }

    }

    return (
        <div className = "flex flex-col min-h-screen w-full bg-[#262626]">
            <NavBar  />
            <a href = "/hireShop" className = "text-white font-['Calibri'] font-bold px-5 py-10">← BACK</a>
            <main className="flex-col w-full bg-[#262626] min-h-screen">
                    {!group ? (
                        <div className="flex-col w-full bg-[#262626] min-h-screen">
                            <Link href="/hireShop" className="underline font-['Calibri'] font-bold">← (UNEXPECTED ERROR) BACK TO THE HIRE SHOP</Link>
                        </div>
                    ) : (
                        <div className = "relative flex flex-row space-x-10 items-center w-full px-10 py-5">
                            <div className = "flex flex-row w-[40%] space-x-2">
                                <img src = {group.imageUrl[selectedImage]} className = "w-[75%] rounded-[30]"/>
                                <div className = "flex flex-col space-y-2 w-full">
                                    {group.imageUrl.map((image, index) => (
                                        <button key = {`${image}-${index}`} onClick = {() => setSelectedImage(index)} className={`rounded-[30] border-2 transition ${selectedImage === index ? "border-grey scale-103 opacity-100" : "border-transparent opacity-60 hover:opacity-100"}`}>
                                            <img src = {image} className = "rounded-[30]"/>
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className = "flex flex-col bg-[#484848] rounded-[30] w-[60%] text-white space-y-10 items-center py-5">
                                <div className = "flex flex-row w-[90%] justify-between">
                                    <div className="flex flex-row gap-2 space-x-5 border-2 border-white p-2 text-white rounded-full font-['Calibri'] font-bold">
                                        <label> 
                                            FROM:  
                                            <input type = "date" value = {dateRange.from} max = {dateRange.to || undefined} onChange = {(e) => {setDateRange((prev) => ({ ...prev, from: e.target.value })), checkAvailability(e.target.value, dateRange.to)}}/>
                                        </label>
                                        <label>
                                            TO:  
                                            <input type = "date" value = {dateRange.to} min = {dateRange.from || undefined} onChange = {(e) => {setDateRange((prev) => ({ ...prev, to: e.target.value })), checkAvailability(dateRange.from, e.target.value)}}/>
                                        </label>
                                    </div>
                                    <button className = "border-2 border-white p-2 text-white rounded-full font-['Calibri'] font-bold"> TOTAL QUANTITY: {group.groupQuantity} </button>
                                </div>
                                <div className = "flex flex-col w-full">
                                    {!(costumesByDate) && (
                                        <div className = "flex flex-col w-full items-center space-y-3">
                                            {costumes?.map((costume) => (
                                                <div key = {costume.costumeId} className = "flex flex-row w-[90%] space-x-5 justify-between border-t-2 border-r-2 border-b-2 border-white rounded-full">
                                                    <div className = "flex flex-row space-x-5 items-center">
                                                        <div className = "bg-[#323232] rounded-full border-l-2 border-r-2 border-white items-center p-2 px-3"> {costume.size?.displayLabel} </div>
                                                        <h1 className = "font-['Calibri'] font-bold"> TOTAL QUANTITY: {costume.quantity} | HIRE PRICE £{costume.cost} | CHOOSE YOUR DATES TO SEE AVAILABLE QUANTITY</h1>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    {(costumesByDate) && (
                                        <div className = "flex flex-col w-full items-center space-y-3">
                                            {costumesByDate?.map((costume) => (
                                                <div key = {costume.costumeId} className = "flex flex-row w-[90%] space-x-5 justify-between border-t-2 border-b-2 border-white rounded-full">
                                                    <div className = "flex flex-row space-x-5 items-center">
                                                        <div className = "bg-[#323232] rounded-full border-l-2 border-r-2 border-white items-center p-2"> {costume.size?.displayLabel} </div>
                                                        <h1 className = "font-['Calibri'] font-bold"> QUANTITY AVAILABLE: {costume.quantity} | HIRE PRICE £{costume.cost} </h1>
                                                    </div>
                                                    <div className = "flex flex-row">
                                                        <div className = "flex flex-col space-y-0">
                                                            <input type = "number" min = "1" max = {costume.quantity} value = {quantities[costume.costumeId] ?? ""} onChange = {(e) => updateQuantity(costume.costumeId, Number(e.target.value))} placeholder = "0" className = "bg-[#484848] lg:w-50 p-2 border-l-2 border-white"/>
                                                        </div> 
                                                        <button onClick = {() => {isSignedIn ? addToCart(costume.costumeId, quantities[costume.costumeId]) : router.push('/signIn')}} className = "shrink-0 whitespace-nowrap text-sm text-white bg-[#323232] border-l-2 border-r-2 border-white rounded-r-full px-2 font-['Calibri'] font-bold">{isSignedIn ? "ADD TO CART" : "SIGN IN TO ADD ITEMS TO CART"}</button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div className = "flex flex-row w-[90%] justify-between">
                                    <h1 className = "font-['Calibri'] font-bold">PRODUCT CODE: {group_id}</h1>
                                    <button onClick = {() => setSizeGuideOpen(!sizeGuideOpen)} className = "font-['Calibri'] font-bold hover:underline">
                                        SIZE GUIDE 📏
                                    </button>
                                </div>
                                {(sizeGuideOpen) && (
                                    <div className = "absolute flex flex-col z-50 bottom-[50%] left-[25%] bg-[#262626] w-[50%]">
                                        <div className = "relative flex flex-col">
                                            <button onClick = {() => setSizeGuideOpen(!sizeGuideOpen)} className = "absolute text-white top-2 right-2"> X </button>

                                        </div>
                                    </div>
                                )}
                                <div className = "flex flex-row w-[90%] justify-between">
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