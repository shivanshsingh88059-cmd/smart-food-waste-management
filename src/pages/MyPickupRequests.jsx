
import { useEffect, useState } from 'react'

function MyPickupRequests() {
  const [requests, setRequests] = useState([])

  useEffect(() => {
    const savedRequests = JSON.parse(
      localStorage.getItem('pickupRequests')
    ) || []

    setRequests(savedRequests)
  }, [])

  return (
    <div style={{
      minHeight: '100vh',
      padding: '35px',
      background: '#f5f8f5',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ color: '#168044', marginBottom: '10px' }}>
        My Pickup Requests
      </h1>

      <p style={{ color: '#84908a', marginBottom: '25px' }}>
        Track the status of your food pickup requests.
      </p>

      {requests.length === 0 ? (
        <div style={{
          background: 'white',
          padding: '30px',
          borderRadius: '10px'
        }}>
          No pickup requests found. Request food first.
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
                <th>Food Name</th>
                <th>Quantity</th>
                <th>Request Status</th>
              </tr>
            </thead>

            <tbody>
              {requests.map((request) => (
                <tr key={request.id}>
                  <td>{request.foodName}</td>
                  <td>{request.quantity}</td>
                  <td>{request.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default MyPickupRequests
