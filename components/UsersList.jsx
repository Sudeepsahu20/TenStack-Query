'use client'
import { useQuery } from '@tanstack/react-query';
import React from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"


async function fetchUser(params) {
    const response=await fetch("/api/users")
    return response.json();
}

const UsersList = () => {
    const {data:users,isError,error,isLoading,}=useQuery({
        queryKey:['users'],
        queryFn:fetchUser
    })
    if(isLoading) return <p className='text-blue-500'>Loading.....</p>
     if(isError) return <p className='text-red-600'>{error.message}</p>

     console.log(users);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Users List (useQuery Example)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {users?.map((user) => (
            <div key={user.id} className="flex items-center justify-between p-2 border rounded">
              <div>
                <div className="font-medium">{user.name}</div>
                <div className="text-sm text-muted-foreground">{user.email}</div>
              </div>
              {/* <Button
                variant="destructive"
                size="sm"
                className={"cursor-pointer"}
                onClick={() => deleteMutation.mutate(user.id)}
                disabled={deleteMutation.isPending}
              >
                {deleteMutation.isPending ? "Deleting..." : "Delete"}
              </Button> */}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default UsersList