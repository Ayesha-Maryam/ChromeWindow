import React, { useState } from "react";
import "./window.css";

const ChromeWindow = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = ["New Tab", "Second Tab"];
   const shortcuts = [
    { name: "Creep5", icon: "https://cdn-icons-png.flaticon.com/512/7756/7756321.png" },
    { name: "v0", icon: "https://cdn-icons-png.flaticon.com/512/7756/7756321.png" },
    { name: "Techlife", icon: "https://cdn-icons-png.flaticon.com/512/7756/7756321.png" },
    { name: "Web Store", icon: "https://cdn-icons-png.flaticon.com/512/7756/7756321.png" },
    { name: "Add Shortcut", icon: "https://img.icons8.com/ios11/512w/FAB005/plus-math.png" },
  ];

  return (
    <div className="chrome-window">
      <div className="window-controls">
        <button className="control-btn">&#8211;</button>
        <button className="control-btn">&#9633;</button>
        <button className="control-btn">&times;</button>
      </div>

      <div className="chrome-topbar">
        <div className="tab-section">
          {tabs.map((tab, index) => (
            <div
              key={index}
              className={`tab ${activeTab === index ? "active" : ""}`}
              onClick={() => setActiveTab(index)}
            >
              {tab}
            </div>
          ))}
          <div className="add-tab">+</div>
        </div>

        <div className="toolbar">
          <span className="icon">&#8592;</span>
          <span className="icon">&#8594;</span>
          <span className="icon">&#8635;</span>
          <span className="icon lock-icon">&#128274;</span>
          <input
            type="text"
            className="address-bar"
            placeholder="https://example.com"
            readOnly
          />
          <span className="icon">&#9734;</span>
          <span className="icon">&#8942;</span>
        </div>
      </div>

      <div className="chrome-body">
        <h1>Google</h1>
        <input
          type="text"
          className="search-bar"
          placeholder="Search Google or type a URL"
        />

         <div className="shortcut-section">
          {shortcuts.map((item, idx) => (
            <div className="shortcut" key={idx}>
              <img src={item.icon} alt={item.name} className="shortcut-img" />
              <div className="shortcut-label">{item.name}</div>
            </div>
          ))}
        </div>

        <button className="customize-btn">Customize Chrome</button>
      </div>
    </div>
  );
};

export default ChromeWindow;
