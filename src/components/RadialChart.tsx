"use client"

import { IFood } from "@/types"

import { TrendingUp } from "lucide-react"
import {
  Label,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ChartConfig, ChartContainer } from "@/components/ui/chart"

export const description = "A radial chart with a custom shape"


export function ChartRadialShape(props : {myfood : IFood}) {


    const chartData = [
  { browser: "safari", visitors: props.myfood.calories, fill: "var(--color-safari)" },
]

const chartConfig = {
  visitors: {
    label: "Calories",
  },
  safari: {
    label: "Safari",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig


enum Jauge {
    Peu,
    Moyen,
    Beaucoup
}
let jauge : Jauge = Jauge.Peu;
let message_jauge : string;

if (props.myfood.calories > 250 && props.myfood.calories < 400)
{
    jauge = Jauge.Moyen;
}
else if (props.myfood.calories >= 400)
{
    jauge = Jauge.Beaucoup;
}
if (jauge == Jauge.Peu)
{
    const message_jauge = "Cet aliment est peu calorique";
}

const MessageJauge = ({jauge} : {jauge : Jauge}) =>
{
    if (jauge === Jauge.Peu)
        return (<p className="text-green-400 text-xl">Cet aliment est peu calorique</p>)
    else if (jauge === Jauge.Moyen)
        return (<p className="text-orange-400 text-xl">Cet aliment est moyennement calorique</p>)
    else if (jauge === Jauge.Beaucoup)
        return (<p className="text-red-400 text-xl">Cet aliment est très calorique</p>)
}

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle className="text-4xl">{props.myfood.name}</CardTitle>
        <CardTitle className="text-xl">Pour 100 grammes</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <RadialBarChart
            data={chartData}
            endAngle={props.myfood.calories / 800 * 360} // A MODIFIER POUR LA LIGNE 500/500 * 360
            innerRadius={80}
            outerRadius={140}
          >
            <PolarGrid
              gridType="circle"
              radialLines={false}
              stroke="none"
              className="first:fill-muted last:fill-background"
              polarRadius={[86, 74]}
            />
            <RadialBar dataKey="visitors" background />
            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-4xl font-bold"
                        >
                          {chartData[0].visitors.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          Calories
                        </tspan>
                      </text>
                    )
                  }
                }}
              />
            </PolarRadiusAxis>
          </RadialBarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 leading-none font-medium">
            {<MessageJauge jauge={jauge}/>}
           
        </div>
        <div className="text-muted-foreground leading-none">
            Il est recommandé de ne pas dépasser 3000 kcal par jour. Pour perdre du poids, vous devez consommer des aliments sur la durée avec un léger déficit calorique.
        </div>
      </CardFooter>
    </Card>
  )
}
