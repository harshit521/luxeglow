const Card = ({title, text, img, label}) => {
  return (
    <>
    <div className='relative  transition-all duration-500 ease-in-out hover:-translate-y-2 hover:shadow-2xl'>
        <div className='border border-gray-100 m-5 rounded-2xl text-gray-400 text-[17px]'>
        <div className="relative">
          <img src={img} alt='image' height="250px" width="250px" className='m-[40px] mb-8 rounded-xl'></img>
          <div className="absolute inset-0 flex ">
            <h2 className="absolute mt-[10px] ml-[235px] text-gray-400 text-[10px] border-1 border-white py-0.5 px-3 rounded-4xl backdrop-blur-md bg-gray-50/10">
              {label}
            </h2>
          </div>
          </div>
          <h1 className='text-white  text-2xl ml-[40px] mb-4'>
            {title}
          </h1>
          <p className='max-w-[250px] ml-[40px]'>
            {text}
          </p>
        </div>
      </div>
    </>
  )
}
// mt-[10px] ml-[243px]
export default Card
