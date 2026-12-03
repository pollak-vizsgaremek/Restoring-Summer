import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import './Profile.css'

function Profile() {
  const [user, setUser] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('/api/users/me', {
          credentials: 'include',
        })

        const data = await res.json().catch(() => ({}))

        if (!res.ok) {
          throw new Error(
            `${res.status}: ${data.message || 'Request failed'}`
          )
        }

        setUser(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [])

  return (
    <>
      <Navbar activePage="profile" />
      <main className="profile-page">
        <h1>Currently logged in as:</h1>
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error}</p>}
        {user && <h1>{user.username}</h1>}
      </main>
    </>
  )
}

export default Profile