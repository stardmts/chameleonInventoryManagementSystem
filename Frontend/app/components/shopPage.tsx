"use client";

import {useState, useEffect} from "react";
import ShopCard from "./cards/shopCard";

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

export default function ShopPage() {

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
            fetch('/api/Groups')
            .then((data) => data.json())
            .then((data) => setGroups(data))
        } catch (err) {
            console.error("Fetch error", err)
        }
    };

    useEffect(() => {
        loadGroups();
    }, [])

    const categoryOptions = [
        { value: 'ALL', label: 'All'},
        { value: 'BASICS', label: 'Basics' },
        { value: 'LYRICAL', label: 'Lyrical' },
        { value: 'CONTEMPORARY', label: 'Contemporary' },
        { value: 'JAZZ_AND_TAP', label: 'Jazz and Tap' },
        { value: 'BALLET', label: 'Ballet' },
        { value: 'TUTUS', label: 'Tutus' },
        { value: 'THEME_NOVELTY', label: 'Theme / Novelty' },
        { value: 'FILM_AND_MUSICALS', label: 'Film & Musicals' },
        { value: 'ACROBATICS', label: 'Acrobatics' },
        { value: 'COMMERCIAL', label: 'Commercial' },
        { value: 'ACCESSORIES', label: 'Accessories' },
        { value: 'HATS', label: 'Hats' },
        { value: 'FILM', label: 'Film' },
        { value: 'MUSICALS', label: 'Musicals' },
        { value: 'DRESSES', label: 'Dresses' },
        { value: 'LEOTARD', label: 'Leotards' },
    ];

    const loadSpecificCategory = async (chosenCategory) => {

        if (chosenCategory == "ALL") {

            try {
                const response = await fetch('/api/Groups')

                if(!response.ok) {
                    throw new Error('Http error' + response.status)
                }

                const data = await response.json();

                setGroups(data);

            } catch (err) {
                console.log(err)
            }
        }

        try {

            const response = await fetch(`/api/Groups/Filter/Category/${chosenCategory}`)
    
            if(!response.ok) {
                throw new Error('Http error' + response.status)
            }
    
            const data = await response.json();
            
            setGroups(data);
                
        } catch (err) {
            console.error("Search error", err)
        }

    }

    return (
        <main className = "flex flex-col min-h-screen bg-[#323232] items-center w-full">
            <div className = "flex flex-row space-x-2 p-2 justify-between w-full sticky z-50 top-0 bg-[#323232]">
                <div className = "flex flex-row space-x-2">
                    <input type = "text" onChange = {(e) => searchGroups(e.target.value)} placeholder = "Search the catalogue..." className = "shrink-0 whitespace-nowrap text-sm text-white text-left bg-[#484848] w-25 lg:w-75 p-2 rounded-full border-b-2 border-white"/>
                    <button onClick = {() => {clearAll(), loadGroups()}} className = "shrink-0 whitespace-nowrap text-sm text-white bg-[#484848] border-2 border-white rounded-full p-1"> Clear Search </button>
                </div>
                <div className = "flex flex-row w-50 lg:w-250 space-x-2 overflow-x-auto custom-scrollbar">
                    {categoryOptions.map((category) => <button key = {category.value} onClick = {() => loadSpecificCategory(category.value)} className = "shrink-0 whitespace-nowrap text-sm text-white border-2 border-white rounded-full px-1"> {category.label} </button>)}
                </div>
            </div>
            <div className = "py-2 grid grid-cols-1 lg:grid-cols-5 gap-2 w-full lg:w-375 justify-items-center">
                {groups.map((group) => <ShopCard key = {group.groupId} groupId = {group.groupId} groupName = {group.groupName} cost = {group.cost} groupCategories = {group.groupCategories} groupColours = {group.groupColours} groupSizes = {group.groupSizes} groupQuantity = {group.groupQuantity} imageUrl = {group.imageUrl}/>)}
            </div>
        </main>   
    );
}