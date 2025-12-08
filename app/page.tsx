"use client"
import MortgageForm from "@/components/MortgageForm";
import Mortgage from "@/components/Mortgage";
import { useState } from "react";

export default function Home() {
  const [monthlyRepayment, setMonthlyRepayment] = useState<number | null>(null);
  const [totalRepayment, setTotalRepayment] = useState<number | null>(null);


  return (
    <main className="bg-[#E9F5FA] min-h-screen flex items-center justify-center p-0">
      <div className="rounded-xl bg-white">
        <div className="flex flex-col lg:flex-row w-full max-w-4xl">
          <MortgageForm setMonthlyRepayment={setMonthlyRepayment} setTotalRepayment={setTotalRepayment} />
          <Mortgage monthlyRepayment={monthlyRepayment} totalRepayment={totalRepayment} />
        </div>
      </div>
    </main>
  );
}
