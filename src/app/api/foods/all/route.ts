import { foods } from "@/data";
import { NextRequest, NextResponse } from "next/server";

export async function GET()
{
    return (NextResponse.json(foods));
}