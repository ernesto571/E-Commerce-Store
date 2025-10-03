import { useState } from "react"
import axios from "axios"

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password1: '',
    password2: ''
  })

  const [isLoading, setIsLoading] = useState(false)
  const [successMsg, setSuccessMsg] = useState(null)
  const [error, setError] = useState(null)
  const [showPassword, setShowPassword] = useState(false) // 👈 for toggling password

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmitForm = async (e) => {
    e.preventDefault()
    if (isLoading) return

    setIsLoading(true)
    setError(null)
    setSuccessMsg(null)

    try {
      const response = await axios.post("http://127.0.0.1:8000/api/register/", formData)
      console.log("Registration Successful", response.data)
      setSuccessMsg("Registration Successful")
    } catch (error) {
      if (error.response && error.response.data) {
        console.log("Error during registration:", error.response.data)
        setError("Registration failed")
      } else if (error.request) {
        console.log("No response received:", error.request)
        setError("No response from server")
      } else {
        console.log("Error setting up request:", error.message)
        setError("Something went wrong")
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <h2>Register</h2>

      <form onSubmit={handleSubmitForm}>
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Username"
        />
        <br />

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email Address"
        />
        <br />

        <input
          type={showPassword ? "text" : "password"}   // 👈 toggle here
          name="password1"
          value={formData.password1}
          onChange={handleChange}
          placeholder="Password"
        />
        <br />

        <input
          type={showPassword ? "text" : "password"}   // 👈 toggle here
          name="password2"
          value={formData.password2}
          onChange={handleChange}
          placeholder="Confirm Password"
        />
        <br />

        {/* 👇 show/hide password toggle button */}
        <label>
          <input
            type="checkbox"
            checked={showPassword}
            onChange={() => setShowPassword(!showPassword)}
          />
          Show Password
        </label>
        <br />

        {successMsg && <p style={{ color: "green" }}>{successMsg}</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  )
}

export default Register
