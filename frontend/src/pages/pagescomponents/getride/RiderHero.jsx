import { motion } from "framer-motion";

const MotionDiv = motion.div;

const RiderHero = ({ t }) => {
  const stats = [
    { key: "activeRiders", number: "10,000+" },
    { key: "avgEarning", number: "Rs. 5k/hr" },
    { key: "instantPayout", number: "100%" },
    { key: "supportTeam", number: "24/7" },
  ];

  return (
    <section className="py-16 px-4 bg-gray-50 border-b border-gray-100">
      <div className="w-full max-w-5xl mx-auto text-center">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            {t("home.riderRegistration.hero.title")}
          </h1>
          <p className="text-base text-gray-500 max-w-2xl mx-auto mb-8 leading-relaxed">
            {t("home.riderRegistration.hero.description")}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-gray-200 px-4 py-4 text-center"
              >
                <div className="text-2xl font-bold text-[#E63946] mb-1">
                  {stat.number}
                </div>
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                  {t(`home.riderRegistration.hero.stats.${stat.key}`)}
                </div>
              </div>
            ))}
          </div>
        </MotionDiv>
      </div>
    </section>
  );
};

export default RiderHero;

