"use client";

import { useState } from "react";
import { Chips } from "./Chips";

const roles = ["Owner", "Staff"];
/** Sales for the last seven days, as a share of the best day. */
const week = [52, 64, 48, 71, 58, 86, 74];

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
      <div className={isOwner ? "rch" : "rch lock"}>
        <div className="rct" aria-hidden={!isOwner}>
          <span>Sales this week</span>
          <b>$24,310</b>
        </div>
        <div className="bars" aria-hidden="true">
          {week.map((h, i) => (
            <i key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
        {!isOwner && <span className="lk">Owner only</span>}
      </div>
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
