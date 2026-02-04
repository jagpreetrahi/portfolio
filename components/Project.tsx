import { projectData } from "@/data/project"
export default function Project() {
    return <section className="relative w-full px-2 sm:px-4 md:px-8 py-10">
               <div className="relative md:max-w-5xl mx-auto">
                 <h1 className="text-white text-xl sm:text-2xl md:text-3xl mb-8 sm:mb-16 md:mb-24">Projects</h1>

                 
                    {projectData.map((project, index) => {
                        const isEven = index % 2;
                        return <div key={index} className="grid grid-cols-2 gap-2 sm:gap-6 md:gap-12 items-center mb-6 md:mb-8">
                            {/* Left */}
                            <div  className={`${isEven ? "order-1" : "order-2"} relative mb-4`}>
                                <h2 className="text-white text-sm sm:text-xl md:text-2xl font-bold mb-2  md:mb-4">
                                    Example Project
                                </h2>

                                <div className="w-full h-[60px]  md:h-[100px] rounded-lg md:rounded-xl bg-[radial-gradient(ellipse_at_top_left,#6B46C1_0%,#553C9A_30%,#4C1D95_100%)]">
                                    
                                </div>
                            </div>
                               {/* Right */}
                                <div className={`relative ${isEven ? "order-2" : "order-1"}`}>
                                    <div className="absolute -top-6 sm:-top-12 md:-top-24 -left-6 sm:-left-12 md:-left-24 w-[100px] h-[100px] sm:w-[200px] sm:h-[200px] md:w-[300px] md:h-[300px] bg-[radial-gradient(circle,#763CAC_0%,#320F85_100%)] rounded-full blur-2xl md:blur-3xl opacity-40 pointer-events-none"></div>

                                    <div className="relative z-30 w-full h-[120px] md:h-[250px]  bg-[#2B0B3A] rounded-lg md:rounded-xl overflow-hidden">
                                        <img src="visualize.png" alt="" className="md:w-full  md:h-full object-fill py-10 px-4  md:p-4 rounded-md" />
                                    </div>
                                </div>
                        </div>
                       
                    })}
                     
                
            </div>
    </section>
}







