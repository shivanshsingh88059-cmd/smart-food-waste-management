
import { useEffect, useState } from 'react'

function AvailableFood() {
  const [foodItems, setFoodItems] = useState([])

  useEffect(() => {
    const savedFood = JSON.parse(
      localStorage.getItem('foodListings')
    ) || []

    setFoodItems(savedFood)
  }, [])

  function requestPickup(food) {
    const existingRequests = JSON.parse(
      localStorage.getItem('pickupRequests')
    ) || []

    const alreadyRequested = existingRequests.some(
      (request) =>
        request.foodId === food.id &&
        request.status !== 'Rejected'
    )

    if (alreadyRequested) {
      alert('You have already requested this food!')
      return
    }

    const newRequest = {
      id: Date.now(),
      foodId: food.id,
      foodName: food.foodName,
      quantity: food.quantity,
      status: 'Pending'
    }

    localStorage.setItem(
      'pickupRequests',
      JSON.stringify([...existingRequests, newRequest])
    )

    alert('Pickup request sent successfully!')
  }

  return (
    <div style={{
      minHeight: '100vh',
      padding: '35px',
      background: '#f5f8f5',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ color: '#168044', marginBottom: '10px' }}>
        Available Food
      </h1>

      <p style={{ color: '#84908a', marginBottom: '25px' }}>
        Find surplus food available from restaurants.
      </p>

      {foodItems.length === 0 ? (
        <div style={{
          background: 'white',
          padding: '30px',
          borderRadius: '10px'
        }}>
          No food available currently.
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
                <th>Expiry</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {foodItems.map((food) => (
                <tr key={food.id}>
                  <td>{food.foodName}</td>
                  <td>{food.quantity}</td>
                  <td>{new Date(food.expiry).toLocaleString()}</td>
                  <td>{food.description || 'No description'}</td>
                  <td>
                    <button
                      onClick={() => requestPickup(food)}
                      style={{
                        background: '#168044',
                        color: 'white',
                        border: 'none',
                        padding: '8px 12px',
                        borderRadius: '5px',
                        cursor: 'pointer'
                      }}
                    >
                      Request Pickup
                    </button>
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

export default AvailableFood
