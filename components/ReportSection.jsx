"use client";

import { useState } from "react";
import SalesChart from "./SalesChart";

export default function ReportSection() {
  const [open, setOpen] = useState(false);

  return (
    <section>
      <button onClick={() => setOpen(!open)}>{open ? "Hide" : "Show"} sales report</button>
      {open && <SalesChart />}
    </section>
  );
}
