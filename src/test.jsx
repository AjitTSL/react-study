// function App() {

//   const [count, setCount] = useState(0);

//   const handleFastClick = () => {
//     setCount(prev => prev + 1);
//     setCount(prev => prev + 1);
//   };

//   return (
//     <>
//       <div className="container mx-auto px-4 mt-5">
//         <h1 className='text-center text-3xl font-semibold'>Vite + React</h1>
//         <div className="card">
//           <p className="text-blue-600 dark:text-sky-400">{count}</p>

//           <button onClick={() => setCount(prev => prev + 1)} className='center mr-4 rounded-lg bg-red-500 py-3 px-6 text-xs font-bold uppercase text-white'>+1</button>

//           <button onClick={handleFastClick} className='center mr-4 rounded-lg bg-red-500 py-3 px-6 text-xs font-bold uppercase text-white'>+2</button>

//           <button onClick={() => setCount(0)} className='center mr-4 rounded-lg bg-green-500 py-3 px-6 text-xs font-bold uppercase text-white'>Clear</button>

//           <p className="text-blue-600 dark:text-sky-400">My Name is </p>

//         </div>
//       </div>
//     </>
//   )
// }

//==========================================================================================================================

// function App() {

//   const [userAge, setUserAge] = useState(0);
//   const [massage, setMassage] = useState("Not Define!");

//   function checkUser() {
//     const result = userAge >= 18 ? "Adult" : "Child";
//     setMassage(result);
//     userAge(userAge);
//   }


//   return (
//     <>
//       <div className="container mx-auto px-4 mt-5">
//         <h1 className="text-center text-3xl font-semibold">Vite + React</h1>
//         <input type="number" onChange={(e) => setUserAge(Number(e.target.value))} placeholder="Enter age" className="input input-secondary border-2 border-gray-600" />
//         <div className="card">
//           <p>My Age: {userAge}</p>
//           <p>Check Certify: {massage}</p>
//           <button onClick={checkUser} className='mr-4 rounded-lg bg-green-500 py-3 px-6 text-xs font-bold uppercase text-white'>Clear</button>
//         </div>
//       </div>
//     </>
//   )
// }

// ================================================================================================================

// import { useState } from 'react'
// import './App.css'

// function App() {

//   const [users, setUsers] = useState(["Ram", "Sham", "Radha"]);

//   const [players, setPlayers] = useState([{ name: "swapnil", game: "gta5" }]);

//   function addUser() {
//     setUsers(users => [...users, "Ajit"]);
//   }

//   function addPlayer() {
//     setPlayers(players => [...players, { name: "ajit", game: "black myth wokong" }]);
//   }


//   return (
//     <>
//       <div className="container mx-auto px-4 mt-5">
//         <div className="card">

//           <button onClick={addUser}>Click Me</button>
//           <ul>
//             {users.map((user) => (<li>{user}</li>))}
//           </ul>

//           <button onClick={addPlayer}>Add Player</button>
//           <ul>
//             {players.map((player) => (<li>{`the name of player ${player.name} this player plays  ${player.game}`}</li>))}
//           </ul>


//         </div>
//       </div>
//     </>
//   )
// }

// export default App
