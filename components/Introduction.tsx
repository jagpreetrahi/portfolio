export default function IntroSection() {
    return (
        <section className="relative w-full  px-8 py-20">
            <div className="md:max-w-5xl  mx-auto">
                <div className="relative">
                    <div className="flex flex-row md:gap-4 md:mb-4">
                        <div className="relative w-32 h-32 md:w-48 md:h-48  rounded-full p-2 flex-shrink-0">
                            <div className="absolute top-1/2 left-[45%] -translate-x-1/2 -translate-y-1/2 w-[150px] h:[150px] md:w-[200px] md:h-[300px] bg-[radial-gradient(circle,#763CAC_0%,#320F85_100%)] rounded-full blur-3xl opacity-30 pointer-events-none"></div>
                          <img src="pajji.png" alt="The Icon Image" className="w-full h-full object-cover rounded-full relative " />
                        </div>
                        <div className="relative flex flex-col">
                            <div className="relative flex items-start mb-8">
                                {/* Arrow pointing LEFT to the image */}
                                <svg 
                                    width="80" 
                                    height="60" 
                                    viewBox="0 0 80 60" 
                                    fill="none"
                                    className="md:block flex-shrink-0 hidden"

                                >
                                    {/* Curved path from RIGHT (text) to LEFT (image) */}
                                    <path 
                                        d="M75 20 Q 40 5, 10 25" 
                                        stroke="white" 
                                        strokeWidth="0.5" 
                                        fill="none"
                                        strokeLinecap="round"
                                    />
                                    {/* Arrow head pointing LEFT toward image */}
                                    <path 
                                        d="M10 25 L18 30 M10 25 L18 20" 
                                        stroke="white" 
                                        strokeWidth="0.5" 
                                        strokeLinecap="round"
                                    />
                                </svg>
                                
                                <p className="text-white  text-sm md:mx-4 md:text-md">
                                    Hello! I am <span className="text-purple-500 font-semibold tracking-wider text-md md:text-lg">Jagpreet Singh</span>
                                </p>
                            </div>
                            
                            {/* Main Heading - Below text, aligned with image */}
                            <div>
                                <h1 className="text-white  text-sm md:text-md  md:mb-2 tracking-wide md:tracking-wider">
                                    A Engineer who
                                </h1>
                                <h1 className="text-white text-xl md:text-4xl font-semibold md:font-bold mb-1 md:mb-2">
                                    Judges a book
                                </h1>
                                <h1 className="text-white text-xl md:text-4xl font-semibold mb-2 md:mb-4">
                                    by its <span className="text-purple-500 border border-gray-500 rounded-[60%_40%_50%_50%] rotate-[30deg] px-2 py-1">Cover</span>...
                                </h1>
                                
                                {/* Subtext */}
                                <p className="text-gray-400 text-sm mb-4 md:mb-8">
                                    Because if the cover does not impress you what else can?
                                </p>
                            </div>
                            
                        </div>
                        
                    </div>
                    
                    {/* Bottom section - Developer info (full width or left-aligned) */}
                    <div className="mt-4 md:mt-6">
                        {/* Developer Title with Cursor */}
                        <div className="mb-6">
                            <h2 className="text-white text-xl md:text-4xl font-semibold flex items-center gap-1">
                                I'm a Software Engineer.
                                <span className="inline-block w-0.5 h-8 bg-white animate-pulse ml-1"></span>
                            </h2>
                            <p className="text-gray-400 text-sm mt-2 shrink-0">
                                Currently, I'm a pursuing Bacheol's degree in  <span className="text-blue-400">Computer Science</span>.
                            </p>
                        </div>
                        
                        {/* Description */}
                        <p className="text-gray-300 text-base max-w-2xl">
                            A self-taught UI/UX designer, functioning in the industry for 3+ years now.
                            I make meaningful and delightful digital products that create an equilibrium
                            between user needs and business goals.
                        </p>
                    </div>
                    
                </div>
                
            </div>
        </section>
    )
}
