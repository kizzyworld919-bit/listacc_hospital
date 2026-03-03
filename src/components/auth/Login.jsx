import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios"
import { ToastContainer, toast } from "react-toastify";
import AuthContext from "../../providers/AuthProvider";

const Login = () => {
  const {auth, setAuth} = useContext(AuthContext)

    const Navigate = useNavigate()
    const [data, setData] = useState({email: "", password: ""})
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    

    const handleChange = (e) =>{
        setData({
            ...data,
            [e.target.name]: e.target.value
        })

    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        console.log(data)
        setLoading(true)
        setError(null)

        try {
          const response = await api.post("login", data);
          console.log(response.data)
          const {role} = response.data
          setAuth(response.data)
          
          // const { accessToken, role, user } = response.data
          // toast.success("Login Successful")

          // localStorage.setItem("accessToken", accessToken);
          // localStorage.setItem("user", JSON.stringify(user));
          // localStorage.setItem("role", role);

          switch (role) {
            case "Admin":
              Navigate("/admin");
              break;

            case "Doctor":
              Navigate("/doctor");
              break;

            case "Nurse":
              Navigate("/nurse");
              break;

            default:
              Navigate("unauthorized");
          }

        }catch (error) {
          console.log(error.response);

          switch(error.response.status){
            case 400:
              toast.error("Invalid email or password")
              break;

            case 401:
              toast.error("UnAuthorised User")
              break;

              default:
                toast.error("Login Failed or no server request")
                break;
          
         }
          
              
        }finally{
          setLoading(false)
        }
        
    }
    return (
      <div>
        <ToastContainer />
        <div>
          <form onSubmit={handleSubmit}>
            <div>
              <label id="email">Email</label>
              <input type="email" name="email" 
                required
                value={data.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label id="password">Password</label>
              <input type="password" name="password"
                required
                value={data.password}
                onChange={handleChange}
              />
            </div>

            <div>
                <button type="submit" disabled={loading}>
                    {
                        loading ? "Loging In..." : "Login"
                    }
                </button>
            </div>

          </form>
        </div>
      </div>
    );
}
 
export default Login;