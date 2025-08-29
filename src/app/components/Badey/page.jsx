import React from "react";

export default function Home() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-[40px] px-[20px]">
      
      {/* ---- Text Section ---- */}
      <div className="w-full max-w-[680px] text-center mb-10">
        {/* Subheading */}
        <h1 className="text-[#CB460E] text-[14px]">
          CARACTERÍSTICAS
        </h1>

        {/* Main Heading */}
        <h1 className="text-black text-[32px] mt-2">
          La mejor opción de IPTV España: MaxTV
        </h1>
      </div>

      {/* ---- Cards Section ---- */}
      <div className="w-full h-screen flex justify-center">
        <div className="flex gap-[20px]">

            {/* components 1 */}
            <div className="space-y-4  mt-[106px]">
                {/* com1 */}
            <div className="border border-[#F0F0F0] w-[310px] h-[304px] rounded-[40px]   justify-center p-3 px-2  " >
                <div className="p-5 px-5"> 
                <img  src="com1.svg" alt="" />
                <h1 className="text-[16px] text-black w-[161px] h-[22px]">Soporte técnico 24/7</h1>
                <p className="w-[230px] h-[26px] text-[#4F4F4F] text-[14px]" >Siempre disponible para ayudarte con tu IPTV España. Nuestro equipo te acompaña en cada paso.</p>
                </div>
        
            </div>
            {/* com2 */}



            <div className="border border-[#F0F0F0] w-[304px] h-[350px] justify-center p-3 px-2 rounded-[40px]" >
  <div className="w-full overflow-x-auto">
    <div className="px-3">
      <div className="space-y-3">
        
        {/* Row 1 */}
        <div className="flex gap-[10px] overflow-x-auto flex-nowrap">
          <div className="border border-[#F0F0F0] w-[93px] h-[62px] rounded-[20px]"></div>
          <div className="border border-[#F0F0F0] w-[93px] h-[62px] rounded-[20px]"></div>
          <div className="border border-[#F0F0F0] w-[93px] h-[62px] rounded-[20px]"></div>
          <div className="border border-[#F0F0F0] w-[93px] h-[62px] rounded-[20px]"></div>
          <div className="border border-[#F0F0F0] w-[93px] h-[62px] rounded-[20px]"></div>
          <div className="border border-[#F0F0F0] w-[93px] h-[62px] rounded-[20px]"></div>
        </div>

        {/* Row 2 */}
        <div className="flex gap-[10px]  overflow-x-auto flex-nowrap">
          <div className="border border-[#F0F0F0] w-[93px] h-[62px] rounded-[20px]"></div>
          <div className="border border-[#F0F0F0] w-[93px] h-[62px] rounded-[20px]"></div>
          <div className="border border-[#F0F0F0] w-[93px] h-[62px] rounded-[20px]"></div>
          <div className="border border-[#F0F0F0] w-[93px] h-[62px] rounded-[20px]"></div>
          <div className="border border-[#F0F0F0] w-[93px] h-[62px] rounded-[20px]"></div>
          <div className="border border-[#F0F0F0] w-[93px] h-[62px] rounded-[20px]"></div>
        </div>

    </div>
  </div>
</div>

            </div>
            </div>

            {/* components 2 */}
       <div className="space-y-4  mt-[65px]">
       <div className="border border-[#F0F0F0] w-[320px] h-[350px]  rounded-[40px]" ></div>
       <div className="border border-[#F0F0F0] w-[320px] h-[192px]  rounded-[40px]" ></div>
          </div>

            {/* components 3 */}
            <div className="space-y-6 ">
            <div className="border border-[#F0F0F0] w-[550px] h-[559.56px] rounded-[40px]" ></div>
            <div className="bg-[#FAFAFA] w-[550px] h-[546px] rounded-[40px]" ></div>
            </div>

                        {/* components 3 */}

            <div className="space-y-4 mt-[54px]">
            <div className="border border-[#F0F0F0] w-[304px] h-[350px] rounded-[40px]" ></div>
            <div className="border border-[#F0F0F0] w-[304px] h-[350px] rounded-[40px]" ></div>
             </div>
        </div>
        
      </div>

    </div>
  );
}
