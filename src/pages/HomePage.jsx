import { useState } from 'react'
import FeedbackMessage from '../components/FeedbackMessage.jsx'
import { getApiErrorMessage } from '../services/apiClient.js'
import { registerStudent, signIn } from '../services/authService.js'

const emptyRegistration = {
  studentId: '',
  email: '',
  username: '',
  password: '',
}

function HomePage() {
  const [isRegistering, setIsRegistering] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [registration, setRegistration] = useState(emptyRegistration)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState(null)

  function changePage(registering) {
    setIsRegistering(registering)
    setFeedback(null)
  }

  async function handleSignIn(event) {
    event.preventDefault()
    setFeedback(null)

    if (!username.trim() || !password) {
      setFeedback({ variant: 'error', text: 'Enter your username and password.' })
      return
    }

    setIsSubmitting(true)
    try {
      await signIn({ username: username.trim(), password })
      setPassword('')
      setFeedback({
        variant: 'success',
        text: 'Sign-in request completed successfully.',
      })
    } catch (error) {
      setFeedback({
        variant: 'error',
        text: getApiErrorMessage(error, 'Unable to sign in right now.'),
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleRegistration(event) {
    event.preventDefault()
    setFeedback(null)

    const studentDetails = {
      ...registration,
      studentId: registration.studentId.trim(),
      email: registration.email.trim(),
      username: registration.username.trim(),
    }

    if (
      !studentDetails.studentId ||
      !studentDetails.email ||
      !studentDetails.username ||
      !studentDetails.password
    ) {
      setFeedback({ variant: 'error', text: 'Complete every field to register.' })
      return
    }

    setIsSubmitting(true)
    try {
      await registerStudent(studentDetails)
      setUsername(studentDetails.username)
      setRegistration(emptyRegistration)
      setIsRegistering(false)
      setFeedback({
        variant: 'success',
        text: 'Your registration was submitted. You can now sign in.',
      })
    } catch (error) {
      setFeedback({
        variant: 'error',
        text: getApiErrorMessage(error, 'Unable to create the account right now.'),
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="home-grid">
      <div className="welcome-panel">
        <p className="eyebrow">YOUR CAMPUS LIBRARY</p>
        <h1>A quieter place to find your next great read.</h1>
        <p className="welcome-copy">
          Sign in to your student account, explore the book catalogue, and find
          the right library office for your needs.
        </p>
        <div className="welcome-note">
          <span className="note-icon" aria-hidden="true">i</span>
          <p>Use the account details provided by your library administrator.</p>
        </div>
      </div>

      <section className="auth-card" aria-labelledby="auth-heading">
        <div className="card-heading">
          <p className="eyebrow">{isRegistering ? 'GET STARTED' : 'MEMBER ACCESS'}</p>
          <h2 id="auth-heading">
            {isRegistering ? 'Create your account' : 'Welcome back'}
          </h2>
          <p>
            {isRegistering
              ? 'Register with your student details.'
              : 'Sign in with your library account.'}
          </p>
        </div>

        <FeedbackMessage variant={feedback?.variant} role="alert">
          {feedback?.text}
        </FeedbackMessage>

        {isRegistering ? (
          <form className="form-stack" onSubmit={handleRegistration}>
            <label className="field">
              <span>Student ID</span>
              <input
                autoComplete="student-id"
                maxLength={40}
                onChange={(event) =>
                  setRegistration({ ...registration, studentId: event.target.value })
                }
                placeholder="e.g. STU-2048"
                required
                value={registration.studentId}
              />
            </label>
            <label className="field">
              <span>Email address</span>
              <input
                autoComplete="email"
                onChange={(event) =>
                  setRegistration({ ...registration, email: event.target.value })
                }
                placeholder="you@university.edu"
                required
                type="email"
                value={registration.email}
              />
            </label>
            <label className="field">
              <span>Username</span>
              <input
                autoComplete="username"
                minLength={3}
                onChange={(event) =>
                  setRegistration({ ...registration, username: event.target.value })
                }
                required
                value={registration.username}
              />
            </label>
            <label className="field">
              <span>Password</span>
              <input
                autoComplete="new-password"
                minLength={8}
                onChange={(event) =>
                  setRegistration({ ...registration, password: event.target.value })
                }
                required
                type="password"
                value={registration.password}
              />
              <small>Use at least 8 characters.</small>
            </label>
            <button className="button button-primary button-wide" disabled={isSubmitting}>
              {isSubmitting ? 'Creating account…' : 'Create account'}
            </button>
            <p className="form-switch">
              Already registered?{' '}
              <button className="text-button" onClick={() => changePage(false)} type="button">
                Sign in
              </button>
            </p>
          </form>
        ) : (
          <form className="form-stack" onSubmit={handleSignIn}>
            <label className="field">
              <span>Username</span>
              <input
                autoComplete="username"
                onChange={(event) => setUsername(event.target.value)}
                required
                value={username}
              />
            </label>
            <label className="field">
              <span>Password</span>
              <input
                autoComplete="current-password"
                onChange={(event) => setPassword(event.target.value)}
                required
                type="password"
                value={password}
              />
            </label>
            <button className="button button-primary button-wide" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in…' : 'Sign in'}
            </button>
            <p className="form-switch">
              New to the library?{' '}
              <button className="text-button" onClick={() => changePage(true)} type="button">
                Create a student account
              </button>
            </p>
          </form>
        )}
      </section>
    </section>
  )
}

export default HomePage
