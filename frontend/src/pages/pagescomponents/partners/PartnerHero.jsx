import { motion } from "framer-motion";

const MotionDiv = motion.div;

const PartnerHero = () => {
  return (
    <section className="py-16 px-4 bg-gray-50 border-b border-gray-100">
      <div className="w-full max-w-5xl mx-auto text-center">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Grow Your Business With Our Platform
          </h1>
          <p className="text-base text-gray-500 max-w-2xl mx-auto mb-8 leading-relaxed">
            Join thousands of successful partners. Reach more customers, increase your revenue, and streamline your operations with our elite tools.
          </p>
        </MotionDiv>
      </div>
    </section>
  );
};

export default PartnerHero;
