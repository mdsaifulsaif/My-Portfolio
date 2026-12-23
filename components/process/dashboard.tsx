import type { ReactNode } from "react";
import { css } from "@/lib/css";
import { Box, Label } from "./Box";

const ORANGE = "#d9481a";
const INK = "#12151c";
const GREY = "#525866";
const BUTTON_FONT = "var(--font-geist), var(--font-inter), sans-serif";

const days = [
  { name: "Thu", sales: 31 },
  { name: "Fri", sales: 44 },
  { name: "Sat", sales: 38 },
  { name: "Sun", sales: 29 },
  { name: "Mon", sales: 41 },
  { name: "Tue", sales: 52 },
  { name: "Wed", sales: 48 },
];
const mostSales = Math.max(...days.map((day) => day.sales));

const payments = [
  { name: "bKash", share: 46, color: "#d12053" },
  { name: "Cash on delivery", share: 31, color: "#5b6474" },
  { name: "Nagad", share: 15, color: "#e8701a" },
  { name: "Card", share: 8, color: "#2a69b0" },
];

/** Counts from 0 to `to`, given the milliseconds since the count began. */
function countTo(to: number, elapsed: number, delay = 0) {
  const progress = Math.max(0, Math.min(1, (elapsed - delay) / 1100));
  return Math.round(to * (1 - (1 - progress) ** 4)).toLocaleString("en-US");
}

function Card() {
  return (
    <Box
      style={{
        inset: 0,
        background: "#fff",
        border: "1px solid #e1e5eb",
        borderRadius: 10,
      }}
    />
  );
}

function Brand({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <Box x={x} y={y} w={size} h={size} style={{ borderRadius: 6, background: ORANGE }} />
  );
}

function Stat(props: { title: string; value: ReactNode; note: string }) {
  return (
    <>
      <Card />
      <Label x={14} y={10} style={{ fontSize: 14, color: GREY }}>
        {props.title}
      </Label>
      <Label
        x={14}
        y={29}
        style={{ fontSize: 23, fontWeight: 540, letterSpacing: "-0.02em" }}
      >
        {props.value}
      </Label>
      <Label x={14} y={58} style={{ fontSize: 13, color: GREY }}>
        {props.note}
      </Label>
    </>
  );
}

type BarsProps = {
  x: number;
  y: number;
  w: number;
  gap: number;
  h: number;
  labels?: boolean;
};

function Bars({ x, y, w, gap, h, labels }: BarsProps) {
  return days.map((day, i) => {
    const today = i === days.length - 1;
    const left = x + i * (w + gap);
    const height = (day.sales / mostSales) * h;
    const text = {
      textAlign: "center",
      fontSize: 13,
      fontWeight: today ? 540 : 400,
      color: today ? INK : GREY,
    } as const;
    return [
      <Box
        key={day.name}
        className="gb"
        x={left}
        y={y + h - height}
        w={w}
        h={height}
        style={css({ "--d": i, background: today ? ORANGE : "#f5c4b2" })}
      />,
      labels && (
        <Box
          key={`${day.name}-value`}
          className="gv"
          x={left}
          y={y + h - height - 18}
          w={w}
          style={css({ "--d": i, ...text })}
        >
          {day.sales}
        </Box>
      ),
      labels && (
        <Label key={`${day.name}-name`} x={left} y={y + h + 6} w={w} style={text}>
          {day.name}
        </Label>
      ),
    ];
  });
}

function TopBar() {
  return (
    <>
      <Box style={{ inset: 0, background: "#fff" }} />
      <Brand x={4} y={11} size={20} />
      <Label x={33} y={8} style={{ fontWeight: 540, fontSize: 20 }}>
        Sitebari
      </Label>
      <Box
        y={3}
        w={128}
        h={36}
        style={{
          right: 0,
          borderRadius: 7,
          background: ORANGE,
          color: "#fff",
          font: `500 16px/36px ${BUTTON_FONT}`,
          textAlign: "center",
        }}
      >
        Add product
      </Box>
    </>
  );
}

function SalesChart() {
  return (
    <>
      <Card />
      <Label x={16} y={12} style={{ fontWeight: 500, fontSize: 16 }}>
        Sales this week
      </Label>
      <Box y={14} style={{ right: 16, fontSize: 13, color: GREY }}>
        thousand taka
      </Box>
      {[62, 107].map((y) => (
        <Box key={y} x={16} y={y} h={1} style={{ right: 16, background: "#eef1f5" }} />
      ))}
      <Box x={16} y={160} h={1} style={{ right: 16, background: "#cfd5df" }} />
      <Bars x={18} y={62} w={28} gap={11} h={98} labels />
    </>
  );
}

