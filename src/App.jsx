import React, { useEffect, useState } from 'react'

const App = () => {
  let [users, setUsers] = useState([])

  let fetchUsers = async () => {
    try {
      let response = await fetch('http://localhost:4040/api/users')
      let data = await response.json()
      setUsers(data)
      console.log('Fetched users:', data)
    } catch (error) {
      console.error('Error fetching users:', error)
    }
  }

  useEffect(()=>{
    fetchUsers()
  }, [])

  return (
    <div>
      <h1>All Users Table</h1>
      <table className="min-w-full border-collapse border border-gray-200">
        <thead>
          <tr>
            <th className="border border-gray-200 p-4">Name</th>
            <th className="border border-gray-200 p-4">Email</th>
            <th className="border border-gray-200 p-4">Role</th>
            <th className="border border-gray-200 p-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {
            users.length > 0 ? (
              users.map((user) => (
                <tr key={user.id}>
                  <td className="border border-gray-200 p-4">{user.name}</td>
                  <td className="border border-gray-200 p-4">{user.email}</td>
                  <td className="border border-gray-200 p-4">{user.role}</td>
                  <td className="border border-gray-200 p-4">
                    <button className="bg-blue-500 text-white px-4 py-2 rounded">Edit</button>
                    <button className="bg-red-500 text-white px-4 py-2 rounded ml-2">Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center p-4">No users found.</td>
              </tr>
            )
          }
        </tbody>
      </table>
    </div>
  )
}

export default App