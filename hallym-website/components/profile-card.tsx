import { Button } from "@/components/ui/button"

interface ProfileCardProps {
  name: string
  studentId: string
  mileage: number
}

export default function ProfileCard({ name, studentId, mileage }: ProfileCardProps) {
  return (
    <div className="bg-[#377fcb] rounded-xl p-6 text-white max-w-[320px] w-full">
      <div className="flex items-center mb-4">
        <div className="relative mr-4">
          <div className="w-16 h-16 bg-[#d1d5db] rounded-full flex items-center justify-center text-[#6b7280] text-xs">
            <div className="text-center">
              <div>학림</div>
              <div>BeCome</div>
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-[#377fcb] rounded-full"></div>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-bold">
            {name} ({studentId})
          </h3>
        </div>
      </div>
      <Button className="w-full bg-white/20 hover:bg-white/30 border-none rounded-full py-3 px-4 text-white flex justify-between items-center mb-4">
        <span>마이페이지</span>
        <span>→</span>
      </Button>
      <div className="bg-white rounded-lg p-4 text-black">
        <div className="flex justify-between items-center">
          <span className="text-[#6b7280]">마일리지</span>
          <span className="font-bold text-[#377fcb]">{mileage}점</span>
        </div>
      </div>
    </div>
  )
}
