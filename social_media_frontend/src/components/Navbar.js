
import React, { useState } from "react";
import {
  Home,
  Search,
  Compass,
  Clapperboard,
  MessageCircle,
  Bell,
  User,
  Plus,
  Menu,
  X
} from "lucide-react";

import "./Navbar.css";

const navItems = [
  { name: "Home", icon: Home },
  { name: "Search", icon: Search },
  { name: "Explore", icon: Compass },
  { name: "Reels", icon: Clapperboard },
  { name: "Messages", icon: MessageCircle },
  { name: "Notifications", icon: Bell },
  { name: "Profile", icon: User }
];

function Navbar({ activePage = "Home", onNavigate, onCreate }) {
  const [collapsed, setCollapsed] = useState(false);

  const handleNavigation = (page) => {
    onNavigate?.(page);
  };

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <div>
        <aside
          className={`sidebar ${collapsed ? "collapsed" : ""}`}
          data-sidebar-collapsed={collapsed ? "true" : "false"}
          aria-label="Main navigation"
        >

          <div className="sidebar-top">

            <div className="brand">
              <span className="brand-icon">V</span>
              {!collapsed && <span className="brand-name">VYBE</span>}
            </div>

            <button
              type="button"
              className="collapse-btn"
              onClick={() => setCollapsed((current) => !current)}
              aria-label={collapsed ? "Expand sidebar" : "Minimize sidebar"}
              aria-expanded={!collapsed}
              title={collapsed ? "Expand sidebar" : "Minimize sidebar"}
            >
              {collapsed ? <Menu size={21} /> : <X size={21} />}
            </button>

          </div>

          <nav className="sidebar-links">
            {navItems.map(({ name, icon: Icon }) => (
              <button
                type="button"
                key={name}
                className={`nav-item ${activePage === name ? "active" : ""
                  }`}
                onClick={() => handleNavigation(name)}
                title={collapsed ? name : ""}
              >
                <Icon size={22} strokeWidth={2} />
                {!collapsed && <span>{name}</span>}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="sidebar-create"
            onClick={onCreate}
            title="Create Post"
          >
            <Plus size={23} />
            {!collapsed && <span>Create Post</span>}
          </button>

          <div className="sidebar-footer">
            <div className="profile-avatar">U</div>
            {!collapsed && (
              <div className="profile-info">
                <strong>Your Profile</strong>
                <span>@yourusername</span>
              </div>
            )}
          </div>

        </aside>
      </div>
      {/* MOBILE / TABLET FLOATING NAVBAR */}
      <nav className="floating-navbar" aria-label="Mobile navigation">

        {navItems.slice(0, 2).map(({ name, icon: Icon }) => (
          <button
            key={name}
            className={`floating-item ${activePage === name ? "active" : ""
              }`}
            onClick={() => handleNavigation(name)}
            aria-label={name}
          >
            <Icon size={23} />
          </button>
        ))}

        <button
          type="button"
          className="floating-create"
          onClick={onCreate}
          aria-label="Create Post"
        >
          <Plus size={29} />
        </button>

        {navItems.slice(3, 5).map(({ name, icon: Icon }) => (
          <button
            key={name}
            className={`floating-item ${activePage === name ? "active" : ""
              }`}
            onClick={() => handleNavigation(name)}
            aria-label={name}
          >
            <Icon size={23} />
          </button>
        ))}

      </nav>

    </>
  );
}

export default Navbar;
