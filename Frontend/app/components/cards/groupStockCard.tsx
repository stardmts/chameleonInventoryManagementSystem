interface Group {
    groupId: string;
    groupName: string;
    groupQuantity: number;
    groupCategories: string[];
    groupColours: string[];
    groupSizes: string[];
    imageUrl: string[];
}


export default function groupStockCard({groupId, groupName, groupCategories, groupColours, groupSizes, groupQuantity, imageUrl}: Group) {

    return (
        <main className = "flex flex-col lg:flex-row border-b-2 border-white rounded-xl bg-[#484848] lg:items-center w-full px-2 py-2 space-x-5 text-wrap shadow-2xl">
            <div className = "flex flex-row space-x-2 text-white w-full text-sm lg:text-2xl justify-between">
                <p>
                    {groupId} | {groupName} | {/*cost: £{cost}*/} | Colour: {groupColours.join(", ")} | Size: {groupSizes.join(", ")} |  Category: {groupCategories.join(", ")} | Total quantity: {groupQuantity} | 
                </p>
            </div>
        </main>
    );
}