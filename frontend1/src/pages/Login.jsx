
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const [isRegister, setIsRegister] = useState(false);
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "member"
    });

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");
        setLoading(true);

        try {
            if (isRegister) {
                await axios.post(
                    "http://localhost:5001/api/auth/register",
                    form
                );

                setMessage("Account created successfully! Please login.");
                setIsRegister(false);

                setForm({
                    name: "",
                    email: form.email,
                    password: "",
                    role: "member"
                });
            } else {
                const response = await axios.post(
                    "http://localhost:5001/api/auth/login",
                    {
                        email: form.email,
                        password: form.password
                    }
                );

                const { token, user } = response.data;

                localStorage.setItem("token", token);
                localStorage.setItem("user", JSON.stringify(user));

                if (user.role === "admin") {
                    navigate("/admin");
                } else {
                    navigate("/user");
                }
            }
        } catch (err) {
            setError(err.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <form className="login-card" onSubmit={handleSubmit}>
                <h1>{isRegister ? "Create Account" : "Welcome Back"}</h1>
                <p>{isRegister ? "Register your account" : "Login to your account"}</p>

                {isRegister && (
                    <>
                        <label>Full Name</label>
                        <input
                            name="name"
                            placeholder="Enter your name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    </>
                )}

                <label>Email Address</label>
                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    minLength={8}
                    required
                />

                {isRegister && (
                    <>
                        <label>Account Type</label>
                        <select
                            name="role"
                            value={form.role}
                            onChange={handleChange}
                        >
                            <option value="member">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </>
                )}

                {error && <div className="error">{error}</div>}
                {message && <div className="success">{message}</div>}

                <button type="submit" disabled={loading}>
                    {loading
                        ? "Please wait..."
                        : isRegister
                        ? "Create Account"
                        : "Login"}
                </button>

                <div className="switch-form">
                    {isRegister
                        ? "Already have an account?"
                        : "Don't have an account?"}

                    <span onClick={() => {
                        setIsRegister(!isRegister);
                        setError("");
                        setMessage("");
                    }}>
                        {isRegister ? " Login" : " Create Account"}
                    </span>
                </div>
            </form>
        </div>
    );
}

export default Login;
