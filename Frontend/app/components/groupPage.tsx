"use client";

import GroupCard from "../components/cards/groupStockCard"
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


export default function StockPage() {

    const [groups, setGroups] = useState<Group[]>([]);

    const clearAll = () => {
        setGroups([]);
    }
    
    const loadGroups = async () => {
        try {
            fetch('/api/Groups', {credentials: 'include'})
            .then((data) => data.json())
            .then((data) => setGroups(data))
        } catch (err) {
            console.error("Fetch error", err)
        }
    };

    useEffect(() => {
        loadGroups();
    }, []) 

    return (
        <main className = "flex flex-col bg-[#323232] space-y-5 min-h-screen w-full items-center">
            <header className = "text-center bg-[#484848] w-full p-0.5 border-b-2 text-white text-sm lg:text-2xl border-white">
                All stock:
            </header>                
            <ul className = "flex flex-col items-center space-y-2 overflow-y-auto h-auto lg:min-h-screen w-full text-white rounded px-5 py-5">
                {groups.map((group) => (<GroupCard key = {group.groupId} groupId = {group.groupId} groupName = {group.groupName} groupCategories = {group.groupCategories} groupColours = {group.groupColours} groupSizes = {group.groupSizes} groupQuantity = {group.groupQuantity} imageUrl = {group.imageUrl}/>))}
            </ul>
        </main>   
    );
}