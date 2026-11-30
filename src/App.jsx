import { useState } from "react";
import "./App.css";
const App = () =>{
  const [username,setUsername] = useState("");
  const [user,setUser] = useState(null);
  const [error,setError] = useState("");
  const [loading,setLoading] = useState("");
  async function searchUser(e){
    e.preventDefault();
    try {
      setLoading(true);

    let url = `https://api.github.com/users/${encodeURIComponent(username)}`;
    const res =await fetch(url);
    if(!res.ok) throw new Error("User not found");
    const data = await res.json();
    setUser(data);
    } catch (err) {
      setError(err.message);
     
    } finally {
      setLoading(false);
    }
  }
  return (
    <>
      <div className="container">
        <h1>Git Profile Viewer</h1>
        <form onSubmit={searchUser}>
          <input type="search" value={username} onChange={(e)=>setUsername(e.target.value)}/>
          <button>search</button>
        </form>
        <div className="profile">
          {user && (
            <div className="profile-data">
              <img src={user.avatar_url} alt={user.name} />
              <h2>{user.login}</h2>
              <h2>{user.name}</h2>
              <a href={user.html_url}  target="_blank">View Profile</a>
              
            </div>
          )}
        </div>
      </div>
    </>
  )
}
export default App;