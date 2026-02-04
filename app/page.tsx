import ShowArticles from "@/components/Article";
import Experience from "@/components/Experience";
import IntroSection from "@/components/Introduction";
import Project from "@/components/Project";
import Tech from "@/components/Tech";


export default function Home() {
  return (
    <main>
       <IntroSection/>
       <Experience/>
       <Tech/>
       <Project/>
       <ShowArticles/>
    </main>
  );
}
