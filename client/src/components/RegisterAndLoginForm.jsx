import { useContext, useState } from "react";
import axios from "axios";
import { UserContext } from "./UserContext";

const RegisterAndLoginForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setUsername: setLoggedInUsername, setId } = useContext(UserContext);

  const [isLoginOrRegister, setIsLoginOrRegiser] = useState("login");

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const url = isLoginOrRegister === "register" ? "register" : "login";
    try {
      const { data } = await axios.post("/" + url, { username, password });
      setLoggedInUsername(username);
      setId(data.id);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-blue-50 h-screen flex items-center">
      <form onSubmit={handleSubmit} className="w-64 mx-auto mb-12">
        <input
          className="block  w-full  rounded-sm p-2 mb-2 border"
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          type="password"
          placeholder="Password"
          className="block  w-full border rounded-sm p-2 mb-2
          
          "
        />

        <button
          type="submit"
          className="bg-blue-500 text-white block h-10 w-full rounded-sm cursor-pointer hover:bg-blue-600 transition"
        >
          {isLoginOrRegister === "register" ? "Register" : "Login"}
        </button>
        <div className="text-center mt-2">
          {isLoginOrRegister === "register" && (
            <div>
              {" "}
              Already a member?
              <button
                className="ml-1 cursor-pointer"
                onClick={() => setIsLoginOrRegiser("login")}
              >
                Login here
              </button>
            </div>
          )}
          {isLoginOrRegister === "login" && (
            <div>
              {" "}
              Don't have an account
              <button
                className="ml-1  cursor-pointer"
                onClick={() => setIsLoginOrRegiser("register")}
              >
                Register
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default RegisterAndLoginForm;
