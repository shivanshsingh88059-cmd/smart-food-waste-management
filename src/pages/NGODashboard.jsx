
import { useEffect, useState } from 'react'

const menuItems = [
  { name: 'Dashboard', page: 'dashboard', icon: '▦' },
  { name: 'Available Food', page: 'availableFood', icon: '🥗' },
  { name: 'My Pickup Requests', page: 'myRequests', icon: '↗' },
  { name: 'Food History', page: 'foodHistory', icon: '▤' },
]

function NGODashboard({ activePage, onNavigate, onLogout, children }) {
  const [foodItems, setFoodItems] = useState([])
  const [requests, setRequests] = useState([])

  useEffect(() => {
    const savedFood =
      JSON.parse(localStorage.getItem('foodListings')) || []

    const savedRequests =
      JSON.parse(localStorage.getItem('pickupRequests')) || []

    setFoodItems(savedFood)
    setRequests(savedRequests)
  }, [activePage])

  const pendingRequests = requests.filter(
    (request) => request.status === 'Pending'
  ).length

  const approvedRequests = requests.filter(
    (request) => request.status === 'Approved'
  ).length

  return (
    <div className="ngo-dashboard">
      <aside className="ngo-sidebar">
        <h2>🌿 FoodSave</h2>
        <p className="ngo-menu-label">MENU</p>

        <nav>
          {menuItems.map((item) => (
            <a
              href="#"
              key={item.page}
              className={activePage === item.page ? 'ngo-active' : ''}
              onClick={(e) => {
                e.preventDefault()
                onNavigate(item.page)
              }}
            >
              {item.icon} {item.name}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="ngo-logout"
          onClick={onLogout}
        >
          ↪ Logout
        </button>
      </aside>

      <main className="ngo-main">
        {children || (
          <>
            <header className="ngo-header">
              <div>
                <h2>Dashboard</h2>
                <p>Welcome back, Helping Hands NGO!</p>
              </div>

              <div className="ngo-profile">
                <span>🔔</span>
                <div className="ngo-avatar">H</div>
                <div>
                  <strong>Helping Hands</strong>
                  <small>NGO</small>
                </div>
              </div>
            </header>

            <section className="ngo-welcome">
              <h1>Welcome Back! 👋</h1>
              <p>Find surplus food and help your community.</p>
            </section>

            <section className="ngo-stats">
              <div className="ngo-stat">
                <span>Available Food</span>
                <h2>{foodItems.length}</h2>
                <p>Food listings available</p>
              </div>

              <div className="ngo-stat">
                <span>Pending Requests</span>
                <h2>{pendingRequests}</h2>
                <p>Waiting for approval</p>
              </div>

              <div className="ngo-stat">
                <span>Approved Requests</span>
                <h2>{approvedRequests}</h2>
                <p>Ready for pickup</p>
              </div>

              <div className="ngo-stat">
                <span>Food Collected</span>
                <h2>—</h2>
                <p>Collection tracking not available yet</p>
              </div>
            </section>

            <section className="ngo-listings">
              <div className="ngo-section-heading">
                <div>
                  <h2>Available Food Listings</h2>
                  <p>Browse surplus food shared by restaurants</p>
                </div>

                <button onClick={() => onNavigate('availableFood')}>
                  View All
                </button>
              </div>

              <div className="ngo-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Food Name</th>
                      <th>Restaurant</th>
                      <th>Quantity</th>
                      <th>Expiry</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {foodItems.length === 0 ? (
                      <tr>
                        <td colSpan="5">No food available currently.</td>
                      </tr>
                    ) : (
                      foodItems.map((food) => (
                        <tr key={food.id}>
                          <td>{food.foodName}</td>
                          <td>Green Garden</td>
                          <td>{food.quantity}</td>
                          <td>{new Date(food.expiry).toLocaleString()}</td>
                          <td>
                            <button
                              className="ngo-request"
                              onClick={() => onNavigate('availableFood')}
                            >
                              View Food
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <footer className="ngo-footer">
              Together, let's make food available for everyone. 🌱
            </footer>
          </>
        )}
      </main>

      <style>{`
        .ngo-dashboard {
          display: flex;
          min-height: 100vh;
          background: #f5f8f5;
          color: #1f2937;
          font-family: Arial, sans-serif;
        }

        .ngo-sidebar {
          width: 250px;
          flex-shrink: 0;
          background: white;
          border-right: 1px solid #e5e7eb;
          padding: 28px 18px;
          display: flex;
          flex-direction: column;
        }

        .ngo-sidebar h2 { color: #168044; font-size: 23px; margin-bottom: 45px; }
        .ngo-menu-label { color: #9ca3af; font-size: 11px; margin: 0 0 15px 12px; }
        .ngo-sidebar nav { display: flex; flex-direction: column; gap: 8px; }

        .ngo-sidebar nav a, .ngo-logout {
          color: #64748b;
          text-decoration: none;
          padding: 13px 12px;
          border-radius: 8px;
          font-size: 14px;
        }

        .ngo-sidebar nav .ngo-active {
          color: #168044;
          background: #eaf6ee;
          font-weight: bold;
        }

        .ngo-logout {
          margin-top: auto;
          width: 100%;
          background: transparent;
          border: none;
          text-align: left;
          cursor: pointer;
          font: inherit;
        }

        .ngo-logout:hover {
          color: #dc2626;
          background: #fff1f1;
        }

        .ngo-main { flex: 1; min-width: 0; padding: 30px 38px; }
        .ngo-header { display: flex; justify-content: space-between; align-items: center; padding-bottom: 25px; border-bottom: 1px solid #e5e7eb; }
        .ngo-header h2 { font-size: 22px; }
        .ngo-header p, .ngo-welcome p, .ngo-section-heading p { color: #84908a; font-size: 13px; margin-top: 6px; }
        .ngo-profile { display: flex; align-items: center; gap: 12px; }
        .ngo-avatar { width: 38px; height: 38px; border-radius: 50%; background: #d9f0df; color: #168044; display: grid; place-items: center; font-weight: bold; }
        .ngo-profile strong, .ngo-profile small { display: block; font-size: 12px; }
        .ngo-profile small { color: #84908a; margin-top: 4px; }
        .ngo-welcome { margin: 32px 0 25px; }
        .ngo-welcome h1 { font-size: 25px; margin: 0; }
        .ngo-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
        .ngo-stat { background: white; border: 1px solid #e8eee9; border-radius: 10px; padding: 20px; }
        .ngo-stat span { color: #718078; font-size: 12px; }
        .ngo-stat h2 { color: #168044; font-size: 27px; margin-top: 20px; }
        .ngo-stat p { color: #84908a; font-size: 11px; margin-top: 7px; }
        .ngo-listings { background: white; border: 1px solid #e8eee9; border-radius: 10px; padding: 24px; margin-top: 28px; }
        .ngo-section-heading { display: flex; justify-content: space-between; align-items: center; margin-bottom: 22px; }
        .ngo-section-heading h2 { font-size: 18px; }
        .ngo-section-heading button, .ngo-request { background: #168044; color: white; border: 0; border-radius: 6px; padding: 9px 12px; cursor: pointer; }
        .ngo-table-wrap { overflow-x: auto; }
        .ngo-table-wrap table { width: 100%; min-width: 650px; border-collapse: collapse; text-align: left; }
        .ngo-table-wrap th, .ngo-table-wrap td { padding: 16px 12px; border-bottom: 1px solid #edf0ed; font-size: 12px; }
        .ngo-table-wrap th { color: #718078; background: #f7faf7; }
        .ngo-table-wrap td { color: #475569; }
        .ngo-request { font-size: 11px; display: inline-block; }
        .ngo-footer { text-align: center; margin-top: 35px; color: #84908a; font-size: 12px; }

        @media (max-width: 900px) {
          .ngo-sidebar { width: 190px; }
          .ngo-main { padding: 25px 20px; }
          .ngo-stats { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 600px) {
          .ngo-sidebar { width: 65px; padding: 20px 8px; }
          .ngo-sidebar h2, .ngo-menu-label, .ngo-sidebar nav a, .ngo-logout { font-size: 0; }
          .ngo-main { padding: 18px 12px; }
          .ngo-stats { gap: 10px; }
          .ngo-stat { padding: 13px; }
          .ngo-profile strong, .ngo-profile small { display: none; }
        }
      `}</style>
    </div>
  )
}

export default NGODashboard
