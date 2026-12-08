import ReportSection from "@/components/ReportSection";

export default function Dashboard() {
  return (
    <>
      <h1>Store dashboard</h1>
      <p>Today: 42 orders, 3 returns, 11 products running low on stock.</p>
      <div className="spacer">
        <p>Scroll down and open the sales report when you need it.</p>
      </div>
      <ReportSection />
    </>
  );
}
