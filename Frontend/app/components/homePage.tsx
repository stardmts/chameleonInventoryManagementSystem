"use client";

export default function homePage() {

    return (
        <main className = "flex flex-col min-h-screen items-center w-full">
            <div className = "flex flex-col w-full items-center bg-[#484848] p-10">
                <img src = "/logos/CHAMELEON_LOGO.svg" className = "w-[50%]"/>
            </div>
            <div className = "w-full h-[5px] bg-[linear-gradient(to_right,_#6DABE3_0%,_#6DABE3_11.11%,_#FF1100_11.11%,_#FF1100_22.22%,_#0E9729_22.22%,_#0E9729_33.33%,_#D6DE00_33.33%,_#D6DE00_44.44%,_#EC7705_44.44%,_#EC7705_55.55%,_#1CABA5_55.55%,_#1CABA5_66.66%,_#E87086_66.66%,_#E87086_77.77%,_#AD82CC_77.77%,_#AD82CC_88.88%,_#58206A_88.88%,_#58206A_100%)]"/>
            <div className = "flex flex-row w-full justify-around py-5 bg-[#484848]">
                <img src = "https://imagedelivery.net/hEVa-AzR_-2RoJkhVOtZXg/acc88106-598a-49a2-bb89-e2d0a2345c00/chameleonWebsite" className = "w-[32%] h-[32%] rounded"/>
                <img src = "https://imagedelivery.net/hEVa-AzR_-2RoJkhVOtZXg/f36879c9-327b-44b8-2271-0139caed3100/chameleonWebsite" className = "w-[32%] h-[32%] rounded"/>
                <img src = "https://imagedelivery.net/hEVa-AzR_-2RoJkhVOtZXg/f26bf4d2-ac6c-4b3c-d24c-56b293b3fe00/chameleonWebsite" className = "w-[32%] h-[32%] rounded"/>
            </div>
            {/* Some text here*/}
            {/* The process*/}
            {/* View the catalogue*/}
            {/* our story*/}
        </main>   
    );
}