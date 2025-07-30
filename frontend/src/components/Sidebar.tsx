import React, {useState} from "react";
import './Sidebar.css';

interface SidebarProps {
  onSelectItem: (item: string) => void;
}

const SideBar: React.FC<SidebarProps>= ({ onSelectItem }) =>{ 
    const [activeItem, setActiveItem] = useState("Extrenship");

    const handleClick = (item: string) => {
        setActiveItem(item);        // ✅ set active class
        onSelectItem(item);         // ✅ notify parent
    };
    return (
        <div className="sidebar">
            <nav>
                <ul>
                    <li
                        className={activeItem === "Extrenship" ? "active" : ""}
                        onClick={() => handleClick("Extrenship")}
                    >
                        Externship
                    </li>
                    <li
                        className={activeItem === "Phase0" ? "active" : ""}
                        onClick={() => handleClick("Phase0")}
                    >
                        Phase 0: Exploration
                    </li>
                </ul>
            </nav>

        </div>
    );
}

export default SideBar;