import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import {
  PartnerHero,
  PartnerForm,
  SubmissionModal,
} from "./pagescomponents/partners";

const PartnerRegistrationPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [submission, setSubmission] = useState({
    status: null,
    errorTitle: "",
    errorMessage: "",
  });

  const [formKey, setFormKey] = useState(0);

  const handleSuccess = () => {
    setSubmission({ status: "success", errorTitle: "", errorMessage: "" });
    setFormKey((k) => k + 1);
  };

  const handleError = (errorTitle, errorMessage) => {
    setSubmission({ status: "error", errorTitle, errorMessage });
  };

  const closeModal = () =>
    setSubmission({ status: null, errorTitle: "", errorMessage: "" });

  
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* ── SUCCESS / ERROR OVERLAY ── */}
      <SubmissionModal
        submission={submission}
        onClose={closeModal}
        onGoToLogin={() => navigate("/login")}
      />

      {/* ── HERO ── */}
      <PartnerHero />

      {/* ── REGISTRATION FORM ── */}
      <section id="registration-form" className="py-10 px-4 bg-gray-50">
        <div className="w-full max-w-5xl mx-auto">
          <p className="text-sm text-gray-400 mb-6">
            Fill out the details below and we'll be in touch within 24 hours. —{" "}
            <span className="font-medium text-gray-600">
              Start Your Journey
            </span>
          </p>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-10">
            <PartnerForm
              key={formKey}
              onSuccess={handleSuccess}
              onError={handleError}
              t={t}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default PartnerRegistrationPage;