import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const listOFServices =[
  "GST REGISTRATION & FILINGS","INCOME TAX FILINGS","COMPANY REGISTRATION","MCA & ROC COMPLAINCES","FIRM & MSME REGISTRATIONS","TRADE & DRUG LICENSES","LABOUR & FOOD REGISTRATIONS","SOCIETY, TRUST REGISTRATION 12A","80G, NITIAYOG & ISO CERTIFICATION"
]
const listOFServices1=[
  "HOME LOANS & BUSINESS LOANS","PERSONAL LOANS & MSME LOANS","CMA & PROJECT REPORTS","ACCOUNTS, CA & AUDIT SERVICES","TDS REFUNDS & TRADE MARK REG.","DSC, DIN & ICE SERVICES","PAN CARD & IEC SERVICES","EPF, ESIC REGISTRATION & FILING ","INSURANCE SERVICES"]
function App() {
  return (
    <>
      <div class="color">
        <div class="flex">
          <h1><img  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfbTFsmqSQVTZ-ryTvWDPMi3cIEeTgNgoLZHpGGzwEjg&s=10" class="img1"/>
          SRI ASSOCIATES</h1>
          <div><p>ONE STOP SOLUTONS FOR ALL YOUR TAX NEEDS</p></div>
          <hr/>
          <h3 class="h2">OUR SERVICES</h3>
          
          <div class="flex1">
          <ul>
            {
              listOFServices.map((each)=>{
                return (
                  <li>{each}</li>
                )
              })
            }
          </ul>
          <ul>
            {
              listOFServices1.map((each)=>{
                return (
                  <li>{each}</li>
                )
              })
            }
          </ul>
          </div>
          <footer>
            <div class="contactno">
              <img  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2bhiHTIK-3uh_9GvBSz4BdNOKjeHhtXsIq84QW55kSA&s=10" class="img"/>
              <a href="tel:+919573171978"> 95731-71978</a>
              <hr/>
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRVGLpOFrE7MzFIpUnrdzdHEN1ww4bLokDY4NvvbXiug&s=10" class="img"/>
              <a href="tel:+9104035737141">  040 35737141</a>
            </div>
            <br/>
            <a target="_blank"  href="https://www.google.com/maps/dir/MR+-+VK+Kitchen's,+3,+Brig+Syed+Rd,+Trillinga+Colony,+Padmavati+Colony,+Bowenpally,+Secunderabad,+Telangana+500009/17.4640411,78.4835409/@17.4639823,78.4835644,21z/data=!4m10!4m9!1m5!1m1!1s0x3bcb9b6d26e6118f:0xaf55bb6514adb28e!2m2!1d78.4835112!2d17.464055!1m1!4e1!3e9?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwoY50aiSYY_HihVHo6AXDde2PN9vsQfWiQwCE0ZLCaA&s=10" class="img"/> 
               6-45-069, ASR Complex, Center Point, New Bowenpally, Sec-bad</a>
            <br/>
            <a href="mailto:info.sriassociatess@gmail.com">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_knPoPcJ6BI4PvNEipMfVsmX-pXPdqwOvccbB4RRkEg&s=10" class="img" /> info.sriassociatess@gmail.com
            </a>
          
            <div class="door">    
              <p><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXGlDZhQ-5Vz-DDZW2I81N6sycm0f3hXYILpa3Dm8Cng&s=10" class="img"/> Door Step Service available in twin cities</p>  
            </div> 
          
          </footer>
        </div>
        </div>    
    </>
  )
}

export default App
