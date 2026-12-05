
import { useEffect, useState } from 'react'

function PickupRequests() {
  const [requests, setRequests] = useState([])

  useEffect(() => {
    const savedRequests = JSON.parse(
      localStorage.getItem('pickupRequests')
    ) || []

    setRequests(savedRequests)
  }, [])

  function updateStatus(id, newStatus) {
    const updatedRequests = requests.map((request) =>
      request.id === id
        ? { ...request, status: newStatus }
        : request
    )

    setRequests(updatedRequests)

    localStorage.setItem(
      'pickupRequests',
      JSON.stringify(updatedRequests)
    )
  }

  return (
    <div style={{
      minHeight: '100vh',
      padding: '35px',
      background: '#f5f8f5',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ color: '#168044', marginBottom: '10px' }}>
        Pickup Requests
      </h1>

      <p style={{ color: '#84908a', marginBottom: '25px' }}>
        Manage food pickup requests received from NGOs.
      </p>

      {requests.length === 0 ? (
        <div style={{
          background: 'white',
          padding: '30px',
          borderRadius: '10px'
        }}>
          No pickup requests received yet.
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
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {requests.map((request) => (
                <tr key={request.id}>
                  <td>{request.foodName}</td>
                  <td>{request.quantity}</td>
                  <td>{request.status}</td>
                  <td>
                    {request.status === 'Pending' ? (
                      <>
                        <button
                          onClick={() => updateStatus(request.id, 'Approved')}
                          style={{
                            background: '#168044',
                            color: 'white',
                            border: 'none',
                            padding: '7px 12px',
                            borderRadius: '5px',
                            marginRight: '8px',
                            cursor: 'pointer'
                          }}
                        >
                          Approve
                        </button>

                        <button
                          onClick={() => updateStatus(request.id, 'Rejected')}
                          style={{
                            background: '#dc2626',
                            color: 'white',
                            border: 'none',
                            padding: '7px 12px',
                            borderRadius: '5px',
                            cursor: 'pointer'
                          }}
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      'Action completed'
                    )}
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

export default PickupRequests
