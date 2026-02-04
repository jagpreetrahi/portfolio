"use client";
import { useInView } from "react-intersection-observer"
import { useEffect, useState } from "react"

const articleData = [{
      name: "My GSoC Community Bonding Journey with JSON Schema", img: "gsoc.png", url: 'https://medium.com/@jagpreet1615/my-gsoc-community-bonding-journey-with-json-schema-98d92f15d815'
    },

    {
        name : "Transaction in Database" , img:"transaction.jpg" , url : 'https://jaggyblogs.hashnode.dev/transaction-in-databases'
    },

    {
        name : "Coercion in JavaScript" , img:"coercion.png", url : 'https://jaggyblogs.hashnode.dev/coercion-in-javascript'
    },

    {
    name : "First month of coding progress with JSON Schema in GSoC" , img : "json-schema.png" ,  url : "https://medium.com/@jagpreet1615/my-gsoc-2025-first-month-of-coding-progress-with-json-schema-f277ad8ce817"
    },

    {
    name : "Journey from midterm to final evaluation" , img : "final_evaluation.jpg" ,  url : "https://medium.com/@jagpreet1615/my-gsoc-journey-from-midterm-to-final-evaluation-49e7b8c5ea1c"
    },

    {
    name : "How to deploy the frontend on AWS" , img : "aws.png" ,  url : "https://medium.com/@jagpreet1615/how-to-deploy-frontend-on-aws-a5fd96a54bd5"
    }
]

export default function ShowArticles(){

    return (
        <div className="relative w-22 md:w-full flex flex-col md:py-10">
            <h1 className="text-white text-3xl  mb-10 ">Articles</h1>
          <div className="grid grid-cols-2 mt-5  mx-10 md:mx-24 md:grid-cols-3 gap-4 md:gap-6  md:mb-4">
            {articleData.map((data, index) => (
              <Article key={data.name} img= {data.img} name={data.name} url={data.url} delay={index * 300} />
            ))}
          </div>
        </div>
      );
}

function Article({img, name, url , delay} : {img: string, name: string, url: string, delay: number}){

    const [playcontainer, setPlayContainer] = useState(false);
    const [ref , inView] = useInView({triggerOnce : true})

    useEffect(() => {
        if(inView){
            setTimeout(() => setPlayContainer(true), delay)
        }
    }, [inView , delay])
  
    return (
        <div className="relative flex flex-col md:w-full items-center transition
            transform
            hover:scale-110
            active:-translate-y-2
            focus:outline-none" ref={ref}>
           
           {playcontainer && (
              <div 
                className="flex flex-col relative items-center
                    px-2 py-1 md:px-4 md:py-2
                     mx-14 md:mx-8
                    w-48 h-52
                    md:w-64 md:h-80
                    max-w-64 max-h-80
                    overflow-hidden
                "

              >
                <img src={img}  className="w-32 h-32 md:w-44 md:h-44  mt-2" />
                <a href={url} target="_blank"  className="text-blue px-2 py-1  md:px-4 md:py-2 font-medium text-center mt-4 text-white" style={{letterSpacing : '3px', fontFamily : 'Savate , sans-serif'}}>
                    {name}
                </a>
              </div>
           )} 
           
        </div>
    )
}




