import Card from "../components/Card.jsx"
import hair from "../assets/img-3.png"
import skin from "../assets/img-1.png"
import spa from "../assets/img-2.png"

const Landing = () => {
  return (
    <>
      <div className="min-h-screen bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(20,19,19,1)),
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
          <div className='relative group'>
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
      <div className="min-h-screen bg-cover bg-center bg-[rgb(20,19,19)] ">
        <div className='playfair text-white text-[40px] items-center justify-center text-center'>Bespoke services</div>
        <div className="text-center text-gray-400 text-base mt-2">Tailored treatments designed for the modern individual, blending traditional 
        <br/>techniques with cutting-edge luxury</div>
        <div className='flex flex-row justify-center items-center mr-[70px] ml-[70px] mt-[75px]'>
          <Card title="Master HairCraft"  text="Precision cutting and editorial styling curated by our lead artisans to relect you unique persona." img={hair} label="HAIR"/>
          <Card title="Luminous Facials"  text="Advance skincare therapies utilizing rare ingredients and regenerative technologies for eternal radiance." img={skin} label="SKIN"/>
          <Card title="Total Scantuary"  text="Holistic body rituals esigned to dissolve stress and restore equilibrium in your private treatment suites." img={spa} label="SPA"/>
        </div>
      </div>
    </>
  )
}
export default Landing
