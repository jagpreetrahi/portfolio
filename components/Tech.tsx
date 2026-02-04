import Image from "next/image";
import { logoIcon } from "@/data/logo-icon";

export default function Tech () {
    return <section className="relative w-full px-8 py-10">
       <div className="max-w-5xl relative mx-auto">
           <div className="flex flex-col items-center justify-center">
              <div className="flex flex-col">
                 <p className="text-white text-xl md:text-2xl tracking-wider">
                    I'm currently looking to join a <span className="font-bold tracking-wider text-2xl text-purple-700">cross functional team</span>
                 </p>
                 <p className="text-white text-md tracking-wider mx-auto">
                    that values improving people's live through accessible design.
                 </p>
              </div>
              
              {/* Container for both icons and orbit */}
              <div className="relative w-full flex flex-col items-center">
                  {/* Programming Icons */}
                  <div className="relative flex items-center justify-center py-8 md:py-12" id="icon-grid">
                       <div className="grid grid-cols-9 gap-4 md:gap-6">
                            {logoIcon.map((logo, index) => (
                                <div 
                                    key={index} 
                                    className="mb-4"
                                    id={`icon-${index}`}
                                >
                                    <Image
                                        src={logo}
                                        alt="Logo-Icon"
                                        width={45}
                                        height={45}
                                    />
                                </div>
                            ))}
                        </div>
                  </div>

                  {/* SVG for connecting lines - positioned absolutely */}
                   <svg 
                        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
                        width="800" 
                        height="600"
                    >
                        {/* Curve 1 - connects to 1st icon (leftmost) */}
                        <path
                            d="M 400 500 Q 320 350, 200 200"
                            stroke="rgba(102, 126, 234, 0.4)"
                            strokeWidth="1"
                            fill="none"
                            strokeDasharray="5"
                            className="animate-pulse"
                        />
                        
                        {/* Curve 2 - connects to 3rd icon */}
                        <path
                            d="M 400 500 Q 370 350, 300 200"
                            stroke="rgba(102, 126, 234, 0.4)"
                            strokeWidth="1"
                            fill="none"
                            strokeDasharray="5"
                            className="animate-pulse"
                        />
                        
                        {/* Curve 3 - connects to 5th icon (middle) */}
                        <path
                            d="M 400 500 Q 400 350, 400 200"
                            stroke="rgba(102, 126, 234, 0.4)"
                            strokeWidth="1"
                            fill="none"
                            strokeDasharray="5"
                            className="animate-pulse"
                        />
                        
                        {/* Curve 4 - connects to 7th icon */}
                        <path
                            d="M 400 500 Q 430 350, 500 200"
                            stroke="rgba(102, 126, 234, 0.4)"
                            strokeWidth="1"
                            fill="none"
                            strokeDasharray="5"
                            className="animate-pulse"
                        />
                        
                        {/* Curve 5 - connects to 9th icon (rightmost) */}
                        <path
                            d="M 400 500 Q 480 350, 600 200"
                            stroke="rgba(102, 126, 234, 0.4)"
                            strokeWidth="1"
                            fill="none"
                            strokeDasharray="5"
                            className="animate-pulse"
                        />
                    </svg>

                  {/* Orbit Section with Radial BG */}
                  <div className="relative flex justify-center items-center w-full mt-8">
                      {/* Radial bg */}
                      <div
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                          w-[500px] h-[500px]
                          bg-[radial-gradient(circle,#763CAC_0%,#320F85_100%)]
                          rounded-full blur-3xl opacity-50 pointer-events-none -z-10"
                      />
                      
                      {/* Center orbit container */}
                      <div className="relative flex justify-center items-center w-[500px] h-[500px]">
                          {/* Central circle */}
                          <div className="center-circle">
                              <div>
                                  <svg width="60" height="60" viewBox="0 0 35 43" fill="none" xmlns="http://www.w3.org/2000/svg">
                                      <path d="M0 2H35" stroke="white" strokeWidth="4"/>
                                      <path d="M0 40.5518H35" stroke="white" strokeWidth="4"/>
                                      <path d="M21.4375 2L7 20.8276L21.4375 41" stroke="white" strokeWidth="4"/>
                                  </svg>
                              </div>
                          </div>
                          
                          {/* Orbits */}
                          <div className="orbit orbit-1">
                              <div className="orbit-icon icon-1"><span>🚀</span></div>
                              <div className="orbit-icon icon-2"><span>⭐</span></div>
                              <div className="orbit-icon icon-3"><span>🌙</span></div>
                          </div>
                          
                          <div className="orbit orbit-2">
                              <div className="orbit-icon icon-4"><span>🌟</span></div>
                              <div className="orbit-icon icon-5"><span>🪐</span></div>
                              <div className="orbit-icon icon-6"><span>☄️</span></div>
                              <div className="orbit-icon icon-7"><span>🛸</span></div>
                          </div>
                      </div>
                  </div>
              </div>
            </div> 
       </div>
    </section>
}
