"use client"
// import * as React from "react"

import { IFoodReduced, IFood } from "@/types"

import { useState, useEffect } from "react"
import { Check, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { useRouter } from "next/navigation"
const frameworks = [
  {
    value: "next.js",
    label: "Next.js",
  },
  {
    value: "sveltekit",
    label: "SvelteKit",
  },
  {
    value: "nuxt.js",
    label: "Nuxt.js",
  },
  {
    value: "remix",
    label: "Remix",
  },
  {
    value: "astro",
    label: "Astro",
  },
]
// export function ComboboxDemo() {
//   const [open, setOpen] = React.useState(false)
//   const [value, setValue] = React.useState("")

// }






export default function HomeBar() {
    const [open, setOpen] = useState(false)
  const [value, setValue] = useState("")
  const [foods, setFoods] = useState<IFoodReduced[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const router = useRouter();

  const fetchFoods = async () => {
    const result = await fetch("/api/foods/all");
    const data = await result.json();
    const foodsReduced : IFoodReduced[ ]= data.map((food : IFood) => ({
      value : food.name.toLowerCase().replace(/ /g, '-'),
      label: food.name
    }))
    setFoods(foodsReduced);
  }

  useEffect(() => {
    const maFct = async () => {
      await fetchFoods();
      setIsLoading(false);
    }
    maFct();
  }, []);

  useEffect(() => {
    if (value.length > 0)
    {
      setIsLoading(true);
      router.push(`/food/${value}`);

    }
  }, [value]);

  return (


    <div>

      {isLoading ? (<div className="loader"></div>) : (
                <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[300px] justify-between"
        >
          {value
            ? foods.find((framework) => framework.value === value)?.label
            : "Select your food..."}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0">
        <Command>
          <CommandInput placeholder="Select your food..." className="h-9" />
          <CommandList>
            <CommandEmpty>No framework found.</CommandEmpty>
            <CommandGroup>
              {foods.map((food) => (
                <CommandItem
                  key={food.value}
                  value={food.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue)
                    setOpen(false)
                  }}
                >
                  {food.label}
                  <Check
                    className={cn(
                      "ml-auto",
                      value === food.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>

      )}

    </div>
    

  );
}
