"use client";

import GroupCard from "../components/cards/groupStockCard"
import { useEffect, useState } from "react";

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


export default function StockPage() {

    const [groups, setGroups] = useState<Group[]>([]);

    const clearAll = () => {
        setGroups([]);
    }
    
    const searchGroups = async (search: string) => {
        try {
                
            if (search == "") {
                clearAll();
                loadGroups();
                return;
            }
    
            const response = await fetch(`/api/Groups/Search/${search}`, {credentials: 'include'})
    
            if(!response.ok) {
                throw new Error('Http error' + response.status)
            }
    
            const data = await response.json();
            setGroups(data);
                
        } catch (err) {
            console.error("Search error", err)
        }
    };
    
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
            <div className = "flex flex-row px-5 w-full">  
                <input type = "text" onChange = {(e) => searchGroups(e.target.value)} placeholder = "Search the costume catalogue..." className = "text-white text-left bg-[#484848] w-full lg:w-100 p-2 rounded-full border-b-2 border-white"/>
                <button onClick = {() => {clearAll(), loadGroups()}} className = "text-white bg-[#484848] border-2 border-white rounded-full p-1" > Clear Search </button>
            </div>                  
            <ul className = "flex flex-col items-center space-y-2 overflow-y-auto h-auto lg:min-h-screen w-full text-white rounded px-5 py-5">
                {groups.map((group) => (<GroupCard key = {group.groupId} groupId = {group.groupId} groupName = {group.groupName} cost = {group.cost} groupCategories = {group.groupCategories} groupColours = {group.groupColours} groupSizes = {group.groupSizes} groupQuantity = {group.groupQuantity} imageUrl = {group.imageUrl}/>))}
            </ul>
        </main>   
    );
}