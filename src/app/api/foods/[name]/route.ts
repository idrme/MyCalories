import { NextRequest, NextResponse } from "next/server";
import { foods } from "@/data";

export async function GET(req : NextRequest, {params} : { params : Promise<{ name : string}>})
{

    const param = await params;
    const final_name = param.name;

    const index = foods.findIndex((food) => food.name.toLowerCase().replace(/ /g, '-') === final_name);

    if (index < 0)
    {
        return (NextResponse.json({error:"not_found"}, {status: 404}))
    }

    return (NextResponse.json(foods[index]));

}