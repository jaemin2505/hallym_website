"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [studentId, setStudentId] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // 간단한 로그인 처리 (실제로는 서버 인증 필요)
    if (studentId && password) {
      localStorage.setItem("isLoggedIn", "true")
      localStorage.setItem("studentId", studentId)
      router.push("/")
    }
  }

  return (
    <div className="min-h-screen bg-[#f2f2f2] flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-[#377fcb] mb-2">SW중심대학사업단</h1>
          <p className="text-gray-600">로그인</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="studentId" className="block text-sm font-medium text-gray-700 mb-2">
              학번
            </label>
            <input
              type="text"
              id="studentId"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="w-full px-3 py-2 border border-[#dddddd] rounded-md focus:outline-none focus:ring-2 focus:ring-[#377fcb] focus:border-transparent"
              placeholder="학번을 입력하세요"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              비밀번호
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-[#dddddd] rounded-md focus:outline-none focus:ring-2 focus:ring-[#377fcb] focus:border-transparent"
              placeholder="비밀번호를 입력하세요"
              required
            />
          </div>

          <Button type="submit" className="w-full bg-[#377fcb] hover:bg-[#046dc6] text-white py-2 px-4 rounded-md">
            로그인
          </Button>
        </form>

        <div className="mt-6 text-center">
          <a href="#" className="text-sm text-[#377fcb] hover:underline">
            비밀번호를 잊으셨나요?
          </a>
        </div>
      </div>
    </div>
  )
}
