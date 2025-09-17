import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Profile = () => {
  const { user, logout } = useContext(AuthContext);

  if (!user) {
    return (
      <div className="container mx-auto px-6 lg:px-20 py-10">
        <h1 className="text-2xl font-bold">Profile</h1>
        <p>You are not logged in.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 lg:px-20 py-10">
      <h1 className="text-2xl font-bold mb-4">My Profile</h1>
      <div className="bg-white shadow p-6 rounded-lg max-w-md">
        <p><span className="font-semibold">Name:</span> {user.name || "Anonymous"}</p>
        <p><span className="font-semibold">Email:</span> {user.email}</p>
        <button
          onClick={logout}
          className="mt-6 bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
