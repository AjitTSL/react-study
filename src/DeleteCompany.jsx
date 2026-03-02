import { useState } from "react";


function DeleteCompany() {

    const [myCompany, setMyCompany] = useState(["Dada"]);

    function addCompany() {
        setMyCompany(mycomp => [...mycomp, "Ajit"])
    }
    

    return (
        <>
            <div className="container mx-auto px-4 mt-5">
                <div className="card">
                    <button onClick={addCompany}>Add </button>
                    <ul>
                        {myCompany.map((mycom, i) => (
                            <li key={i}>{mycom}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    )
}
export default DeleteCompany