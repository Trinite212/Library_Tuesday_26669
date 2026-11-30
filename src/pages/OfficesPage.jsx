import { useCallback, useEffect, useState } from 'react'
import FeedbackMessage from '../components/FeedbackMessage.jsx'
import { getApiErrorMessage } from '../services/apiClient.js'
import {
  createOffice,
  fetchOffices,
  removeOffice,
  updateOffice,
} from '../services/officesService.js'

const blankOffice = { name: '', officeNumber: '' }

function OfficesPage() {
  const [offices, setOffices] = useState([])
  const [officeForm, setOfficeForm] = useState(blankOffice)
  const [deleteNumber, setDeleteNumber] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [editingNumber, setEditingNumber] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const loadOffices = useCallback(async () => {
    setIsLoading(true)
    setErrorMessage('')
    try {
      setOffices(await fetchOffices())
    } catch (error) {
      setErrorMessage(
        getApiErrorMessage(error, error.message || 'Unable to load offices.'),
      )
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadOffices()
  }, [loadOffices])

  const visibleOffices = offices.filter((office) => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return true
    return (
      String(office.name || '').toLowerCase().includes(query) ||
      String(office.officeNumber ?? '').toLowerCase().includes(query)
    )
  })

  function startEditing(office) {
    setEditingNumber(String(office.officeNumber))
    setOfficeForm({
      name: office.name || '',
      officeNumber: String(office.officeNumber ?? ''),
    })
    setErrorMessage('')
    setSuccessMessage('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelEditing() {
    setEditingNumber('')
    setOfficeForm(blankOffice)
    setErrorMessage('')
    setSuccessMessage('')
  }

  async function handleSaveOffice(event) {
    event.preventDefault()
    setErrorMessage('')
    setSuccessMessage('')

    const details = {
      name: officeForm.name.trim(),
      officeNumber: officeForm.officeNumber.trim(),
    }
    if (!details.name || !details.officeNumber) {
      setErrorMessage('Enter both an office name and an office number.')
      return
    }

    setIsSaving(true)
    try {
      if (editingNumber) {
        await updateOffice(editingNumber, details)
        setSuccessMessage('Office information updated successfully.')
      } else {
        await createOffice(details)
        setSuccessMessage('Office registered successfully.')
      }
      setOfficeForm(blankOffice)
      setEditingNumber('')
      await loadOffices()
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, 'Unable to save this office.'))
    } finally {
      setIsSaving(false)
    }
  }

  async function deleteOffice(officeNumber, officeName = '') {
    const number = String(officeNumber).trim()
    if (!number) {
      setErrorMessage('Enter an office number to delete.')
      return
    }
    const label = officeName ? `"${officeName}" (${number})` : number
    if (!window.confirm(`Delete office ${label}? This action cannot be undone.`)) {
      return
    }

    setErrorMessage('')
    setSuccessMessage('')
    setIsDeleting(true)
    try {
      await removeOffice(number)
      setDeleteNumber('')
      setSuccessMessage(`Office ${label} deleted successfully.`)
      await loadOffices()
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, 'Unable to delete this office.'))
    } finally {
      setIsDeleting(false)
    }
  }

  async function handleDeleteByNumber(event) {
    event.preventDefault()
    await deleteOffice(deleteNumber)
  }

  return (
    <section className="content-page">
      <div className="page-heading-row">
        <div>
          <p className="eyebrow">LIBRARY DIRECTORY</p>
          <h1>Office management</h1>
          <p className="page-description">
            Register, find, update, and remove library offices.
          </p>
        </div>
        <button
          className="button button-secondary"
          disabled={isLoading}
          onClick={loadOffices}
          type="button"
        >
          {isLoading ? 'Refreshing…' : 'Refresh list'}
        </button>
      </div>

      <FeedbackMessage variant="error" role="alert">{errorMessage}</FeedbackMessage>
      <FeedbackMessage variant="success">{successMessage}</FeedbackMessage>

      <div className="management-grid">
        <section className="form-card" aria-labelledby="office-form-heading">
          <div className="card-heading">
            <p className="eyebrow">{editingNumber ? 'EDIT DETAILS' : 'NEW LOCATION'}</p>
            <h2 id="office-form-heading">
              {editingNumber ? 'Update office' : 'Register an office'}
            </h2>
            <p>Enter the office name and its unique number.</p>
          </div>
          <form className="form-stack" onSubmit={handleSaveOffice}>
            <label className="field">
              <span>Office name</span>
              <input
                maxLength={100}
                onChange={(event) =>
                  setOfficeForm({ ...officeForm, name: event.target.value })
                }
                required
                value={officeForm.name}
              />
            </label>
            <label className="field">
              <span>Office number</span>
              <input
                maxLength={40}
                onChange={(event) =>
                  setOfficeForm({ ...officeForm, officeNumber: event.target.value })
                }
                readOnly={Boolean(editingNumber)}
                required
                value={officeForm.officeNumber}
              />
            </label>
            <div className="button-row">
              <button className="button button-primary" disabled={isSaving}>
                {isSaving
                  ? 'Saving…'
                  : editingNumber
                    ? 'Save changes'
                    : 'Register office'}
              </button>
              {editingNumber && (
                <button
                  className="button button-secondary"
                  disabled={isSaving}
                  onClick={cancelEditing}
                  type="button"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="form-card delete-card" aria-labelledby="delete-office-heading">
          <div className="card-heading">
            <p className="eyebrow">REMOVE LOCATION</p>
            <h2 id="delete-office-heading">Delete by office number</h2>
            <p>Deletion is permanent and requires confirmation.</p>
          </div>
          <form className="form-stack" onSubmit={handleDeleteByNumber}>
            <label className="field">
              <span>Office number</span>
              <input
                maxLength={40}
                onChange={(event) => setDeleteNumber(event.target.value)}
                required
                value={deleteNumber}
              />
            </label>
            <button
              className="button button-danger"
              disabled={isDeleting}
              type="submit"
            >
              {isDeleting ? 'Deleting…' : 'Delete office'}
            </button>
          </form>
        </section>
      </div>

      <section className="directory-section" aria-labelledby="directory-heading">
        <div className="directory-heading">
          <div>
            <p className="eyebrow">REGISTERED LOCATIONS</p>
            <h2 id="directory-heading">Office directory</h2>
          </div>
          <label className="search-field">
            <span className="visually-hidden">Search by office name or number</span>
            <input
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search name or number"
              type="search"
              value={searchTerm}
            />
          </label>
        </div>

        <div className="table-card">
          {isLoading ? (
            <p className="table-state" role="status">Loading offices…</p>
          ) : (
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">Office name</th>
                    <th scope="col">Office number</th>
                    <th scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleOffices.map((office, index) => (
                    <tr key={office.id || office.officeNumber || index}>
                      <td className="book-name-cell">{office.name || 'Unnamed office'}</td>
                      <td className="code-cell">{office.officeNumber ?? '—'}</td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="button button-small button-secondary"
                            disabled={isSaving || isDeleting}
                            onClick={() => startEditing(office)}
                            type="button"
                          >
                            Edit
                          </button>
                          <button
                            className="button button-small button-danger-outline"
                            disabled={isSaving || isDeleting}
                            onClick={() =>
                              deleteOffice(office.officeNumber, office.name)
                            }
                            type="button"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {visibleOffices.length === 0 && (
                    <tr>
                      <td className="empty-state" colSpan="3">
                        {searchTerm
                          ? 'No offices match your search.'
                          : 'No offices are registered yet.'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </section>
  )
}

export default OfficesPage
