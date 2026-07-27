"use client";

import { motion, useInView, useSpring, useMotionValue, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import { BookOpen, Users, Heart, Star } from "lucide-react";

function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { damping: 25, stiffness: 80 });
  const display = useTransform(spring, (v) => `${Math.round(v).toLocaleString("fr-FR")}${suffix}`);

  useEffect(() => {
    if (inView) motionVal.set(target);
  }, [inView, target, motionVal]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

const stats = [
  {
    icon: BookOpen,
    value: 800,
    suffix: "+",
    label: "Kits scolaires distribués",
    sublabel: "Cahiers, stylos, calculatrices",
    color: "#1B2A8C",
    bg: "from-ofe-blue-muted to-blue-50",
    border: "#1B2A8C22",
    glow: "rgba(27,42,140,0.3)",
  },
  {
    icon: Users,
    value: 500,
    suffix: "+",
    label: "Familles accompagnées",
    sublabel: "À Douala et environs",
    color: "#E91E8C",
    bg: "from-ofe-pink-muted to-pink-50",
    border: "#E91E8C22",
    glow: "rgba(233,30,140,0.3)",
  },
  {
    icon: Heart,
    value: 1200,
    suffix: "+",
    label: "Enfants bénéficiaires",
    sublabel: "Éducation & alimentation",
    color: "#1B2A8C",
    bg: "from-ofe-blue-muted to-blue-50",
    border: "#1B2A8C22",
    glow: "rgba(27,42,140,0.3)",
  },
  {
    icon: Star,
    value: 5,
    suffix: " ans",
    label: "D'engagement terrain",
    sublabel: "En continu depuis 2019",
    color: "#E91E8C",
    bg: "from-ofe-pink-muted to-pink-50",
    border: "#E91E8C22",
    glow: "rgba(233,30,140,0.3)",
  },
];

export default function ImpactIndicators() {
  return (
    <section className="py-16 bg-white border-b border-gray-100 overflow-hidden">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{
                  y: -8,
                  boxShadow: `0 20px 40px ${stat.glow}, 0 0 0 1px ${stat.border}`,
                  transition: { duration: 0.25 },
                }}
                className={`relative flex flex-col items-center text-center p-6 rounded-2xl bg-gradient-to-b ${stat.bg} border border-gray-100 cursor-default overflow-hidden`}
              >
                {/* Background ring decoration */}
                <motion.div
                  className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-20"
                  style={{ background: stat.color }}
                  animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.25, 0.1] }}
                  transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                />

                {/* Icon */}
                <motion.div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-sm"
                  style={{ backgroundColor: `${stat.color}18` }}
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Icon className="w-7 h-7" style={{ color: stat.color }} />
                </motion.div>

                {/* Animated number */}
                <p className="text-3xl md:text-4xl font-extrabold leading-none mb-2" style={{ color: stat.color }}>
                  <AnimatedNumber target={stat.value} suffix={stat.suffix} />
                </p>

                <p className="font-bold text-ofe-blue-dark text-sm">{stat.label}</p>
                <p className="text-gray-400 text-xs mt-1">{stat.sublabel}</p>

                {/* Bottom shimmer line */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl"
                  style={{ background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)` }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.8 }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
