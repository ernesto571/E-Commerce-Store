import { useState } from "react";
import api from "../api";
import { Link, useNavigate } from "react-router-dom";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../constants";
import LoadingIndicator from "../components/LoadingIndicator";
import "../css/Form.css";


function Form({ route, method }) {
    const [username, setUsername] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password1, setPassword1] = useState("");
    const [password2, setPassword2] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const name = method === "login" ? "Login" : "Register";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            let payload;

            if (method === "login") {
                payload = { email, password: password1 };
            }  else if(password1.length < 6){
                    setError("Password must be at least six characters long.")
                    setLoading(false)
                    return
            }
            else {
                if (password1 !== password2) {
                    setError("Passwords do not match!");
                    setLoading(false);
                    return;
                }
                payload = { 
                    username, 
                    first_name: firstName, 
                    last_name: lastName, 
                    email, 
                    password1, 
                    password2 
                };
            }

            const res = await api.post(route, payload);

            if (method === "login") {
                localStorage.setItem(ACCESS_TOKEN, res.data.tokens.access);
                localStorage.setItem(REFRESH_TOKEN, res.data.tokens.refresh);
                console.log("Login Successful", res.data);
                navigate("/");
            } else {
                console.log("Registration Successful", res.data);
                navigate("/login");
            }
        } catch (err) {
            if (err.response && err.response.data) {
                const data = err.response.data;

                if (data.username) setError("Username already exists.");
                else if (data.email) setError("Email already exists.");
                else if (data.detail) setError("Incorrect credentials.");
                else {setError("Incorrect credentials.")
            };
            } else {
                setError("Server error. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="auth-form-body">
            <div className="auth-form">

                <h1 className="auth-form-header">{name}</h1>


                <div className="auth-form-input">

                    {/* Register: username + first name + last name */}
                    {method === "register" && (
                        <>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Username"
                                required
                            />
                            <input
                                type="text"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                placeholder="First Name"
                                required
                            />
                            <input
                                type="text"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                placeholder="Last Name"
                                required
                            />
                        </>
                    )}

                    {/* Email */}
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        required
                    />

                    {/* Password */}
                    <input
                        type="password"
                        value={password1}
                        onChange={(e) => setPassword1(e.target.value)}
                        placeholder="Password"
                        required
                    />

                    {/* Confirm password only for register */}
                    {method === "register" && (
                        <input
                            type="password"
                            value={password2}
                            onChange={(e) => setPassword2(e.target.value)}
                            placeholder="Confirm Password"
                            required
                        />
                    )}

                    {loading && <LoadingIndicator/>}

                    {error && <p className="auth-form-err-msg">{error}</p>}


                    <button 
                        type="submit" 
                        className="auth-form-subit-btn" 
                        disabled={loading}
                    >
                        {loading? 'Please wait...' :name}
                    </button>

                    {/* Switch links */}
                    {method === "login" ? (
                        <p className="auth-switch-text">
                            Don’t have an account?{" "}
                            <Link to="/register"  className="auth-link" >Sign up</Link>
                        </p>
                    ) : (
                        <p className="auth-switch-text">
                            Already have an account?{" "}
                            <Link to="/login" className="auth-link" >Log in</Link>
                        </p>
                    )}

                </div>
            </div>
        </form>
    );
}

export default Form;
