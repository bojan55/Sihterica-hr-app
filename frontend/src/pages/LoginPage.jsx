import { useState } from 'react'
import { authService } from '../services/api'

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await authService.login(username, password)
      onLogin()
    } catch (err) {
      setError(
        err.response?.status === 401
          ? 'Pogrešno korisničko ime ili lozinka.'
          : 'Prijava trenutno nije moguća. Pokušajte ponovo.'
      )
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded shadow p-6 w-full max-w-sm flex flex-col gap-4"
      >
        <h1 className="text-2xl font-bold text-gray-800">Sihterica</h1>

        <label className="flex flex-col gap-1 text-sm text-gray-700">
          Korisničko ime
          <input
            value={username}
            onChange={e => setUsername(e.target.value)}
            autoComplete="username"
            autoFocus
            required
            className="border rounded px-3 py-2 text-base"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-gray-700">
          Lozinka
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            autoComplete="current-password"
            required
            className="border rounded px-3 py-2 text-base"
          />
        </label>

        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Prijava...' : 'Prijavi se'}
        </button>
      </form>
    </div>
  )
}

export default LoginPage
