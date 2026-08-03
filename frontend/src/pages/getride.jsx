import React, { useState } from "react";
import { useTranslation } from "react-i18next";

import {
  RiderHero,
  VehicleSelector,
  RiderBenefits,
  SubmissionModal,
  RiderForm,
} from "./pagescomponents/getride";

const RiderRegistrationPage = () => {
  const { t } = useTranslation();
  const [vehicleType, setVehicleType] = useState("E-Bike");
  const [submission, setSubmission] = useState({
    status: null,
    errorTitle: "",
    errorMessage: "",
  });
  const [retrySubmit, setRetrySubmit] = useState(null);

  const handleSuccess = () => {
    setSubmission({ status: "success", errorTitle: "", errorMessage: "" });
    setRetrySubmit(null);
  };

  const handleError = (errorTitle, errorMessage, retryFn) => {
    setSubmission({ status: "error", errorTitle, errorMessage });
    setRetrySubmit(() => retryFn);
  };

  const handleCloseModal = () => {
    setSubmission({ status: null, errorTitle: "", errorMessage: "" });
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* ── SUCCESS / ERROR OVERLAY ── */}
      <SubmissionModal
        submission={submission}
        onClose={handleCloseModal}
        onTryAgain={retrySubmit}
        t={t}
      />

      {/* ── HERO ── */}
      <RiderHero t={t} />

      {/* ── VEHICLE SELECTOR ── */}
      <VehicleSelector
        selectedVehicle={vehicleType}
        onSelect={setVehicleType}
        t={t}
      />

      {/* ── REGISTRATION FORM ── */}
      <RiderForm
        vehicleType={vehicleType}
        onSuccess={handleSuccess}
        onError={handleError}
        t={t}
      />

      {/* ── BENEFITS ── */}
      <RiderBenefits t={t} />
    </div>
  );
};

export default RiderRegistrationPage;