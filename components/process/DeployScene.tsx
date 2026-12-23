import { deploySteps } from "@/data/process";
import { css } from "@/lib/css";
import { Box, Label } from "./Box";

/** Shown on the last step: the deploy checklist, the cloud server and the live badge. */
export function DeployScene() {
  return (
    <>
      <div className="dep">
        <Label x={20} y={18} style={{ fontWeight: 540, fontSize: 20 }}>
          Deploy
        </Label>
        {deploySteps.flatMap((name, i) => [
          i < deploySteps.length - 1 && (
            <div
              key={`${name}-line`}
              className="ln"
              style={css({ "--d": i, top: 94 + i * 64, height: 38 })}
            >
              <i />
            </div>
          ),
          <div key={name} className="rw" style={css({ "--d": i, top: 67 + i * 64 })}>
            <div className="o">
              <i />
            </div>
            <Label x={40} y={2} style={{ fontWeight: 500, fontSize: 18 }}>
              {name}
            </Label>
          </div>,
        ])}
      </div>
      <div className="cld">
        <svg viewBox="0 0 96 64" width="102" height="68" style={{ left: 0, top: 4 }}>
          <path
            d="M26 58a20 20 0 0 1-2-39.9A26 26 0 0 1 73 24a17 17 0 0 1 2 34z"
            fill="#b5d3f2"
          />
          <path
            d="M48 50V32M39 40l9-9 9 9"
            fill="none"
            stroke="#12151c"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <Label
          x={118}
          y={14}
          style={{ fontWeight: 540, fontSize: 21, color: "var(--ink)" }}
        >
          Cloud server
        </Label>
        <Label x={118} y={42} style={{ fontSize: 16, color: "var(--mut)" }}>
          Where your site runs
        </Label>
      </div>
      <div className="live">
        <Box className="ld" x={20} y={32} />
        <Label x={46} y={13} style={{ fontWeight: 540, fontSize: 20 }}>
          Your site is live
        </Label>
        <Label x={46} y={40} style={{ fontSize: 16 }}>
          https://sitebari.com
        </Label>
      </div>
    </>
  );
}
