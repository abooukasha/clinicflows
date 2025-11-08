"use client";
import React from "react";
import { Wrapper } from "../components/layout/Wrapper";
import { Button } from "../components/common/Button";
// import { CardHead } from "../components/common/CardHead";
import { Title } from "@/components/common/Text";

const LandingPage: React.FC = () => {
  const handleBookAppointment = () => {
    console.log("Navigate to booking");
  };

  const handleStaffLogin = () => {
    console.log("Navigate to staff login");
  };

  return (
    // <Wrapper>
    //   <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 to-blue-50/30">
    //     <CardHead
    //       title="ClinicFlow"
    //       description="Seamless healthcare management"
    //       addon={
    //         <div className="space-y-8">
    //           {/* Features List */}
    //           <div className="space-y-6">
    //             <div className="flex items-start gap-4 p-3 rounded-lg hover:bg-slate-50/50 transition-colors">
    //               <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
    //                 <span className="text-emerald-600 text-sm">✓</span>
    //               </div>
    //               <div>
    //                 <h3 className="font-medium text-slate-900">
    //                   Digital Medical Forms
    //                 </h3>
    //                 <p className="text-sm text-slate-600 mt-1">
    //                   Complete paperwork digitally, reduce waiting time
    //                 </p>
    //               </div>
    //             </div>

    //             <div className="flex items-start gap-4 p-3 rounded-lg hover:bg-slate-50/50 transition-colors">
    //               <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
    //                 <span className="text-blue-600 text-sm">✓</span>
    //               </div>
    //               <div>
    //                 <h3 className="font-medium text-slate-900">
    //                   Real-time Queue Updates
    //                 </h3>
    //                 <p className="text-sm text-slate-600 mt-1">
    //                   Live wait times and appointment tracking
    //                 </p>
    //               </div>
    //             </div>

    //             <div className="flex items-start gap-4 p-3 rounded-lg hover:bg-slate-50/50 transition-colors">
    //               <div className="w-6 h-6 bg-violet-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
    //                 <span className="text-violet-600 text-sm">✓</span>
    //               </div>
    //               <div>
    //                 <h3 className="font-medium text-slate-900">
    //                   Secure & Compliant
    //                 </h3>
    //                 <p className="text-sm text-slate-600 mt-1">
    //                   HIPAA compliant data protection
    //                 </p>
    //               </div>
    //             </div>
    //           </div>

    //           {/* Action Buttons */}
    //           <div className="space-y-3">
    //             <Button
    //               onClick={handleBookAppointment}
    //               className="w-full py-3.5 text-base font-medium bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition-colors shadow-sm hover:shadow"
    //             >
    //               Book Appointment
    //             </Button>

    //             <Button
    //               onClick={handleStaffLogin}
    //               className="w-full py-3.5 text-base font-medium border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
    //             >
    //               Staff Login
    //             </Button>
    //           </div>

    //           {/* Trust Indicators */}
    //           <div className="text-xs text-slate-500 text-center pt-6 border-t border-slate-100">
    //             Trusted by healthcare professionals • Fully secure • Simple to
    //             use
    //           </div>
    //         </div>
    //       }
    //     />
    //   </div>
    // </Wrapper>
    <div>
      <Wrapper>
        <div className="flex justify-between mb-10">
          <Title className="text-amber-500 ">ClinicFlow</Title>
          <div className="flex gap-5">
            <Button kinds={"warning"}>Register</Button>
            <Button kinds={"warning"}>Register</Button>
          </div>
        </div>
        <div>
          <Title style={{ fontSize: "70px" }} className="text-amber-500  ">
            Streamline Your Healthcare{" "}
          </Title>
        </div>
      </Wrapper>
    </div>
  );
};

export default LandingPage;
