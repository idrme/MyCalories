import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"


import { IFood } from "@/types"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"


export async function TableFood(props : {myfood : IFood, name : string} ) {


    const new_params = {name : props.myfood.name};

    const result = await fetch(`http://localhost:3000/api/foods/${props.name}`);

    if (!result.ok)
    {

        return (<div>Error : non trouve</div>)
    }
    const result_obj : IFood = await result.json();
    console.log("av");
    console.log(result_obj);

  return (
    <div className="p-10">
        <div className="text-center"><h2 className="text-2xl">Valeurs nutritionnelles</h2></div>
        
    <Table>
      <TableHeader>
        <TableRow>
        </TableRow>
      </TableHeader>
      <TableBody>
        
      {Object.entries(result_obj).map(([cle, valeur]) => (
        <TableRow key={cle}>
            <TableCell colSpan={3}>{cle}</TableCell>
            {/* <TableCell className="text-right">{valeur.map((obj : string) => (obj + " "))}</TableCell> */}
            {/* <TableCell className="text-right">{valeur}</TableCell> */}
            {Array.isArray(valeur) ? (<TableCell className="text-right">
                
                {valeur}
                </TableCell>) : (<TableCell className="text-right">{valeur}</TableCell>)}
          </TableRow>

      ))}


      </TableBody>
      {/* <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$2,500.00</TableCell>
        </TableRow>
      </TableFooter> */}
    </Table>
    </div>
  )
}
