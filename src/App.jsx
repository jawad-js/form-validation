import React, {useState} from "react"

const App = () => {

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("")

  // @ts-ignore
  const submitHandler = (e)   => {
    e.preventDefault()
    console.log('form submitted');

    if(password.length <= 8) {
      setError('The password must contain at least 8 characters')
      return
    }

    if(password != confirmPassword){
      setError('Password and Confirm Password must match.')
      return
    }

    if(!/[!@#$%^&*()<>,.]/.test(password)){
      setError("Password must constain any special characters")
      return
    }

    if(!/[A-Z]/.test(password)){
      setError("Password must constain any capital letter")
      return
    }

    setError(' ')
    setFullName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    
  }

  return (
     <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <form id="" onSubmit={(e) =>{
        submitHandler(e)
      }} className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-lg flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-center mb-2">Create an account</h2>

        <input
          className="w-full border border-gray-300 px-3 py-2 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-gray-600"
          type="text"
          placeholder="Enter Name"
          required
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value)
          }}
        />

        <input
          className="w-full border border-gray-300 px-3 py-2 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-gray-600"
          type="email"
          placeholder="Enter Email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
          }}
        />

        <input
          className="w-full border border-gray-300 px-3 py-2 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-gray-600"
          type="password"
          placeholder="Enter Password"
          required
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
          }}
        />

        <input
          className="w-full border border-gray-300 px-3 py-2 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-gray-600"
          type="password"
          placeholder="Confirm Password"
          required
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value)
          }}
        />

        {error && (
          <p className="text-red-600 text-sm text-center font-bold">{error}</p>
        )}

        <button
          type="submit"
          className="w-full bg-emerald-600 text-white font-semibold py-2 rounded-l mt-2 g hover:bg-emerald-700 transition"
        >
          Sign Up
        </button>

        <p className="text-sm text-gray-500 text-center mt-2">
          Already have an account? <span className="text-emerald-600 cursor-pointer">Login</span>
        </p>
      </form>
    </div>
  )
}

export default App