
import { useEffect, useState } from 'react'

function FoodListings() {
  const [foodItems, setFoodItems] = useState([])

  useEffect(() => {
    const savedFood = JSON.parse(
      localStorage.getItem('foodListings')
    ) || []

    setFoodItems(savedFood)
  }, [])

  return (
    <div style={{
      minHeight: '100vh',
      padding: '35px',
      background: '#f5f8f5',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ color: '#168044', marginBottom: '10px' }}>
        My Food Listings
      </h1>

      <p style={{ color: '#84908a', marginBottom: '25px' }}>
        View all surplus food added by your restaurant.
      </p>

      {foodItems.length === 0 ? (
        <div style={{
          background: 'white',
          padding: '30px',
          borderRadius: '10px'
        }}>
          No food listings available. Add surplus food first.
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
              </tr>
            </thead>

            <tbody>
              {foodItems.map((food) => (
                <tr key={food.id}>
                  <td>{food.foodName}</td>
                  <td>{food.quantity}</td>
                  <td>{new Date(food.expiry).toLocaleString()}</td>
                  <td>{food.description || 'No description'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default FoodListings
