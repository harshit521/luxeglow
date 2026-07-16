import {RiArrowRightLine} from "@remixicon/react"
const Card = ({title, text, img, label}) => {
  return (
    <>
    <div className=' relative  transition-all duration-500 ease-in-out hover:-translate-y-2 hover:shadow-2xl'>
      <div className='group border border-gray-500 m-5 rounded-2xl text-gray-400 text-[17px] backdrop-blur-md bg-gray-50/10'>
        <div className="relative">
          <img src={img} alt='image' height="250px" width="250px" className='m-10 mb-8 rounded-xl grayscale group-hover:grayscale-0 transition-all'></img>
          <div className="absolute inset-0 flex ">
            <h2 className="absolute mt-2.5 ml-58.75 text-gray-400 text-[10px] border border-white py-0.5 px-3 rounded-4xl backdrop-blur-md bg-gray-50/10">
              {label}
            </h2>
          </div>
        </div>
          <h1 className='playfair font-medium text-white  text-[25px] ml-10 mb-4'>
            {title}
          </h1>
          <p className='max-w-62.5 ml-10'>
            {text}
          </p>
          <div className='mt-5 m-10 flex flex-row gap-1 group-hover:gap-5 transition-all duration-200'>
            <p>View Details</p>
            <RiArrowRightLine/>
          </div>
        </div>
      </div>
    </>
  )
}
export default Card
