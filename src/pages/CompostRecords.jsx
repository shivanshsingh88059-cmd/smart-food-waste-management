
import { useEffect, useState } from 'react'

function CompostRecords() {
  const [foodWaste, setFoodWaste] = useState([])
  const [wasteName, setWasteName] = useState('')
  const [quantity, setQuantity] = useState('')
  const [date, setDate] = useState('')

  useEffect(() => {
    const savedWaste = JSON.parse(
      localStorage.getItem('compostRecords')
    ) || []

    setFoodWaste(savedWaste)
  }, [])

  function handleSubmit(event) {
    event.preventDefault()

    const newRecord = {
      id: Date.now(),
      wasteName,
      quantity,
      date
    }

    const updatedRecords = [...foodWaste, newRecord]

    setFoodWaste(updatedRecords)

    localStorage.setItem(
      'compostRecords',
      JSON.stringify(updatedRecords)
    )

    setWasteName('')
    setQuantity('')
    setDate('')

    alert('Compost record added successfully!')
  }

  return (
    <div style={{
      minHeight: '100vh',
      padding: '35px',
      background: '#f5f8f5',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ color: '#168044', marginBottom: '10px' }}>
        Compost Records
      </h1>

      <p style={{ color: '#84908a', marginBottom: '25px' }}>
        Record non-edible food waste for composting.
      </p>

      <div style={{
        background: 'white',
        padding: '25px',
        borderRadius: '10px',
        maxWidth: '600px',
        marginBottom: '30px'
      }}>
        <h2 style={{ marginBottom: '20px' }}>Add Waste Record</h2>

        <form onSubmit={handleSubmit}>
          <label>Waste Name</label>
          <input
            type="text"
            placeholder="Example: Vegetable peels"
            value={wasteName}
            onChange={(e) => setWasteName(e.target.value)}
            required
            style={inputStyle}
          />

          <label>Quantity</label>
          <input
            type="text"
            placeholder="Example: 5 kg"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
            style={inputStyle}
          />

          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            style={inputStyle}
          />

          <button type="submit" style={buttonStyle}>
            Save Compost Record
          </button>
        </form>
      </div>

      <h2 style={{ color: '#168044', marginBottom: '15px' }}>
        Saved Waste Records
      </h2>

      {foodWaste.length === 0 ? (
        <div style={{
          background: 'white',
          padding: '25px',
          borderRadius: '10px'
        }}>
          No compost records available yet.
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{
            width: '100%',
            background: 'white',
            borderCollapse: 'collapse',
            textAlign: 'left'
          }}>
            <thead>
              <tr>
                <th>Waste Name</th>
                <th>Quantity</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {foodWaste.map((record) => (
                <tr key={record.id}>
                  <td>{record.wasteName}</td>
                  <td>{record.quantity}</td>
                  <td>{record.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

const inputStyle = {
  display: 'block',
  width: '100%',
  padding: '11px',
  margin: '8px 0 18px',
  border: '1px solid #d1d5db',
  borderRadius: '6px'
}

const buttonStyle = {
  background: '#168044',
  color: 'white',
  padding: '11px 18px',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer'
}

export default CompostRecords
