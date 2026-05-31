import { RiMoonLine } from "@remixicon/react";
const NavBar = () => {
  return (
    <div className='flex flex-row justify-between px-32 bg-[rgb(20,19,19)] '>
      <div className='bitcount text-2xl pt-1.5 text-amber-50'>LUXEGLOW SALON</div>
      <div className='flex flex-row gap-8 pt-1.5 text-amber-50'>
        <div className='hover:underline hover:-translate-y-0.5 underline-offset-4 duration-200 hover:text-amber-100'>Home</div>
        <div className='hover:underline hover:-translate-y-0.5 underline-offset-4 duration-200 hover:text-amber-100'>Services</div>
        <div className='hover:underline hover:-translate-y-0.5 underline-offset-4 duration-200 hover:text-amber-100'>Stylists</div>
        <div className='hover:underline hover:-translate-y-0.5 underline-offset-4 duration-200 hover:text-amber-100'>Gallery</div>
        <div className='hover:underline hover:-translate-y-0.5 underline-offset-4 duration-200 hover:text-amber-100'>Pricing</div>
        <div className='hover:underline hover:-translate-y-0.5 underline-offset-4 duration-200 hover:text-amber-100'>Contact</div>
      </div>
     <div className="flex flex-row gap-4 pt-2 text-amber-50">
        <div className="pt-0.5">
          <RiMoonLine />
        </div>
        <div className="relative pb-1.5 group">
          <div className="absolute inset-0 rounded-full bg-amber-100/20 blur-lg opacity-0 transition-all duration-200 group-hover:opacity-100"></div>
          <button className="relative border border-black rounded-4xl px-2 py-1 text-xs bg-amber-50 text-black">
            BOOK NOW
          </button>
        </div>
      </div>
    </div>
  )
}

export default NavBar