
import { useState } from 'react'
import './AddFood.css'

function AddFood() {
  const [foodName, setFoodName] = useState('')
  const [quantity, setQuantity] = useState('')
  const [expiry, setExpiry] = useState('')
  const [description, setDescription] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const newFood = {
      id: Date.now(),
      foodName,
      quantity,
      expiry,
      description,
    }

    const existingFood = JSON.parse(localStorage.getItem('foodListings')) || []

    localStorage.setItem(
      'foodListings',
      JSON.stringify([...existingFood, newFood])
    )

    alert('Food listing added successfully!')

    setFoodName('')
    setQuantity('')
    setExpiry('')
    setDescription('')
  }

  return (
    <div className="add-food-page">
      <div className="add-food-card">
        <h1>Add Surplus Food</h1>
        <p>Share your surplus food with NGOs and help reduce food waste.</p>

        <form onSubmit={handleSubmit}>
          <label>Food Name</label>
          <input
            type="text"
            placeholder="Enter food name"
            value={foodName}
            onChange={(e) => setFoodName(e.target.value)}
            required
          />

          <label>Quantity</label>
          <input
            type="text"
            placeholder="Example: 15 kg"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />

          <label>Expiry Date and Time</label>
          <input
            type="datetime-local"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            required
          />

          <label>Description</label>
          <textarea
            placeholder="Enter food details"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
          />

          <button type="submit">Add Food Listing</button>
        </form>
      </div>
    </div>
  )
}

export default AddFood
