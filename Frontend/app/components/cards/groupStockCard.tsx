interface Group {
    groupId: string;
    name: string;
    cost: number;
    groupQuantity: number;
    categories: string[];
    colours: string[];
    sizes: string[];
    imageUrls: string[];
}


export default function CostumeCard({groupId, name, cost, categories, colours, sizes, groupQuantity, imageUrls} : Group) {

    return (
        <main className = "flex flex-col lg:flex-row border-b-2 border-white rounded-xl bg-[#484848] lg:items-center w-full px-2 py-2 space-x-5 text-wrap shadow-2xl">
            <div className = "flex flex-row space-x-2 text-white w-full text-sm lg:text-2xl justify-between">
                <p>
                    {groupId} | {name} | {/*cost: £{cost}*/} | Colour: {colours.join(", ")} | Size: {sizes.join(", ")} |  Category: {categories.join(", ")} | Total quantity: {groupQuantity} | 
                </p>
            </div>
        </main>
    );
}