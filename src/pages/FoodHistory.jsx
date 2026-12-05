
import { useEffect, useState } from 'react'

function FoodHistory() {
  const [requests, setRequests] = useState([])

  useEffect(() => {
    const savedRequests =
      JSON.parse(localStorage.getItem('pickupRequests')) || []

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
        Food History
      </h1>

      <p style={{ color: '#84908a', marginBottom: '25px' }}>
        View all your food pickup requests and their status.
      </p>

      {requests.length === 0 ? (
        <div style={{
          background: 'white',
          padding: '25px',
          borderRadius: '10px'
        }}>
          No food history available.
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
                <th style={{ padding: '15px' }}>Food Name</th>
                <th style={{ padding: '15px' }}>Quantity</th>
                <th style={{ padding: '15px' }}>Request Status</th>
              </tr>
            </thead>

            <tbody>
              {requests.map((request) => (
                <tr key={request.id}>
                  <td style={{ padding: '15px' }}>{request.foodName}</td>
                  <td style={{ padding: '15px' }}>{request.quantity}</td>
                  <td style={{ padding: '15px' }}>
                    <span style={{
                      color:
                        request.status === 'Approved' ? '#168044' :
                        request.status === 'Rejected' ? '#dc2626' :
                        '#d97706',
                      fontWeight: 'bold'
                    }}>
                      {request.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default FoodHistory
