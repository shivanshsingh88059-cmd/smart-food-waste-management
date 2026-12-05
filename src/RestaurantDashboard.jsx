
import { useEffect, useState } from 'react'
import './App.css'

const menuItems = [
  { name: 'Dashboard', page: 'dashboard', icon: '▦' },
  { name: 'Add Surplus Food', page: 'addFood', icon: '＋' },
  { name: 'My Food Listings', page: 'foodListings', icon: '▤' },
  { name: 'Pickup Requests', page: 'pickupRequests', icon: '↗' },
  { name: 'Compost Records', page: 'compostRecords', icon: '♻' },
]

function RestaurantDashboard({ activePage, onNavigate, onLogout, children }) {
  const [foodListings, setFoodListings] = useState([])
  const [pickupRequests, setPickupRequests] = useState([])

  useEffect(() => {
    const savedFood =
      JSON.parse(localStorage.getItem('foodListings')) || []

    const savedRequests =
      JSON.parse(localStorage.getItem('pickupRequests')) || []

    setFoodListings(savedFood)
    setPickupRequests(savedRequests)
  }, [activePage])

  const stats = [
    { title: 'Total Food Listings', value: foodListings.length, icon: '📦' },
    { title: 'Available Food', value: foodListings.length, icon: '🥗' },
    { title: 'Pickup Requests', value: pickupRequests.length, icon: '🚚' },
    { title: 'Food Saved', value: '—', icon: '🌱' },
  ]

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">🌿</span>
          <h2>FoodSave</h2>
        </div>

        <p className="menu-label">MENU</p>

        <nav>
          {menuItems.map((item) => (
            <a
              href="#"
              key={item.page}
              onClick={(e) => {
                e.preventDefault()
                onNavigate(item.page)
              }}
              className={
                activePage === item.page
                  ? 'menu-item active'
                  : 'menu-item'
              }
            >
              <span>{item.icon}</span>
              {item.name}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="logout"
          onClick={onLogout}
        >
          ↪ Logout
        </button>
      </aside>

      <main className="main-content">
        {children || (
          <>
            <header className="topbar">
              <div>
                <h2>Dashboard</h2>
                <p>Welcome back, Green Garden Restaurant!</p>
              </div>

              <div className="profile">
                <span className="notification">🔔</span>
                <div className="avatar">G</div>
                <div>
                  <strong>Green Garden</strong>
                  <small>Restaurant</small>
                </div>
              </div>
            </header>

            <section className="welcome">
              <div>
                <h1>Good Morning! 👋</h1>
                <p>Let's make a difference by reducing food waste today.</p>
              </div>
              <button
                className="add-button"
                onClick={() => onNavigate('addFood')}
              >
                + Add Surplus Food
              </button>
            </section>

            <section className="stats-grid">
              {stats.map((stat) => (
                <div className="stat-card" key={stat.title}>
                  <div className="stat-top">
                    <span>{stat.title}</span>
                    <span className="stat-icon">{stat.icon}</span>
                  </div>
                  <h2>{stat.value}</h2>
                </div>
              ))}
            </section>

            <section className="listings-section">
              <div className="section-heading">
                <div>
                  <h2>Recent Food Listings</h2>
                  <p>Manage your recently added surplus food</p>
                </div>
                <button
                  className="view-button"
                  onClick={() => onNavigate('foodListings')}
                >
                  View All
                </button>
              </div>

              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Food Name</th>
                      <th>Quantity</th>
                      <th>Expiry</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {foodListings.length === 0 ? (
                      <tr>
                        <td colSpan="4">No food listings available.</td>
                      </tr>
                    ) : (
                      foodListings.slice(-3).reverse().map((food) => {
                        const requested = pickupRequests.some(
                          (request) =>
                            request.foodId === food.id &&
                            request.status !== 'Rejected'
                        )

                        return (
                          <tr key={food.id}>
                            <td>{food.foodName}</td>
                            <td>{food.quantity}</td>
                            <td>{new Date(food.expiry).toLocaleString()}</td>
                            <td>
                              <span className={
                                requested
                                  ? 'status requested'
                                  : 'status available'
                              }>
                                {requested ? 'Requested' : 'Available'}
                              </span>
                            </td>
                          </tr>
                        )
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <footer>
              <p>🌱 Together, let's build a world with less food waste.</p>
            </footer>
          </>
        )}
      </main>

      <style>{`
        .logout {
          display: block;
          width: 100%;
          text-align: left;
          background: transparent;
          border: none;
          cursor: pointer;
          font: inherit;
        }

        .logout:hover {
          color: #dc2626;
          background: #fff1f1;
        }
      `}</style>
    </div>
  )
}

export default RestaurantDashboard
