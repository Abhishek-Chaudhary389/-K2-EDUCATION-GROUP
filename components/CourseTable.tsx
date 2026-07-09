// src/components/CourseTable.tsx
"use client";
import { motion } from "framer-motion";

interface Course {
  sNo: string | number;
  name: string;
  code?: string;
  fee: string;
  feeType: string;
  duration: string;
  eligibility: string;
}

interface CourseTableProps {
  title: string;
  courses: Course[];
}

export default function CourseTable({ title, courses }: CourseTableProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-k2-blue mb-2">CERTIFICATES AND DIPLOMAS</h2>
        <h3 className="text-2xl md:text-3xl font-extrabold text-k2-red">{title}</h3>
      </div>

      <div className="overflow-x-auto rounded-xl shadow-lg border border-gray-200">
        <table className="w-full text-left border-collapse bg-white">
          <thead>
            <tr className="bg-k2-lightBlue text-white">
              <th className="p-4 text-sm font-semibold">S.No</th>
              <th className="p-4 text-sm font-semibold">Course Name</th>
              {courses[0].code && <th className="p-4 text-sm font-semibold">Course Code</th>}
              <th className="p-4 text-sm font-semibold">Fee</th>
              <th className="p-4 text-sm font-semibold">Fee Type</th>
              <th className="p-4 text-sm font-semibold">Duration</th>
              <th className="p-4 text-sm font-semibold">Eligibility</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {courses.map((course, idx) => (
              <tr key={idx} className="hover:bg-blue-50 transition-colors">
                <td className="p-4 text-sm text-gray-700">{course.sNo}</td>
                <td className="p-4 text-sm font-medium text-k2-blue">{course.name}</td>
                {course.code && <td className="p-4 text-sm text-gray-700">{course.code}</td>}
                <td className="p-4 text-sm text-gray-700">{course.fee}</td>
                <td className="p-4 text-sm text-gray-700">{course.feeType}</td>
                <td className="p-4 text-sm text-gray-700">{course.duration}</td>
                <td className="p-4 text-sm text-gray-700">{course.eligibility}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-gray-500 italic text-center">
        * NOTE: These all are job oriented courses. Examination and Prospectus fees will be charged extra. Rupees. 650/- + 100/- per candidate.
      </p>
    </motion.div>
  );
}