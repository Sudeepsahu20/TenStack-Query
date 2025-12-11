import { NextResponse } from "next/server";
import { success } from "zod";

const users=[{
    id:1,
    name:"Sunty rapper",
    email:"sunty@gmail.com",
},{
    id:2,
    name:"Sudeep Sahu",
    email:"sudeep@gmail.com",
},{
    id:3,
    name:"Bunty Sahu",
    email:"buntysahu@gmail.com",
}];

export async function GET() {
    await new Promise((resolve)=>setTimeout(resolve,1000));
    return Response.json(users);
}

export async function POST(request) {
   const user=await request.json();
    const newUser={
        id:Date.now(),
        name:user.name,
        email:user.email
    }

    users.push(newUser);
    await new Promise((resolve)=>setTimeout(resolve,500));
    return Response.json(users);
}