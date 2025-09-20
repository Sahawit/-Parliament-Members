import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Member } from "../types/Member";
import { MemberSchema } from "../types/Member";

type Props = {
  onSubmit: (data: Member) => void;
  initialData?: Member;
};

export default function MemberForm({ onSubmit, initialData }: Props) {
  const { register, handleSubmit, formState: { errors } } = useForm<Member>({
    resolver: zodResolver(MemberSchema),
    defaultValues: initialData || {
      id: crypto.randomUUID(),
      title: "",
      firstName: "",
      lastName: "",
      photo: "",
      career: "",
      achievements: "",
      ministerPosition: "",
      ministry: "",
      party: "",
    },
  });

  return (
    <form 
      onSubmit={handleSubmit(onSubmit)} 
      className="bg-white shadow-lg rounded-xl p-6 md:p-8 space-y-6 max-w-4xl mx-auto"
    >
      {/* ชื่อ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {["title","firstName","lastName"].map((field, idx) => (
          <div key={idx}>
            <label className="block font-semibold text-gray-700 capitalize">
              {field === "title" ? "คำนำหน้า" : field === "firstName" ? "ชื่อ" : "นามสกุล"}
            </label>
            <input
              {...register(field as keyof Member)}
              className="mt-1 w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
            />
            {errors[field as keyof Member] && (
              <p className="text-red-500 text-sm mt-1">{errors[field as keyof Member]?.message}</p>
            )}
          </div>
        ))}
      </div>

      {/* รูปถ่าย */}
      <div>
        <label className="block font-semibold text-gray-700">รูปถ่าย (URL)</label>
        <input 
          {...register("photo")}
          className="mt-1 w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
        />
        {errors.photo && <p className="text-red-500 text-sm mt-1">{errors.photo.message}</p>}
      </div>

      {/* ประวัติ */}
      <div>
        <label className="block font-semibold text-gray-700">ประวัติการทำงาน</label>
        <textarea 
          {...register("career")}
          rows={3}
          className="mt-1 w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition resize-none"
        />
      </div>

      {/* ผลงาน */}
      <div>
        <label className="block font-semibold text-gray-700">ผลงานที่ผ่านมา</label>
        <textarea 
          {...register("achievements")}
          rows={3}
          className="mt-1 w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition resize-none"
        />
      </div>

      {/* ตำแหน่ง กระทรวง พรรค */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {["ministerPosition","ministry","party"].map((field, idx) => (
          <div key={idx}>
            <label className="block font-semibold text-gray-700">
              {field === "ministerPosition" ? "ตำแหน่งรัฐมนตรี" : field === "ministry" ? "กระทรวง" : "สังกัดพรรค"}
            </label>
            <input
              {...register(field as keyof Member)}
              className="mt-1 w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
            />
          </div>
        ))}
      </div>

      {/* ปุ่ม */}
      <button 
        type="submit" 
        className="w-full md:w-auto bg-blue-600 text-black px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 hover:scale-105 transition-transform duration-200"
      >
        บันทึก
      </button>
    </form>
  );
}
