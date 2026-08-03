import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, ArrowRight, LogIn } from "lucide-react";
import Button from "../../../Components/UI/Button";

const MotionDiv = motion.div;

const SubmissionModal = ({ submission, onClose, onGoToLogin }) => {
  return (
    <AnimatePresence>
      {submission.status && (
        <MotionDiv
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/30 backdrop-blur-sm"
        >
          <MotionDiv
            initial={{ scale: 0.95, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 16 }}
            className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-xl text-center border border-gray-200"
          >
            {submission.status === "success" ? (
              <>
                <div className="w-14 h-14 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={28} />
                </div>
                <h3 className="text-xl font-bold mb-2">
                  Registration Successful!
                </h3>
                <p className="text-sm text-gray-500 mb-6">
                  Thank you for applying. We'll be in touch within 24 hours.
                </p>
              </>
            ) : (
              <>
                <div className="w-14 h-14 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <XCircle size={28} />
                </div>
                <h3 className="text-xl font-bold mb-2">
                  {submission.errorTitle || "Something Went Wrong"}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  {submission.errorMessage ||
                    "We could not complete your registration. Please try again."}
                </p>

                {/* Go to Login — only action on error */}
                <Button
                  type="button"
                  onClick={onGoToLogin}
                  className="w-full py-2.5 bg-gray-900 hover:bg-gray-700 text-white font-semibold rounded-xl transition-all text-sm flex items-center justify-center gap-2 mb-3"
                >
                  <LogIn size={15} />
                  Go to Login
                </Button>
              </>
            )}
            {/* Close button only shown on success */}
            {submission.status === "success" && (
              <Button
                type="button"
                onClick={onClose}
                className="w-full py-3 bg-[#E63946] hover:bg-[#D62839] text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 group"
              >
                Close
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Button>
            )}
          </MotionDiv>
        </MotionDiv>
      )}
    </AnimatePresence>
  );
};

export default SubmissionModal;

