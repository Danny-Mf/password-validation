
import { useMemo, useState } from 'react'
import './App.css'
import eye from './assets/eye.png';
import hide from './assets/hide.png';


const requirementItems = [
  { key: 'minLength', label: 'At least 8 characters' },
  { key: 'hasUppercase', label: 'Contains uppercase character' },
  { key: 'hasLowercase', label: 'Contains lowercase character' },
  { key: 'hasDigit', label: 'Contains a digit' },
  { key: 'hasSpecial', label: 'Contains a special character' },
]

function hasUppercase(value) {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index)
    if (code >= 65 && code <= 90) {
      return true
    }
  }
  return false
}

function hasLowercase(value) {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index)
    if (code >= 97 && code <= 122) {
      return true
    }
  }
  return false
}

function hasDigit(value) {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index)
    if (code >= 48 && code <= 57) {
      return true
    }
  }
  return false
}

function hasSpecial(value) {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index)
    const isUpper = code >= 65 && code <= 90
    const isLower = code >= 97 && code <= 122
    const isNumber = code >= 48 && code <= 57
    if (!isUpper && !isLower && !isNumber && value[index] !== ' ') {
      return true
    }
  }
  return false
}

function App() {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)



  const checks = useMemo(
    () => ({
      minLength: password.length >= 8,
      hasUppercase: hasUppercase(password),
      hasLowercase: hasLowercase(password),
      hasDigit: hasDigit(password),
      hasSpecial: hasSpecial(password),
    }),
    [password],
  )

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!password) {
      return
    }
    setPassword('')
    setShowPassword(false)
  }

  return (
    <main className="page">
      <section className="password-card">
        <h1>Create Password</h1>
        <p className="subtitle">Enter a secure password</p>

        <form onSubmit={handleSubmit}>
          <div className="input-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              aria-label="Password"
            />
            <button
              type="button"
              className="toggle-visibility"
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <img src={hide} alt="" className="toggle-icon" />
              ) : (
                <img src={eye} alt="" className="toggle-icon" />
              )}
            </button>
          </div>

          <div className="requirements">
            <h2>Password Requirements</h2>
            <ul>
              {requirementItems.map((item) => (
                <li key={item.key} className={checks[item.key] ? 'met' : ''}>
                  <span className={`indicator ${checks[item.key] ? 'checked' : ''}`} aria-hidden="true" />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <button type="submit" className="submit-button" disabled={!password}>
            Submit
          </button>
        </form>
      </section>
    </main>
  )
}

export default App;