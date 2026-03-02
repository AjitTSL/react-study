import { useState } from "react";

function Login() {
    const [loginForm, setForm] = useState({
        name: "",
        email: ""
    });

    function handleChange(e) {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        // console.log(loginForm);
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
                <h1 className="text-2xl font-bold text-center mb-6">
                    Login Form
                </h1>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Name </label>
                        <input type="text" name="name" value={loginForm.name} onChange={handleChange} placeholder="Enter name" className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1"> Email </label>
                        <input type="email" name="email" value={loginForm.email} onChange={handleChange} placeholder="Enter email" className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>

                    <button type="submit" className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-lg transition">
                        Submit
                    </button>
                </form>

                {/* Preview */}
                <div className="mt-6 text-sm text-gray-600 border-t pt-4">
                    <p><strong>Name:</strong> {loginForm.name}</p>
                    <p><strong>Email:</strong> {loginForm.email}</p>
                </div>
            </div>
        </div>
    );
}

export default Login;