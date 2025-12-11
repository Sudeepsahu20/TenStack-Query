'use client'
import React,{useState} from 'react'
import { useMutation,QueryClientProvider, useQueryClient } from '@tanstack/react-query'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Card,CardTitle,CardHeader,CardContent } from './ui/card'

 
async function addUser(userData) {
    const response=await fetch("http://localhost:3000/api/users",{
         method:"POST",
         headers:{"Content-Type":"Application/json"},
         body:JSON.stringify(userData)
    })
    return response.json();
}



const AddUserForm = () => {
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");

    const queryClient=useQueryClient();

    const mutation=useMutation({
        mutationFn:addUser,
        onSuccess:()=>{
 queryClient.invalidateQueries(['users'])
 setName("");
 setEmail("");
        }
    })

    function handleSubmit(e){
      e.preventDefault();
      if(name && email){
        //todo call my mutation
        mutation.mutate({name,email});
      }
    }

    return (
     <Card>
      <CardHeader>
        <CardTitle>Add User (useMutation Example)</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? "Adding..." : " Add User"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

export default AddUserForm