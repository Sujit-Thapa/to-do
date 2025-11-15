import React from "react";

interface FooterProps {
  itemsLeft: number;
  onFilterChange: (filter: "all" | "active" | "completed") => void;
  onClearCompleted: () => void;
  currentFilter: "all" | "active" | "completed";
}

export const Footer: React.FC<FooterProps> = ({
  itemsLeft,
  onFilterChange,
  onClearCompleted,
  currentFilter,
}) => {
  return (
    <footer className="footer">
      <span className="todo-count">
        <strong>{itemsLeft}</strong> items left
      </span>
      <ul className="filters">
        <li>
          <button
            className={currentFilter === "all" ? "selected" : ""}
            onClick={() => onFilterChange("all")}
          >
            All
          </button>
        </li>
        <li>
          <button
            className={currentFilter === "active" ? "selected" : ""}
            onClick={() => onFilterChange("active")}
          >
            Active
          </button>
        </li>
        <li>
          <button
            className={currentFilter === "completed" ? "selected" : ""}
            onClick={() => onFilterChange("completed")}
          >
            Completed
          </button>
        </li>
      </ul>
      <button className="clear-completed" onClick={onClearCompleted}>
        Clear completed
      </button>
    </footer>
  );
};
