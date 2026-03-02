// import { useState } from 'react';
import { useState, useEffect } from 'react';
import './App.css'

// import DeleteCompany from './DeleteCompany';
// import Login from './login';
import UserData from './Users'

function UserIcons() {
  const [users, setUsers] = useState([])
  // const [num, SetNum] = useState("")
  const deleteUser = (id) => {
    setUsers(users.filter(user => user.id !== id))
  }

  const pinUser = (id) => {
    const userToPin = users.filter(user => user.id === id)
    console.log(userToPin)
    const remeaningUsers = users.filter(user => user.id !== id)
    console.log(remeaningUsers)
    setUsers([...userToPin, ...remeaningUsers])
  }

  useEffect(() => {
    async function gitubUsers() {
      const responce = await fetch("https://api.github.com/users?per_page=${enterenNumber}")
      const data = await responce.json();
      setUsers(data)
    }
    gitubUsers();

  }, [])

  // const handleEnteredUser = () => {
  //   console.log("the number has captured")
  // }

  return (
    <>
      <UserData></UserData>
      <div className="container py-4">
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">

          {users.map((user) => (
            <div className="col" key={user.id}>
              <div className="card h-100 shadow border-0">
                {/* Image Section */}
                <img src={user.avatar_url} className="card-img-top" alt={user.login || "User Avatar"} style={{ height: '200px', objectFit: 'cover', borderBottom: '1px solid #eee' }} />

                {/* Content Section */}
                <div className="card-body d-flex flex-column ">
                  <h5 className="card-title text-center mb-3">
                    {user.login || `User #${user.id}`}
                  </h5>

                  {/* Pushes buttons to the bottom if card heights vary */}
                  <div className="mt-auto d-grid gap-2">
                    <button className="btn btn-outline-primary" onClick={() => pinUser(user.id)}>
                      📌 Pin User
                    </button>
                    <button className="btn btn-outline-danger" onClick={() => deleteUser(user.id)}>
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </>
  )
}

export default UserIcons
