"use client";

import { useState } from "react";
import { Chips } from "./Chips";

const roles = ["Owner", "Staff"];
const rows = [
  { name: "Orders today", value: "37", staff: true },
  { name: "Sales today", value: "$4,825", staff: false },
  { name: "Staff salaries", value: "4 to pay", staff: false },
];

export function RoleDemo() {
  const [selected, setSelected] = useState(0);
  const isOwner = roles[selected] === "Owner";

  return (
    <div className="role">
      <Chips label="View as" options={roles} selected={selected} onSelect={setSelected} />
      <ul>
        {rows.map((row) => {
          const allowed = isOwner || row.staff;
          return (
            <li key={row.name} className={allowed ? undefined : "no"}>
              {row.name}
              <b>{allowed ? row.value : "Owner only"}</b>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
