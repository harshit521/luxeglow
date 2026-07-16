import {RiStarFill} from "@remixicon/react"
const Stylists = ({name,rating,label,imgUrl}) => {
  return (
    <>
      <div className='group relative overflow-hidden rounded-4xl border border-[rgb(71,71,71)]'>
        <img className='transition-transform duration-800 ease-in-out group-hover:scale-[1.1]'
        src={imgUrl}
        alt="Stylist"
        height="450px"
        width="340px"
        ></img>
        <div className="absolute inset-0 rounded-2xl bg-linear-to-t from-black/80 to-transparent"></div>
        <div className="absolute inset-0 flex flex-col mt-50 p-4">
        <div className="text-white flex flex-row gap-2 items-center">
            <span><RiStarFill size={14}/></span>
            <span>{rating}</span>
            <span>{label}</span>
        </div>
        <p className="playfair text-gray-300 text-2xl font-medium mb-4">
          {name}
        </p>
        <button className="px-6 py-2 rounded-full bg-white text-black">
            Book {name.split(" ")[0]}
        </button>
    </div>
      </div>
    </>
  )
}

export default Stylists