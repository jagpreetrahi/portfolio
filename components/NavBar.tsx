import { Roboto } from 'next/font/google'
 
const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
})

export default function NavBar() {
    return (
        <nav className="w-full bg-[#1A0B2E] px-4 py-3">
            <div className="flex items-center justify-between md:justify-around mx-auto md:max-w-7xl">
                <div className="flex items-center">
                    <svg width="30" height="30" viewBox="0 0 35 43" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 2H35" stroke="white" strokeWidth="4"/>
                        <path d="M0 40.5518H35" stroke="white" strokeWidth="4"/>
                        <path d="M21.4375 2L7 20.8276L21.4375 41" stroke="white" strokeWidth="4"/>
                    </svg>
                </div>
                
                {/* Responsive navigation - smaller text on mobile */}
                <ul className={`${roboto.className} flex list-none flex-row gap-2 md:gap-8 text-white tracking-wide text-xs md:text-base`}>
                    <li className="cursor-pointer hover:text-gray-300 transition-colors">Home</li>
                    <li className="cursor-pointer hover:text-gray-300 transition-colors">About</li>
                    <li className="cursor-pointer hover:text-gray-300 transition-colors">Projects</li>
                    <li className="cursor-pointer hover:text-gray-300 transition-colors">Experience</li>
                    <li className="cursor-pointer hover:text-gray-300 transition-colors">Contact</li>
                </ul>
            </div>
        </nav>
    )
}