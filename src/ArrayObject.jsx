import { useState } from 'react'
import './App.css'

function ArrayObject() {

    const [employee, setEmployee] = useState(["Ram"]);
    function AddEmp() {
        setEmployee(employee => [...employee, "Ajit"]);
    }

    const [address, setAddress] = useState([{ city: "pune" }, { city: "Mumbai" }]);

    function addCity() {
        setAddress(address => [...address, { city: "Goa" }]);
    }

    return (
        <>
            <div className="container mx-auto px-4 mt-5">
                <div className="card">
                    <button onClick={AddEmp}>Add Employee</button>
                    <ul>
                        {employee.map(emp => <li>{emp}</li>)}
                    </ul>
                    <h1>==========================</h1>
                    <button onClick={addCity}>Add City Name</button>
                    <ul>
                        {address.map(addr => <li>{addr.city}</li>)}
                    </ul>
                </div>
            </div>
        </>
    )
}

export default ArrayObject
