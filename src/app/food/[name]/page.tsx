import { Divide } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton"
import { TableFood } from "@/components/TableFood";
import { Suspense } from "react"
import LoadingTableFood from "@/components/LoadingTableFood";
import { notFound } from "next/navigation";

import { ChartRadialShape} from "@/components/RadialChart"

import { Metadata } from "next";

export async function generateMetadata({params} : { params: Promise<{name : string}>}) : Promise<Metadata>
{
    const new_params = await params;
    return {
        title : `About ${new_params.name}`,
        description: `Learn more about  ${new_params.name} : calories, fat, proteins...`
    }
}

export default async function Page({ params } : { params : Promise<{ name: string}>})
{
    const new_params = await params;

    const result = await fetch(`http://localhost:3000/api/foods/${new_params.name}`);

    if (!result.ok)
    {
        notFound();
        return (<div>Error : non trouve</div>)
    }
    const result_obj = await result.json();

    // const result_obj = {a:"eee"}

    console.log(result_obj);
    return(
        <div className="container">
            <div className="mt-60 md:mt-10">


            <div className="flex flex-col md:flex-row gap-10 items-center">
                <div className="flex-1">
                    <div className="flex justify-center">
                        
                        <div className="flex flex-col justify-center text-center">
                            
                                    <Suspense fallback={<p>Loading....</p>}>
            <ChartRadialShape myfood={result_obj}/>
       </Suspense>

                            {/* <ChartRadialShape myfood={result_obj}/> */}
                        </div>
                        

                    </div>
                </div>
                <div className="flex-1">
                    <div className="flex justify-center">






                        

                    </div>
                    <div className="">



        <Suspense fallback={<LoadingTableFood />}>
            <TableFood name={new_params.name} myfood={result_obj}/>
       </Suspense>

                    

                    </div>


                </div>
            </div>
            </div>


        </div>
    )
}