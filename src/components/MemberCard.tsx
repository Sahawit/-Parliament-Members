import type { Member } from "../types/Member";

type Props = {
  member: Member;
  onEdit: () => void;
  onDelete: () => void;
};

export default function MemberCard({ member, onEdit, onDelete }: Props) {
  return (
    <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition-transform transform hover:-translate-y-2 hover:scale-105 duration-300">
      {/* รูป */}
      <div className="relative w-full h-56 md:h-64 lg:h-72">
        <img 
          src={member.photo} 
          alt={`${member.firstName} ${member.lastName}`} 
          className="w-full h-full object-cover"
        />
        {/* overlay ชื่อ */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
          <h2 className="text-white font-bold text-lg md:text-xl">
            {member.title} {member.firstName} {member.lastName}
          </h2>
        </div>
      </div>

      {/* เนื้อหา */}
      <div className="p-4 space-y-3">
        {member.career && <p className="text-gray-700 text-sm md:text-base"><strong>ประวัติ:</strong> {member.career}</p>}
        {member.achievements && <p className="text-gray-700 text-sm md:text-base"><strong>ผลงาน:</strong> {member.achievements}</p>}
        {(member.ministerPosition || member.ministry) && (
          <p className="text-gray-700 text-sm md:text-base"><strong>ตำแหน่ง:</strong> {member.ministerPosition} {member.ministry}</p>
        )}
        {member.party && <p className="text-gray-700 text-sm md:text-base"><strong>พรรค:</strong> {member.party}</p>}

        {/* ปุ่ม */}
        <div className="flex gap-3 mt-3">
          <button 
            onClick={onEdit} 
            className="flex-1 bg-yellow-400 text-white py-2 rounded-lg font-semibold hover:bg-yellow-500 hover:scale-105 transition-transform duration-200"
          >
            แก้ไข
          </button>
          <button 
            onClick={onDelete} 
            className="flex-1 bg-red-500 text-white py-2 rounded-lg font-semibold hover:bg-red-600 hover:scale-105 transition-transform duration-200"
          >
            ลบ
          </button>
        </div>
      </div>
    </div>
  );
}