function Payments({ elapsed }: { elapsed: number }) {
  return (
    <>
      <Card />
      <Label x={16} y={12} style={{ fontWeight: 500, fontSize: 16 }}>
        Payments
      </Label>
      {payments.map((payment, i) => {
        const y = 42 + i * 36;
        return [
          <Label key={payment.name} x={16} y={y} style={{ fontSize: 14 }}>
            {payment.name}
          </Label>,
          <Box
            key={`${payment.name}-share`}
            y={y}
            style={{ right: 16, fontSize: 14, fontWeight: 500 }}
          >
            {countTo(payment.share, elapsed, 250 + i * 160)}%
          </Box>,
          <Box
            key={`${payment.name}-track`}
            x={16}
            y={y + 22}
            w={177}
            h={7}
            style={{ borderRadius: 4, background: "#eceff3" }}
          />,
          <Box
            key={`${payment.name}-bar`}
            className="gp"
            x={16}
            y={y + 22}
            w={(177 * payment.share) / 100}
            h={7}
            style={css({ "--d": i, background: payment.color })}
          />,
        ];
      })}
    </>
  );
}

type Place = { x: number; y: number; w: number; h: number; turn?: number };

export type Piece = {
  /** What the client writes on the note. */
  note: string;
  noteColor: string;
  notePlace: Place;
  /** Its name on the page plan. */
  plan: string;
  pagePlace: Place;
  /** The finished part. `elapsed` drives the counting numbers. */
  render: (elapsed: number) => ReactNode;
};

/** The same six pieces move from notes to a page plan to a live dashboard. */
export const pieces: Piece[] = [
  {
    note: "Run my shop from one place",
    noteColor: "#ffe08a",
    notePlace: { x: 34, y: 76, w: 170, h: 112, turn: -5 },
    plan: "Top bar",
    pagePlace: { x: 40, y: 68, w: 520, h: 42 },
    render: () => <TopBar />,
  },
  {
    note: "How much did I sell today?",
    noteColor: "#b5d3f2",
    notePlace: { x: 222, y: 60, w: 176, h: 118, turn: 3 },
    plan: "Sales today",
    pagePlace: { x: 40, y: 120, w: 166, h: 82 },
    render: (elapsed) => (
      <Stat
        title="Sales today"
        value={<>৳{countTo(48250, elapsed)}</>}
        note="37 orders"
      />
    ),
  },
  {
    note: "What should I pack?",
    noteColor: "#f7c9d4",
    notePlace: { x: 416, y: 84, w: 156, h: 112, turn: -3 },
    plan: "To pack",
    pagePlace: { x: 217, y: 120, w: 166, h: 82 },
    render: (elapsed) => (
      <Stat
        title="To pack"
        value={<>{countTo(6, elapsed)} orders</>}
        note="2 cash on delivery"
      />
    ),
  },
  {
    note: "Where are my parcels?",
    noteColor: "#f7c9d4",
    notePlace: { x: 52, y: 240, w: 172, h: 112, turn: 4 },
    plan: "Courier",
    pagePlace: { x: 394, y: 120, w: 166, h: 82 },
    render: (elapsed) => (
      <Stat
        title="With courier"
        value={<>{countTo(21, elapsed)} parcels</>}
        note="Pathao, Steadfast"
      />
    ),
  },
  {
    note: "Show me sales by day",
    noteColor: "#ffe08a",
    notePlace: { x: 244, y: 218, w: 160, h: 114, turn: -4 },
    plan: "Sales chart",
    pagePlace: { x: 40, y: 212, w: 300, h: 192 },
    render: () => <SalesChart />,
  },
  {
    note: "bKash, Nagad and cash",
    noteColor: "#b5d3f2",
    notePlace: { x: 424, y: 248, w: 148, h: 112, turn: 5 },
    plan: "Payments",
    pagePlace: { x: 351, y: 212, w: 209, h: 192 },
    render: (elapsed) => <Payments elapsed={elapsed} />,
  },
];

export function PhoneScreen() {
  const white = { background: "#fff", borderRadius: 7 };
  return (
    <Box
      style={{ inset: 8, borderRadius: 15, background: "#f3f5f8", overflow: "hidden" }}
    >
      <Box x={0} y={0} w={118} h={38} style={{ background: "#fff" }} />
      <Brand x={10} y={12} size={15} />
      <Label x={31} y={9} style={{ fontWeight: 540, fontSize: 15 }}>
        Sitebari
      </Label>
      <Box x={8} y={46} w={102} h={62} style={white} />
      <Label x={16} y={52} style={{ fontSize: 13, color: GREY }}>
        Sales today
      </Label>
      <Label x={16} y={72} style={{ fontWeight: 540, fontSize: 19 }}>
        ৳48,250
      </Label>
      <Box x={8} y={116} w={102} h={80} style={white} />
      <Bars x={15} y={126} w={9} gap={4} h={58} />
      <Box
        x={8}
        y={204}
        w={102}
        h={32}
        style={{
          borderRadius: 7,
          background: ORANGE,
          color: "#fff",
          font: `500 14px/32px ${BUTTON_FONT}`,
          textAlign: "center",
        }}
      >
        Add product
      </Box>
    </Box>
  );
}
