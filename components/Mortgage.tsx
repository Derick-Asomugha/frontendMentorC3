import Image from "next/image";

export default function Mortgage({
  monthlyRepayment,
  totalRepayment,
}: {
  monthlyRepayment: number | null;
  totalRepayment: number | null;
}) {
  return (
    <div className="
      bg-[#122F3F] text-white 
      px-8 py-10 sm:p-8 md:p-10 
      w-full max-w-xl 
      flex flex-col space-y-6 
      rounded-none sm:rounded-xl lg:rounded-es-[150px] lg:rounded-tl-none 
      shadow-lg
    ">
      
      {monthlyRepayment === null ? (
        <div className="flex flex-col items-center text-center jus space-y-4 px-2 sm:px-0">
          
          {/* Responsive Image */}
          <div className="w-[180px] sm:w-[220px] md:w-[250px]">
            <Image
              src="/assets/images/illustration-empty.svg"
              alt="Mortgage Illustration"
              width={250}
              height={250}
              className="mx-auto w-full h-auto"
              priority
            />
          </div>

          <h2 className="text-lg sm:text-xl md:text-2xl font-bold">
            Results shown here
          </h2>

          <p className="text-gray-300 text-xs sm:text-sm md:text-base max-w-sm">
            Complete the form and click{" "}
            <span className="font-semibold">“Calculate repayments”</span> to see your results.
          </p>
        </div>
      ) : (
        <div className="flex flex-col space-y-6 sm:space-y-8">
          
          <h2 className="text-xl sm:text-2xl font-semibold uppercase tracking-wide">
            Your Results
          </h2>

          <p className="text-gray-300 text-xs sm:text-sm md:text-base mb-6 sm:mb-9 max-w-md">
            Your results are shown below based on the information you provided.
            To adjust the results, edit the form and click{" "}
            <span className="font-semibold">“Calculate repayments”</span> again.
          </p>

          <div className="
            rounded-lg  
            border-t-2 border-t-[#D7DA2F] 
            bg-[#0d2633] 
            p-4 sm:p-6 md:p-8 
            w-full flex flex-col gap-5
          ">
            
            {/* Monthly Repayment */}
            <div className="flex flex-col items-start text-left">
              <p className="text-gray-300 uppercase text-xs sm:text-sm md:text-base">
                Monthly Repayment
              </p>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#D7DA2F] mt-1 break-all">
                {monthlyRepayment.toLocaleString("en-GB", {
                  style: "currency",
                  currency: "GBP",
                })}
              </p>
            </div>

            <hr className="border-gray-600" />

            {/* Total Repayment */}
            <div className="flex flex-col items-start text-left">
              <p className="text-gray-300 uppercase text-xs sm:text-xs md:text-sm">
                Total Over the Term
              </p>
              <p className="text-lg sm:text-lg md:text-xl font-bold text-white mt-1 break-all">
                {totalRepayment?.toLocaleString("en-GB", {
                  style: "currency",
                  currency: "GBP",
                })}
              </p>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
