import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
  const { userid } = useParams()

  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gray-100">
      <div className="max-w-md p-8 text-center bg-white shadow-lg rounded-xl">
        
        <img
          src="https://i.pravatar.cc/150"
          alt="user avatar"
          className="w-24 h-24 mx-auto mb-4 rounded-full"
        />

        <h2 className="text-2xl font-bold text-gray-800">
          {userid}
        </h2>

        <p className="mt-2 text-gray-600">
          This is a user profile page.
        </p>

      </div>
    </div>
  )
}

export default User
