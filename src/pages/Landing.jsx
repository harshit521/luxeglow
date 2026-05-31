const Landing = () => {
  return (
    <div className="min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),
        url('/background.png')`,
      }}>
      <div className='min-h-screen flex flex-col items-center justify-center text-center'>
        <p className="text-white/80 uppercase tracking-[0.4em] text-sm mb-8">
          The Art Of Sanctuary
        </p>
        <h1 className="playfair text-white  md:text-6xl leading-tight max-w-5xl">
          Luxury Beauty & Grooming Experience
        </h1>
        <div className='flex gap-4 text-amber-50 mt-16'>
        <div className='relative pb-1.5 group'>
        <div className="absolute inset-0 rounded-full bg-amber-100/20 blur-lg opacity-0 transition-all duration-200 group-hover:opacity-100"></div>
          <button className='border rounded-4xl py-4 px-16 bg-white text-black'>
            BOOK APPOINTMENT
          </button>
          </div>
          <button className='border border-gray-400 hover:border-amber-50 rounded-4xl py-4 px-16 bg-white/20 backdrop-blur-md'>
            EXPLORE SERVICES
          </button>
        </div>
      </div>
    </div>
  )
}

export default Landing