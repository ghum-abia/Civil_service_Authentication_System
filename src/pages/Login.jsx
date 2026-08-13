import { usePost } from "../hooks/usePost";
import { useFetch } from "../hooks/useFetch";
import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";

// function Login() {

//   const [email, setEmail] = useState("");
//   const [staffId, setStaffId] = useState("");
//   const [identifier, setIdentifier] = useState("");
//   const [password, setPassword] = useState("");

//   const{ postData, loading, error } = usePost("/auth/login");

//   const login = useAuthStore((state) => state.login);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//      console.log('Submit triggered');
    
//     const isEmail = identifier.includes("@");

//     const payload = isEmail 
//       ? {email: identifier, password} 
//       : {staffId: identifier, password}

//     try{
//       const result = await postData(payload)
//       console.log(result)
//     } catch{
      
//     }
//   }
//   return(
//     <form className="flex flex-col gap-5 pt-50 justify-center items-center">
//       <input required type="text" className = "border rounded-2xl pl-3"
//         value = {identifier}
//         onChange = {(e) => setIdentifier(e.target.value)}
//         placeholder = "Email or Staff ID"
//        />
//       <input required type="text" className = "border rounded-2xl pl-3"
//         value = {password}
//         onChange = {(e) => setPassword(e.target.value)}
//         placeholder = "Password"
//       />
 
//       <button type = "submit" disabled = {loading} className = "bg-green-600 text-white px-4 py-2 rounded-2xl">
//         {loading ? 'Logging in...' : 'Login'}
//       </button>
//     </form>
//   )
// }
function Login() {
  const { data, loading, error} = useFetch("/mdas")
  console.log(data)

  if(loading) return <p>Loading...</p>;
  if(error) return <p>Error :{error} </p>;


  return(
    <ul>
      {/* {data.map((item) => (
        <li key = {item.id}>
          {item.name}
        </li>
      ))} */}
    </ul>
  )
}
export default Login; 