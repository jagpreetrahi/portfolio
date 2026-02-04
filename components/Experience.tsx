"use client"
import { experienceData } from "@/data/experience"
import { useState } from "react"


export default function Experience() {

    const [selectedExperience, setSelectedExperience] = useState<any | null>(null);
    
    return (
        <section className="relative w-full px-8 py-6 md:py-8 overflow-hidden">
            {/* Circular radial background in center */}
            <div className="md:block hidden absolute top-1/4 left-[45%] -translate-x-1/2 -translate-y-1/4 w-[500px] h-[500px] bg-[radial-gradient(circle,#763CAC_0%,#320F85_100%)] rounded-full blur-3xl opacity-50 pointer-events-none"></div>
            {/* Content  */}
            <div className="relative max-w-5xl mx-auto ">
                <div className="flex flex-col">
                   <h1 className="text-white text-3xl  mb-8">Work Experience</h1>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {experienceData.map((exp) => (
                            <ExperienceCard
                                key={exp.id}
                                experience={exp}
                                variant="compact"
                                onLearnMore={() => setSelectedExperience(exp)}
                            />
                        ))}
                    </div> 
                </div>
            </div>
            {selectedExperience && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="md:max-w-xl w-full  relative max-h-[90vh] overflow-y-auto">
                        <ExperienceCard
                            experience={selectedExperience}
                            variant="detailed"
                        />

                        <button
                            onClick={() => setSelectedExperience(null)}
                            className="absolute top-2 right-2 text-white text-xl flex-shrink-0"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}

        </section>
    )
}

/* creating a re-uable component for each card */
function ExperienceCard ({experience, variant = "compact",  onLearnMore} : {experience : any,  variant?: "compact" | "detailed",  onLearnMore?: () => void}) {
  return (
     <div className="bg-[linear-gradient(to_right,rgba(44,18,80,0)_0%,rgba(44,18,80,1)_100%),linear-gradient(135deg,#693B93,#4F228D,#2C1250)] backdrop-blur-sm border border-purple-500/20 rounded-lg  p-4 md:p-6 w-full">
            <div className="grid grid-cols-1 w-full gap-4">
                <div className="min-w-0">
                    <h2 className="text-white text-xl md:text-2xl font-semibold break-words">
                        {experience.position}
                    </h2>
                    <p className="text-purple-400 text-base md:text-lg">
                        {experience.company}
                    </p>

                    {variant === "detailed" && (
                        <>
                            <p className="text-gray-300 my-4 text-sm md:text-md">
                                {experience.description}
                            </p>

                            <div className="flex flex-wrap gap-2">
                                <span className="text-white text-sm md:text-md tracking-wider font-semibold w-full mb-1">Tech Stack</span>
                                {experience.technologies.map((tech: string, i: number) => (
                                    <span
                                        key={i}
                                        className="px-2 md:px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs md:text-sm break-all"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </>
                    )}

                    {variant === "compact" && (
                        <button
                        onClick={onLearnMore}
                        className="bg-[#2C1250] rounded-lg mt-4 px-3 py-1 text-white font-semibold"
                        >
                        Learn More
                        </button>
                    )}
                    </div>

                    <div className="text-gray-400 text-xs md-text-sm md:text-right whitespace-nowrap mt-2">
                     {experience.duration}
                    </div>
                </div>
          </div>
    )
}