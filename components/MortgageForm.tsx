"use client";

import CalculateButton from "./calculateButton";
import { useState } from "react";

export default function MortgageForm({
  setMonthlyRepayment,
  setTotalRepayment,
}: {
  setMonthlyRepayment: React.Dispatch<React.SetStateAction<number | null>>;
  setTotalRepayment: React.Dispatch<React.SetStateAction<number | null>>;
}) {

  const [mortgageAmount , setMortgageAmount] = useState("");
  const [mortgageTerm , setMortgageTerm] = useState("");
  const [interestRate , setInterestRate] = useState("");
  const [mortgageType, setMortgageType] = useState("");

  function clearForm() {
    setMortgageAmount("");
    setMortgageTerm("");
    setInterestRate("");
    setMortgageType("");
    setMonthlyRepayment(null);
    // setTotalRepayment(null);
  }

  const [errors, setErrors] = useState({
  mortgageAmount: false,
  mortgageTerm: false,
  interestRate: false,
  mortgageType: false,
});

  const formattedAmount = mortgageAmount ? Number(mortgageAmount).toLocaleString() : "";

  function calculateMortgage() {
    const principal = Number(mortgageAmount);
    const years = Number(mortgageTerm);
    const annualRate = Number(interestRate);

    const newErrors = {
    mortgageAmount: !principal,
    mortgageTerm: !years,
    interestRate: !annualRate,
    mortgageType: !mortgageType,
  };

  setErrors(newErrors);

  // Stop calculation if any field is invalid
  if (Object.values(newErrors).some((e) => e)) return;


    const monthlyRate = annualRate / 100 / 12;
    const totalMonths = years * 12;

    let monthlyPayment = 0;

    if (mortgageType === "repayment") {
      monthlyPayment =
        (principal *
          monthlyRate *
          Math.pow(1 + monthlyRate, totalMonths)) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);
    }

    if (mortgageType === "interest") {
      monthlyPayment = principal * monthlyRate;
    }

    const totalRepayment = monthlyPayment * totalMonths;

    setMonthlyRepayment(monthlyPayment);
    setTotalRepayment(totalRepayment);
  }

  return (
    <div className="bg-white p-8 rounded-xl w-full max-w-xl space-y-6">
      {/* ... form fields remain the same ... */}
      <div className="flex justify-between items-center mb-8">
         <h1 className="text-xl font-bold text-blue-950">Mortgage Calculator</h1>
         <button
          className="underline text-sm text-gray-500 hover:text-gray-700"
          onClick={clearForm}
          >
           Clear all
         </button>
      </div>
      <form className="space-y-6">

        {/* Mortgage Amount */}
        <div>
          <label htmlFor="amount" className="font-medium text-[#4D6E7E]">
            Mortgage Amount
          </label>
          <div className={`flex items-center mt-2 border rounded-lg overflow-hidden ${errors.mortgageAmount ? "border-red-600" : "border-[#4D6E7E] hover:border-[#D7DA2F]"}`}>
            <span className={`px-4 py-3 font-semibold text-blue-950 ${errors.mortgageAmount ? "bg-red-600 text-white" : "bg-[#E2F3FD] hover:bg-[#D7DA2F]"}`}>£</span>
            <input
                type="text"
                inputMode="numeric"
                value={formattedAmount}
                onChange={(e) => {
                  const raw = e.target.value.replace(/[^0-9]/g, "");
                  setMortgageAmount(raw);
                }}
                // placeholder="Enter amount"
                className="w-full px-4 py-3 outline-none text-blue-950 font-semibold"
              />
          </div>
          {errors.mortgageAmount && (<p className="text-red-600 text-sm mt-1">This field is required</p>)}
        </div>

        {/* Term + Rate */}
        <div className="flex gap-4">

          {/* Term */}
          <div className="w-1/2">
            <label htmlFor="term" className="font-medium text-[#4D6E7E]">
              Mortgage Term
            </label>
            <div className={`flex items-center border-[#4D6E7E] mt-2 border rounded-lg overflow-hidden ${errors.mortgageTerm ? "border-red-600" : ""}`}>
              <input
                type="text"
                inputMode="numeric"
                id="term"
                name="term"
                value={mortgageTerm}
                onChange={(e) => {
                    const value = e.target.value.replace(/[^0-9]/g, "");
                    setMortgageTerm(value);
                  }}
                // placeholder="Enter term"
                className="w-full px-4 py-3 outline-none text-blue-950 font-semibold"
              />
              <span className={`bg-[#E2F3FD] px-4 py-3 text-blue-950 font-semibold ${errors.mortgageTerm ? "bg-red-600 text-white" : "bg-[#E2F3FD]"}`}>years</span>
            </div>
            {errors.mortgageTerm && (<p className="text-red-600 text-sm mt-1">This field is required</p>)}
          </div>
          {/* bg-[#9ABED5] */}

          {/* Rate */}
          <div className="w-1/2">
            <label htmlFor="rate" className="font-medium text-[#4D6E7E]">
              Interest Rate
            </label>
            <div className={`flex items-center  mt-2 border rounded-lg overflow-hidden ${errors.interestRate ? "border-red-600" : "border-[#4D6E7E]"}`}>
              <input
                type="text"
                inputMode="numeric"
                id="rate"
                name="rate"
                value={interestRate}
                onChange={(e) => {
                    let value = e.target.value.replace(/[^0-9]/g, "");
                    value = value.slice(0, 3);

                    if (Number(value) >= 100) {
                      value = "100";
                    }
                  
                    setInterestRate(value);
                  }}

                // placeholder="Enter rate"
                className="w-full px-4 py-3 outline-none text-blue-950 font-semibold"
              />
              <span className={`px-4 py-3 font-semibold text-blue-950 ${errors.interestRate ? "bg-red-600 text-white" : "bg-[#E2F3FD]"}`}>%</span>
            </div>
            {errors.interestRate && (<p className="text-red-600 text-sm mt-1">This field is required</p>)}
          </div>

        </div>

        {/* Mortgage Type */}
        <div className="space-y-3">
          <label className="font-medium text-[#4D6E7E]">Mortgage Type</label>

          <div className="flex flex-col gap-3">
            {/* Repayment */}
            <label className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition  
              ${mortgageType === "repayment" ? "border-[#D7DA2F]  bg-[#ffffff]" : "border-blue-500"}`}>
              {/* Hidden radio input */}
    <input
      type="radio"
      name="mortgageType"
      value="repayment"
      checked={mortgageType === "repayment"}
      onChange={() => setMortgageType("repayment")}
      className="hidden peer"
    />

    {/* Custom circle */}
    <div className={`w-4 h-4 rounded-full border-2 border-blue-500 flex items-center justify-center
        peer-checked:bg-[#D7DA2F] peer-checked:border-[#D7DA2F] peer-checked:shadow-[inset_0_0_0_2px_white] transition`}>
    </div>
              <span className="text-blue-950">Repayment</span>
            </label>

            {/* Interest Only */}
            <label className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition 
              ${mortgageType === "interest" ? "border-[#D7DA2F] bg-[#ffffff]" : "border-blue-500"}`}>
              {/* Hidden radio input */}
             <input
               type="radio"
               name="mortgageType"
               value="interest"
               checked={mortgageType === "interest"}
               onChange={() => setMortgageType("interest")}
               className="hidden peer"
             />

    {/* Custom circle */}
    <div className={`w-4 h-4 rounded-full border-2 border-blue-500 flex items-center justify-center
        peer-checked:bg-[#D7DA2F] peer-checked:border-[#D7DA2F] peer-checked:shadow-[inset_0_0_0_2px_white] transition`}>
    </div>
              <span className="text-blue-950">Interest Only</span>
            </label>
          </div>
          {errors.mortgageType && (<p className="text-red-600 text-sm mt-1">This field is required</p>)}
        </div>
        <div className="flex justify-start items-center">
        <CalculateButton onClick={calculateMortgage} />
        </div>
      </form>
    </div>
  );
}
