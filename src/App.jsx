
import './App.css'
import Container from './components/Container'
import Flex from './components/Flex'
import Image from './components/Image'
import logo from './assets/Logo.png'
import Button from './components/Button'
import { MdConnectWithoutContact } from "react-icons/md";
import logoss from './assets/logos2.png'
import { GoSearch } from "react-icons/go";
import { RiFacebookFill } from "react-icons/ri";
import { FaInstagram, FaXTwitter } from "react-icons/fa6";
import { MdChevronLeft, MdKeyboardArrowRight } from "react-icons/md";
import glidex from './assets/glidex.png'
import { LuUser } from "react-icons/lu";
import { LiaShoppingBagSolid } from "react-icons/lia";

function App() {
  

  return (
   
    <>
    
      <div className='bg-[#1A1A1A] py-[20px] border-2 border-y-[#262626]'>
        <Container>
          <Flex className={"justify-between"}>
            <div className="text-white">
              <Image imgSrc={logo} />
            </div>
            <div className="text-white">
              <ul className="flex items-center gap-x-8 py-[14px]">
                <li className="hover:bg-[#141414] py-[14px] px-[24px] border border-[#262626] rounded-xl">Home</li>
                <li className="hover:bg-[#141414] py-[14px] px-[24px] border border-[#262626] rounded-xl">About Us</li>
                <li className="hover:bg-[#141414] py-[14px] px-[24px] border border-[#262626] rounded-xl">Properties</li>
                <li className="hover:bg-[#141414] py-[14px] px-[24px] border border-[#262626] rounded-xl">Services</li>
              </ul>
            </div>
            <div className="text-white">
              <Button className={"flex items-centerbg-[#141414] py-[14px] px-[24px] border border-[#262626] rounded-xl transition active:scale-90"} icon={<MdConnectWithoutContact className="text-3xl text-yellow-300 pr-2" />} btnText={"Contact Us"} />
              
            </div>

          </Flex>
          
        </Container>
      </div>

      <div className="bg-[#262626] py-5 mt-10">
        
        <Container>
          <Flex className={"justify-between"}>
                <div className="">
          <ul className="flex items-center gap-x-2.5 text-[#ffffff85]">
            <li className=' hover:text-white duration-300'>Features</li>
            <li className=' hover:text-white  duration-300'>Catalog</li>
            <li className=' hover:text-white  duration-300'>Pages</li>
          </ul>
        </div>

          <div className="">
          <Image imgSrc={logoss} />
          </div>
          
            <div className="flex justify-around text-white">
              
              <ul className="flex gap-x-4 pr-9 text-[#ffffff85]">
                <li className=' hover:text-white  duration-300'>Blogs</li>
                <li className=' hover:text-white  duration-300'>Contact</li>
              </ul>
              <div className="relative">
                <input type="text"
                 placeholder="I’am looking for..."
                  class="bg-transparent border border-gray-500 rounded-full px-4 py-1 text-sm text-white placeholder-gray-400 focus:outline-none"
                  
                />
                <GoSearch className="absolute top-[22%] right-[11px]" />

              </div>

           </div>
          </Flex>
       </Container>

      </div>
      

      <div className="bg-[#252525] py-9 mt-7">
          
        <Container>
          <Flex className={"justify-between"}>
            <div className="flex gap-x-3 text-2xl text-white ">
              <RiFacebookFill />
              <FaInstagram />
              <FaXTwitter />
                  </div>

            <div className="flex items-center text-white">
              <MdChevronLeft />
              <h4 className="px-12 text-[14px]">Free Shipping Over $756 for Members Log In</h4>
              <MdKeyboardArrowRight />

            </div>
            
            <div className="">
              
              <ul className='flex gap-x-6 items-center text-white text-[14px]'>
                <li>English</li>
                <li>USD</li>
              </ul>
            </div>
    
          </Flex>
          <hr className="w-full h-[2px] bg-[#ffffff2b] border-none my-2" />
       
               {/* Bottom section */}
  <Flex className="justify-between items-center mt-3.5">

    {/* Navigation */}
    <ul className="flex gap-x-6 items-center text-white text-[16px]">
      <li>Home</li>
      <li>Shop</li>
      <li>Blog</li>
      <li>Pages</li>
    </ul>

    {/* Logo */}
    <div className="pr-[70px]">
      <Image imgSrc={glidex} />
    </div>

    {/* Icons */}
    <div className="flex gap-x-6 text-2xl text-white">
      <LuUser />
      <LiaShoppingBagSolid />
    </div>

       </Flex>   
        </Container>
      </div>

    </>
    
  )
}

export default App
