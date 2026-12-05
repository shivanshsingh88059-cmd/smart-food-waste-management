
import { useState } from 'react'
import RestaurantDashboard from './RestaurantDashboard'
import NGODashboard from './pages/NGODashboard'
import AddFood from './pages/AddFood'
import FoodListings from './pages/FoodListings'
import AvailableFood from './pages/AvailableFood'
import MyPickupRequests from './pages/MyPickupRequests'
import PickupRequests from './pages/PickupRequests'
import CompostRecords from './pages/CompostRecords'
import FoodHistory from './pages/FoodHistory'

function App() {
  const [role, setRole] = useState('restaurant')
  const [page, setPage] = useState('dashboard')
  const [loggedIn, setLoggedIn] = useState(true)

  function changeRole(newRole) {
    setRole(newRole)
    setPage('dashboard')
  }

  function handleLogout() {
    setLoggedIn(false)
  }

  function enterWorkspace(newRole) {
    setRole(newRole)
    setPage('dashboard')
    setLoggedIn(true)
  }

  const restaurantPages = {
    dashboard: null,
    addFood: <AddFood />,
    foodListings: <FoodListings />,
    pickupRequests: <PickupRequests />,
    compostRecords: <CompostRecords />,
  }

  const ngoPages = {
    dashboard: null,
    availableFood: <AvailableFood />,
    myRequests: <MyPickupRequests />,
    foodHistory: <FoodHistory />,
  }

  if (!loggedIn) {
    return (
      <div className="welcome-screen">
        <div className="welcome-card">
          <div className="welcome-logo">🌿</div>
          <h1>Welcome to FoodSave</h1>
          <p className="welcome-subtitle">
            Smart Food Management System
          </p>

          <h2>Select Your Workspace</h2>
          <p className="welcome-description">
            Choose how you want to continue.
          </p>

          <div className="workspace-options">
            <button onClick={() => enterWorkspace('restaurant')}>
              <span className="workspace-icon">🍽️</span>
              <strong>Restaurant</strong>
              <small>Manage surplus food and pickup requests</small>
              <span className="workspace-arrow">→</span>
            </button>

            <button onClick={() => enterWorkspace('ngo')}>
              <span className="workspace-icon">🤝</span>
              <strong>NGO</strong>
              <small>Find available food and request pickups</small>
              <span className="workspace-arrow">→</span>
            </button>
          </div>

          <p className="welcome-footer">
            Together, let's reduce food waste. 🌱
          </p>
        </div>

        <style>{`
          .welcome-screen {
            min-height: 100vh;
            background: linear-gradient(135deg, #eaf7ee, #f5faf6, #e2f3e8);
            display: grid;
            place-items: center;
            padding: 25px;
            font-family: Arial, sans-serif;
          }

          .welcome-card {
            width: 100%;
            max-width: 650px;
            background: white;
            border: 1px solid #e3eee5;
            border-radius: 20px;
            padding: 45px;
            text-align: center;
            box-shadow: 0 15px 45px rgba(20, 100, 55, 0.09);
          }

          .welcome-logo {
            width: 65px;
            height: 65px;
            margin: 0 auto 18px;
            display: grid;
            place-items: center;
            border-radius: 18px;
            background: #e7f6eb;
            font-size: 32px;
          }

          .welcome-card h1 {
            color: #14733e;
            font-size: 29px;
          }

          .welcome-subtitle {
            color: #84908a;
            font-size: 13px;
            margin-top: 8px;
          }

          .welcome-card h2 {
            color: #263b2d;
            font-size: 20px;
            margin-top: 38px;
          }

          .welcome-description {
            color: #84908a;
            font-size: 13px;
            margin-top: 8px;
          }

          .workspace-options {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 18px;
            margin-top: 25px;
          }

          .workspace-options button {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            text-align: left;
            padding: 23px;
            min-height: 185px;
            background: #fbfdfb;
            border: 1px solid #e1ebe3;
            border-radius: 13px;
            cursor: pointer;
            transition: 0.2s ease;
          }

          .workspace-options button:hover {
            border-color: #168044;
            background: #f0f9f2;
            transform: translateY(-3px);
            box-shadow: 0 8px 20px rgba(22, 128, 68, 0.09);
          }

          .workspace-icon {
            font-size: 28px;
            margin-bottom: 15px;
          }

          .workspace-options strong {
            color: #176b3b;
            font-size: 16px;
          }

          .workspace-options small {
            color: #84908a;
            font-size: 11px;
            line-height: 1.5;
            margin-top: 8px;
          }

          .workspace-arrow {
            position: absolute;
            right: 18px;
            bottom: 17px;
            color: #168044;
            font-size: 20px;
          }

          .welcome-footer {
            color: #84908a;
            font-size: 12px;
            margin-top: 35px;
          }

          @media (max-width: 550px) {
            .welcome-card { padding: 28px 18px; }
            .workspace-options { grid-template-columns: 1fr; }
          }
        `}</style>
      </div>
    )
  }

  return (
    <>
      <div className="role-switch-header">
        <div className="role-brand">
          <div className="role-brand-icon">🌿</div>
          <div>
            <h2>FoodSave</h2>
            <p>Smart Food Management</p>
          </div>
        </div>

        <div className="role-switch-area">
          <span className="switch-label">SWITCH WORKSPACE</span>

          <div className="role-switch">
            <button
              className={role === 'restaurant' ? 'role-btn selected' : 'role-btn'}
              onClick={() => changeRole('restaurant')}
            >
              <span>🍽️</span>
              Restaurant
              {role === 'restaurant' && <span className="active-dot">●</span>}
            </button>

            <button
              className={role === 'ngo' ? 'role-btn selected' : 'role-btn'}
              onClick={() => changeRole('ngo')}
            >
              <span>🤝</span>
              NGO
              {role === 'ngo' && <span className="active-dot">●</span>}
            </button>
          </div>
        </div>

        <div className="workspace-status">
          <span className="status-dot"></span>
          Demo Workspace
        </div>
      </div>

      {role === 'restaurant' && (
        <RestaurantDashboard
          activePage={page}
          onNavigate={setPage}
          onLogout={handleLogout}
        >
          {restaurantPages[page]}
        </RestaurantDashboard>
      )}

      {role === 'ngo' && (
        <NGODashboard
          activePage={page}
          onNavigate={setPage}
          onLogout={handleLogout}
        >
          {ngoPages[page]}
        </NGODashboard>
      )}

      <style>{`
        .role-switch-header {
          min-height: 88px;
          padding: 12px 35px;
          background: linear-gradient(110deg, #0d6838, #168044, #209653);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          color: white;
          font-family: Arial, sans-serif;
          box-shadow: 0 3px 12px rgba(15, 80, 45, 0.15);
          position: relative;
          z-index: 5;
        }

        .role-brand { display: flex; align-items: center; gap: 12px; }
        .role-brand-icon {
          width: 45px; height: 45px; display: grid; place-items: center;
          background: rgba(255,255,255,0.16);
          border: 1px solid rgba(255,255,255,0.25);
          border-radius: 13px; font-size: 23px;
        }
        .role-brand h2 { font-size: 21px; margin: 0; }
        .role-brand p { font-size: 11px; margin-top: 4px; color: #d9f5e3; }
        .role-switch-area { display: flex; align-items: center; gap: 16px; }
        .switch-label { font-size: 10px; font-weight: bold; letter-spacing: 1px; color: #d9f5e3; }
        .role-switch {
          display: flex; align-items: center; padding: 5px; gap: 5px;
          background: rgba(0, 45, 22, 0.25);
          border: 1px solid rgba(255,255,255,0.2); border-radius: 12px;
        }
        .role-btn {
          min-width: 145px; padding: 11px 14px; border: none;
          border-radius: 9px; background: transparent; color: #e5f5eb;
          font-size: 13px; font-weight: 600; display: flex;
          align-items: center; justify-content: center; gap: 9px;
          cursor: pointer; transition: all 0.2s ease;
        }
        .role-btn:hover { background: rgba(255,255,255,0.13); }
        .role-btn.selected {
          background: white; color: #14733e;
          box-shadow: 0 2px 8px rgba(0,0,0,0.12);
        }
        .active-dot { font-size: 8px; color: #20a45b; }
        .workspace-status {
          display: flex; align-items: center; gap: 8px;
          font-size: 11px; color: #e1f5e8; white-space: nowrap;
        }
        .status-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #9cf3b5; box-shadow: 0 0 8px #9cf3b5;
        }
        @media (max-width: 700px) {
          .role-switch-header { padding: 14px; flex-wrap: wrap; justify-content: center; }
          .role-brand { width: 100%; justify-content: center; }
          .role-switch-area { flex-direction: column; gap: 8px; }
          .role-btn { min-width: 120px; padding: 10px; }
          .workspace-status { display: none; }
        }
      `}</style>
    </>
  )
}

export default App
