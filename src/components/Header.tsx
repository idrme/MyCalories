import { Button } from "./ui/button"
import Link from "next/link"
import Image from "next/image"

export default function Header(){
    return (
        <header>
            <nav className="bg-gray-900 text-white px-6 py-3 flex items-center justify-between fixed w-full">
  <div className="text-xl font-bold">

        <div className="flex items-center">
            <Link href="/" className="flex items-center">
                    <img src="https://cdn2.iconfinder.com/data/icons/fruits-66/50/Fruits_Outline-06-512.png" width={32} height={32} alt="Logo" />
                        <h1 className="">My Ca<span className="text-green-500">low</span>ries</h1>

            </Link>

        </div>


  </div>
  
  <div className="flex space-x-6">
    
    <Button variant="ghost" className="hover:text-gray-300"><Link href='#'>Login</Link></Button>
    <Button variant="ghost" className="hover:text-gray-300"><Link href='#'>Register</Link></Button>
  </div>

</nav>

        </header>
    )
}