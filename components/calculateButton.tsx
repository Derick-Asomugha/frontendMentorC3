import Image from "next/image";

export default function CalculateButton({onClick }: {onClick: () => void}) {
  return (
    <button
      onClick={onClick}
      type="button"
      className="w-80 flex justify-center items-center gap-2 bg-[#D7DA2F] text-blue-950 font-semibold py-3 rounded-full hover:bg-[#eff164] transition"
    >
      <Image
        src="/assets/images/icon-calculator.svg"
        alt="Calculate"
        width={20}
        height={20}
      />
      <span className="font-bold">Calculate Repayments</span>
    </button>
  );
}
