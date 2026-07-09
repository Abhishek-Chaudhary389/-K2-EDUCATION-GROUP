"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  PlayCircle,
  Rocket,
  FlaskConical,
  Users,
  CalendarDays,
  BadgeCheck,
} from "lucide-react";

export default function Hero() {
  const features = [
    {
      icon: FlaskConical,
      title: "Live Labs",
    },
    {
      icon: Users,
      title: "Placement Support",
    },
    {
      icon: CalendarDays,
      title: "Flexible Learning",
    },
    {
      icon: BadgeCheck,
      title: "Recognised Diplomas",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#070B2D] pt-32 pb-20 lg:pt-40">

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#7c3aed25,transparent_45%),radial-gradient(circle_at_bottom_right,#ec489925,transparent_35%)]" />

      {/* Small Grid */}
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:45px_45px]" />

      {/* Purple Glow */}
      <div className="absolute -top-52 left-0 h-[500px] w-[500px] rounded-full bg-purple-700/20 blur-[150px]" />

      {/* Pink Glow */}
      <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-pink-500/20 blur-[140px]" />

<div className="relative z-10 mx-auto max-w-7xl px-6">

  <div className="grid lg:grid-cols-2 gap-20 items-center">

    {/* ================= LEFT ================= */}

    <motion.div
      initial={{ opacity: 0, x: -60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-xl"
    >
      {/* Tag */}

      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-xl">
        <Rocket className="h-4 w-4 text-violet-400" />

        <span className="text-sm text-gray-300">
          Empowering Futures Since Day One
        </span>
      </div>

      {/* Heading */}

      <h1 className="mt-8 text-5xl lg:text-7xl font-bold leading-tight text-white">
        Build Skills.
        <br />
        Get Certified.
        <br />

        <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-orange-400 bg-clip-text text-transparent">
          Shape Your Future.
        </span>
      </h1>

      <div className="mt-5 h-1 w-56 rounded-full bg-gradient-to-r from-violet-500 via-pink-500 to-orange-400" />

      <p className="mt-8 max-w-xl text-lg leading-8 text-gray-300">
        Job-oriented certificates and diplomas in
        <span className="text-white">
          {" "}
          Paramedical, Computer & IT,
        </span>{" "}
        Electrical, Fire & Safety and Teacher Training — built for real career
        outcomes.
      </p>

      <div className="mt-10 flex flex-col sm:flex-row gap-4">
        <Link
          href="/courses"
          className="group inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-400 px-8 py-4 font-semibold text-white shadow-2xl transition hover:-translate-y-1"
        >
          Explore Courses

          <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
        </Link>

        <Link
          href="/about"
          className="inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-xl hover:bg-white/10"
        >
          <PlayCircle className="h-5 w-5" />

          About K2
        </Link>
      </div>
    </motion.div>

    {/* ================= RIGHT ================= */}

    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative flex justify-end"
    >
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.4 }}
        className="relative h-[620px] w-full max-w-[620px] overflow-hidden rounded-[30px] border border-white/10 shadow-[0_25px_80px_rgba(0,0,0,.45)]"
      >
        <Image
          src="https://ik.imagekit.io/p1zilg8a6/k21.jpg?updatedAt=1782720979959"
          alt="Students"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#070B2D]/20 via-transparent to-transparent" />
      </motion.div>

      {/* Floating Card 1 */}

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute -left-10 top-14"
      >
        <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/10 backdrop-blur-3xl px-6 py-5">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500">
            <BadgeCheck className="text-white" />
          </div>

          <div>
            <h3 className="text-4xl font-bold text-white">60+</h3>
            <p className="text-gray-300">Job Courses</p>
          </div>

        </div>
      </motion.div>

      {/* Floating Card 2 */}

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
        className="absolute -bottom-6 right-0"
      >
        <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/10 backdrop-blur-3xl px-6 py-5">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-orange-400">
            <Rocket className="text-white" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-white">Career Ready</h3>

            <p className="text-gray-300 text-sm">
              Industry Standard Training
            </p>
          </div>

        </div>
      </motion.div>

    </motion.div>

  </div>

</div>
          {/* ================= BOTTOM CONTENT ================= */}

          <div className="relative z-10 mx-auto max-w-7xl px-6 mt-14">
            <div className="grid lg:grid-cols-2 gap-10">

              {/* LEFT */}

              <div className="space-y-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {features.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="flex flex-col items-center text-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
                <Icon className="h-7 w-7 text-violet-400" />
              </div>
              <p className="text-sm text-gray-300">{item.title}</p>
            </div>
          );
        })}
      </div>

                {/* Google Rating */}

                <div className="flex flex-wrap items-center gap-10">
        <div>
          <p className="text-gray-400 text-sm mb-4">Trusted by 10,000+ students</p>
          <div className="flex -space-x-3">

                      {[
                        "https://ik.imagekit.io/p1zilg8a6/st2.avif",
                        "https://ik.imagekit.io/p1zilg8a6/st1.avif",
                        "https://ik.imagekit.io/p1zilg8a6/st3.avif",
                        "https://ik.imagekit.io/p1zilg8a6/st4.avif",
                      ].map((img, i) => (

                        <div
                          key={i}
                          className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-[#070B2D]"
                        >

                          <Image
                            src={img}
                            fill
                            alt=""
                            className="object-cover"
                          />

                        </div>

                      ))}

                      <div className="h-12 w-12 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white">

                        +

                      </div>

                    </div>

                  </div>

                  {/* Divider */}

                  <div className="hidden md:block h-12 w-px bg-white/10"></div>

                  {/* Rating */}

                  <div className="flex items-center gap-4">

                    <div className="text-5xl font-bold">

                      <span className="text-4xl font-bold text-[#EA4335]">G</span>

                    </div>

                    <div>

                      <div className="flex items-center gap-2">

                        <span className="text-white font-bold">

                          4.8/5

                        </span>

                        <span className="text-yellow-400">

                          ★★★★★

                        </span>

                      </div>

                      <p className="text-gray-400 text-sm">

                        Google Reviews

                      </p>

                    </div>

                  </div>

                </div>

              </div>

              {/* RIGHT STATS */}

              <div className="flex justify-end">

                  <div className="w-full max-w-[620px] rounded-[28px]
                   border border-white/10
                   bg-white/5
                   backdrop-blur-2xl
                   px-8 py-6
                   transition-all duration-500
                   hover:border-violet-500/30
                   hover:bg-white/10
                  hover:-translate-y-1">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

                    <div>

                      <h3 className="text-4xl font-bold text-emerald-400">

                        10K+

                      </h3>

                      <p className="text-gray-400 mt-2">

                        Students Trained

                      </p>

                    </div>

                    <div>

                      <h3 className="text-4xl font-bold text-violet-400">

                        60+

                      </h3>

                      <p className="text-gray-400 mt-2">

                        Job Courses

                      </p>

                    </div>

                    <div>

                      <h3 className="text-4xl font-bold text-orange-400">

                        98%

                      </h3>

                      <p className="text-gray-400 mt-2">

                        Placement Support

                      </p>

                    </div>

                    <div>

                      <h3 className="text-4xl font-bold text-pink-400">

                        15+

                      </h3>

                      <p className="text-gray-400 mt-2">

                        Years of Impact

                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>
          {/* ================= DECORATIONS ================= */}

          {/* Right Dots */}

          <div className="absolute top-40 right-8 hidden xl:grid grid-cols-6 gap-3 opacity-20">

            {Array.from({ length: 36 }).map((_, i) => (
              <span
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-violet-400"
              />
            ))}

          </div>

          {/* Left Blur */}

          <div className="absolute -left-44 top-1/2 h-[420px] w-[420px] rounded-full bg-violet-600/20 blur-[150px]" />

          {/* Bottom Blur */}

          <div className="absolute -bottom-52 right-0 h-[450px] w-[450px] rounded-full bg-pink-500/20 blur-[170px]" />

          {/* Noise Overlay */}

          <div className="pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-soft-light">

            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  "url('https://www.transparenttextures.com/patterns/asfalt-light.png')",
              }}
            />
          </div>
        
      </section>
  );
}