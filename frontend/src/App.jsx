import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");

 
  const getUsers = async () => {
    try {

      const result = await axios.get(
        "http://localhost:5000/users"
      );

      setUsers(result.data);

    } catch (error) {

      setMessage("HTTP Error: Failed to load data");

    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  const addUser = async () => {

    if (!name || !age) {
      setMessage("Please fill all fields");
      return;
    }

    try {

      await axios.post(
        "http://localhost:5000/create",
        {
          name,
          age,
        }
      );

      setMessage("Inserted Successfully");

      getUsers();

      setName("");
      setAge("");

    } catch (error) {

      setMessage("HTTP Error: Data not inserted");

    }
  };


  const deleteUser = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/delete/${id}`
      );

      setMessage("Deleted Successfully");

      getUsers();

    } catch (error) {

      setMessage("HTTP Error: Delete failed");

    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-6">
          MongoDB CRUD System
        </h1>

    
        {message && (
          <div className="mb-4 text-center text-green-600 font-semibold">
            {message}
          </div>
        )}

        
        <div className="flex flex-col gap-4 mb-6">

          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="number"
            placeholder="Enter Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={addUser}
            className="bg-green-600 w-40 flex items-center  text-white p-3 rounded-lg hover:bg-green-700 transition"
          >
            Add User
          </button>

        </div>

        <div>

          {users.length === 0 ? (

            <p className="text-center text-gray-500">
           
            </p>

          ) : (

            users.map((user) => (

              <div
                key={user._id}
                className="flex justify-between items-center bg-gray-50 border border-gray-200 p-4 rounded-lg mb-3"
              >

                <div>
                  <h2 className="font-semibold">
                    {user.name}
                  </h2>

                  <p className="text-gray-600">
                    Age: {user.age}
                  </p>
                </div>

                <button
                  onClick={() => deleteUser(user._id)}
                  className="bg-red-600 text-white px-1 py-1 rounded-lg hover:bg-red-700 transition"
                >
                  Delete
                </button>

              </div>

            ))

          )}

        </div>

      </div>
    </div>
  );
}

export default App;