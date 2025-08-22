import axios from 'axios'
import React, { useState } from 'react'

const App = () => {
  const [username, setUsername] = useState("")
  const [profile, setProfile] = useState("")
  const [repo, setRepo] = useState([])

  const showprofile = () => {
    axios.get(`https://api.github.com/users/${username}`)
      .then((res) => {
        setProfile(res.data)
        return axios.get(res.data.repos_url)
      })
      .then((res) => setRepo(res.data))
      .catch(() => alert("User not found"))
  }

  return (
    <div>
      <h1>Github Profile Finder</h1>

      <input 
        type="text" 
        placeholder="Enter GitHub username"
        value={username} 
        onChange={(e) => setUsername(e.target.value)} 
      />
      <button onClick={showprofile}>Search</button>

      {profile.login && (
        <div>
          <h2>{profile.login}</h2>
          <img src={profile.avatar_url} alt="avatar" width="150" style={{borderRadius: "50%"}} />
          <p>{profile.bio}</p>
          <p>👥 Followers: {profile.followers} | Following: {profile.following}</p>
          <p>📦 Public Repos: {profile.public_repos}</p>
        </div>
      )}

      {repo.length > 0 && (
        <div>
          <h2>Repositories</h2>
          <ul>
            {repo.map((r) => (
              <li key={r.id}>
                <a href={r.html_url} target="_blank" rel="noreferrer">
                  {r.name}
                </a>{" "}
                ⭐ {r.stargazers_count} | 🍴 {r.forks_count}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default App
