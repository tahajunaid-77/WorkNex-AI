"use client";

import React, { useState } from "react";
import {
  Home,
  User,
  MessageCircle,
  Star,
  Settings,
  Menu,
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react";
import "./page.scss";

interface StatCard {
  value: string;
  label: string;
  change?: string;
  trend?: "up" | "down";
}

interface ChartData {
  label: string;
  value: number;
  color: string;
}

export const AdminDashboard: React.FC = () => {
  const [currentMonth, setCurrentMonth] = useState("January");

  const stats: StatCard[] = [
    {
      value: "Points",
      label: "Attendence updates this week",
      trend: "down",
    },
    {
      value: "Last week",
      label: "Attendence updates last month",
      trend: "down",
      change: "-12.5%",
    },
  ];

  const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <User size={24} />
        </div>
        <nav className="sidebar-nav">
          <a href="#" className="nav-item active">
            <Home size={20} />
          </a>
          <a href="#" className="nav-item">
            <MessageCircle size={20} />
          </a>
          <a href="#" className="nav-item">
            <Star size={20} />
          </a>
          <a href="#" className="nav-item">
            <Settings size={20} />
          </a>
          <a href="#" className="nav-item">
            <Menu size={20} />
          </a>
        </nav>
        <div className="sidebar-footer">
          <ChevronLeft size={20} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="header">
          <div className="search-box">
            <input type="text" placeholder="Search..." />
            <Search size={20} />
          </div>
        </div>

        <div className="dashboard-grid">
          {/* Left Column */}
          <div className="column left-column">
            {/* Stats Cards */}
            <div className="stats-container">
              {stats.map((stat, idx) => (
                <div key={idx} className="stat-card">
                  <div className="stat-header">
                    <span className="stat-label">Admin</span>
                    <span className="stat-period">Weekly Attendence</span>
                  </div>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-footer">
                    <span className={`trend ${stat.trend}`}>
                      {stat.trend === "down" ? "↓" : "↑"} {stat.change || ""}
                    </span>
                    <span className="stat-description">{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Line Chart */}
            <div className="chart-card">
              <h3>Analytics</h3>
              <div className="chart-controls">
                <span className="control-label">All time</span>
              </div>
              <svg viewBox="0 0 400 200" className="line-chart">
                <polyline
                  points="20,150 60,120 100,140 140,80 180,100 220,60 260,90 300,50 340,80 380,120"
                  fill="none"
                  stroke="#6C5CE7"
                  strokeWidth="3"
                />
                <polyline
                  points="20,160 60,140 100,155 140,110 180,130 220,100 260,120 300,90 340,110 380,145"
                  fill="none"
                  stroke="#FF6B6B"
                  strokeWidth="3"
                />
              </svg>
              <div className="chart-legend">
                <span className="legend-item">
                  <span
                    className="dot"
                    style={{ background: "#6C5CE7" }}
                  ></span>
                  Weekly
                </span>
                <span className="legend-item">
                  <span
                    className="dot"
                    style={{ background: "#FF6B6B" }}
                  ></span>
                  Monthly
                </span>
              </div>
            </div>

            {/* Bar Chart */}
            <div className="bar-chart-container">
              <div className="bar-item">
                <span className="bar-label">OCT</span>
                <div className="bar-group">
                  <div
                    className="bar"
                    style={{ width: "70%", background: "#E8EAFF" }}
                  ></div>
                  <div
                    className="bar"
                    style={{ width: "85%", background: "#B8C1FF" }}
                  ></div>
                  <div
                    className="bar"
                    style={{ width: "65%", background: "#6C5CE7" }}
                  ></div>
                </div>
              </div>
              <div className="bar-item">
                <span className="bar-label">NOV</span>
                <div className="bar-group">
                  <div
                    className="bar"
                    style={{ width: "75%", background: "#E8EAFF" }}
                  ></div>
                  <div
                    className="bar"
                    style={{ width: "60%", background: "#B8C1FF" }}
                  ></div>
                  <div
                    className="bar"
                    style={{ width: "55%", background: "#6C5CE7" }}
                  ></div>
                </div>
              </div>
              <div className="bar-item">
                <span className="bar-label">DEC</span>
                <div className="bar-group">
                  <div
                    className="bar"
                    style={{ width: "65%", background: "#E8EAFF" }}
                  ></div>
                  <div
                    className="bar"
                    style={{ width: "75%", background: "#B8C1FF" }}
                  ></div>
                  <div
                    className="bar"
                    style={{ width: "70%", background: "#6C5CE7" }}
                  ></div>
                </div>
              </div>
              <div className="bar-item">
                <span className="bar-label">JAN</span>
                <div className="bar-group">
                  <div
                    className="bar"
                    style={{ width: "60%", background: "#E8EAFF" }}
                  ></div>
                  <div
                    className="bar"
                    style={{ width: "55%", background: "#B8C1FF" }}
                  ></div>
                  <div
                    className="bar"
                    style={{ width: "50%", background: "#6C5CE7" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Center Column */}
          <div className="column center-column">
            {/* Calendar */}
            <div className="calendar-card">
              <div className="calendar-header">
                <ChevronLeft size={18} />
                <h3>{currentMonth}</h3>
                <ChevronRight size={18} />
              </div>
              <div className="calendar-weekdays">
                <span>sun</span>
                <span>mon</span>
                <span>tue</span>
                <span>wed</span>
                <span>thu</span>
                <span>fri</span>
                <span>sat</span>
              </div>
              <div className="calendar-days">
                {[null, null, null, null, ...calendarDays].map((day, idx) => (
                  <div
                    key={idx}
                    className={`calendar-day ${
                      day === 14 ? "today" : day === 25 ? "selected" : ""
                    }`}
                  >
                    {day}
                  </div>
                ))}
              </div>
            </div>

            {/* Progress Card */}
            <div className="progress-card">
              <p className="progress-label">Total Attedence</p>
              <p className="progress-sublabel">Detail </p>
              <div className="circular-progress">
                <svg viewBox="0 0 100 100" className="progress-circle">
                  <circle cx="50" cy="50" r="45" className="progress-bg" />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    className="progress-fill"
                    style={{ strokeDasharray: "212" }}
                  />
                </svg>
                <span className="progress-text">75%</span>
              </div>
              <p className="progress-desc">Attendence Updates</p>
              <button className="btn-primary">Suscipit</button>
            </div>

            {/* Bar Chart Horizontal */}
            <div className="horiz-chart">
              <h4>Display</h4>
              <div className="bars">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day, idx) => (
                  <div key={idx} className="bar-row">
                    <span className="day-label">{day}</span>
                    <div className="bar-container">
                      <div
                        className="bar-fill"
                        style={{
                          width: `${50 + Math.random() * 40}%`,
                          background: "#FF8C42",
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="column right-column">
            {/* Commodo Card */}
            <div className="info-card">
              <h4>Updates</h4>
              <p className="info-desc">Attendence updates</p>
              <div className="sparklines">
                <svg viewBox="0 0 100 50" className="sparkline">
                  <polyline
                    points="5,35 15,25 25,30 35,15 45,20 55,10 65,18 75,12 85,22 95,15"
                    fill="none"
                    stroke="#6C5CE7"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="5,35 15,25 25,30 35,15 45,20 55,10 65,18 75,12 85,22 95,15 95,50 5,50"
                    fill="#E8EAFF"
                    opacity="0.5"
                  />
                </svg>
                <svg viewBox="0 0 100 50" className="sparkline">
                  <polyline
                    points="5,40 15,30 25,35 35,20 45,25 55,15 65,23 75,17 85,27 95,20"
                    fill="none"
                    stroke="#FF8C42"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="5,40 15,30 25,35 35,20 45,25 55,15 65,23 75,17 85,27 95,20 95,50 5,50"
                    fill="#FFE4D1"
                    opacity="0.5"
                  />
                </svg>
              </div>
            </div>

            {/* Delinit augue Card */}
            <div className="info-card">
              <h4>Sttendence Info</h4>
              <div className="stacked-bars">
                <div className="stacked-bar">
                  <div
                    className="segment"
                    style={{ flex: "0.4", background: "#6C5CE7" }}
                  ></div>
                  <div
                    className="segment"
                    style={{ flex: "0.3", background: "#B8C1FF" }}
                  ></div>
                  <div
                    className="segment"
                    style={{ flex: "0.3", background: "#FF8C42" }}
                  ></div>
                </div>
              </div>
              <div className="legend-small">
                <span>
                  <span
                    className="dot"
                    style={{ background: "#6C5CE7" }}
                  ></span>
                  Weekly
                </span>
                <span>
                  <span
                    className="dot"
                    style={{ background: "#B8C1FF" }}
                  ></span>
                  Updates
                </span>
                <span>
                  <span
                    className="dot"
                    style={{ background: "#FF8C42" }}
                  ></span>
                  Admin
                </span>
              </div>
            </div>

            {/* Consectetuer Card */}
            <div className="info-card">
              <div className="card-header">
                <h4>Consectetuer</h4>
                <span className="period-select">Month</span>
              </div>
              <div className="pie-chart">
                <svg viewBox="0 0 100 100" className="pie">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#FF8C42"
                    strokeWidth="8"
                    strokeDasharray="75 251"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#6C5CE7"
                    strokeWidth="8"
                    strokeDasharray="75 251"
                    strokeDashoffset="-75"
                  />
                </svg>
                <div className="pie-labels">
                  <span>
                    30%
                    <br />
                    <small>Updates</small>
                  </span>
                  <span>
                    70%
                    <br />
                    <small>Updates 2</small>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
