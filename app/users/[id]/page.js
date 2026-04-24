"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function UserDetail() {
  const [user, setUser] = useState(null);
  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [params.id]);

  const handleDelete = async () => { 
    await fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`, {
      method: "DELETE",
    });
    router.push("/users");
  };

  const handleUpdate = async () => { 
    await fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`, {
      method: "PUT",
      body: JSON.stringify(user),
      headers: {
        "Content-type": "application/json",
      },
    });
    alert("Updated!");
  };

  if (!user) return <p>Loading</p>;

  return (
    <div>
      <h1>User Detail</h1>

      <input
        value={user.name}
        onChange={e => setUser({ ...user, name: e.target.value })}
      />

      <input
        value={user.email}
        onChange={e => setUser({ ...user, email: e.target.value })}
      />

      <button onClick={handleUpdate}>Update</button>
      <button onClick={handleDelete}>Delete</button> 
      
    </div>
  );
}