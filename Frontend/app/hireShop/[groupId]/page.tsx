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

export default function productPage() {

    const params = useParams();

    const groupId = params.groupId as string;

    const [group, setGroup] = useState<Group | null>(null);
    const [error, setError] = useState(false);

    useEffect(() => {

        if (!groupId) return;

        fetch(`/api/Groups/${groupId}`)
            .then((response) => {
                if (!response.ok) throw new Error("Group not found")
                return response.json();
            })
            .then((data) => {
                setGroup(data);
            })
            .catch((err) => {
                console.error(err);
                setError(true);
            });
            
    }, [groupId])

    const [selectedImage, setSelectedImage] = useState(0);

    return (
        <div>
        <NavBar/>
        <main className="flex-col w-full bg-[#262626]">
                {!group ? (
                    <div className="flex-col w-full bg-[#262626] min-h-screen">
                        <Link href="/hireShop" className="underline font-['Calibri'] font-bold">← (UNEXPECTED ERROR) BACK TO THE HIRE SHOP</Link>
                    </div> /* error */
                ) : (
                    <div className = "flex flex-row space-x-10 items-center w-full px-10 py-5">
                        <img src = {group.imageUrl[selectedImage]} className = "w-[30%] rounded-[30]"/>
                        <div className = "flex flex-col bg-[#484848] rounded-[30] w-full text-white">
                            <div className = "flex flex-row w-full">
                                {/* here is the date range selector */}
                                <button className = "border-2 border-white p-2 text-white rounded-full font-['Calibri'] font-bold"> TOTAL QUANTITY: {group.groupQuantity} </button>
                            </div>
                            <div className = "flex flex-col">
                                {/* here is the sizes and add to basket stuff */}
                            </div>
                            {/* size guide on far bottom right in a pop up*/}
                            <div className = "flex flex-row">
                                {/* the part where bottom left it says contact us for more quantity we may have more and right is book a meeting, will also have a book a meeting banner somewhere on the site */}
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