import HomeBar from "@/components/HomeBar"
import { Suspense } from "react"
import { LongComponent } from "@/components/LongComponent"

// export function ComboboxDemo() {
//   const [open, setOpen] = React.useState(false)
//   const [value, setValue] = React.useState("")

// }






export default async function Home() {


  return (
    <div>
      <div className="flex flex-col justify-center items-center gap-4">
          <div>
                    <h1 className="text-4xl md:text-8xl font-bold">My Ca<span className="text-green-500">low</span>ries</h1>
          </div>

          <div>
                    <p className="text-xl">Check calories about your favorite food</p>
          </div>

          <div className="">
            <HomeBar />
          </div>



        </div>
    </div>
  )
  
}
