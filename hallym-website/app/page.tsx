"use client"
import { Circle, ChevronLeft, ChevronRight, Bell, Star, Check } from "lucide-react"
import type React from "react"

import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import ProfileCard from "@/components/profile-card"

const newsData = {
  공지사항: [
    {
      title: "2025-1학기 SW교과목 멘토링 결과보고서 제출안내",
      date: "2025-06-11",
      description: "2025학년도 1학기 SW교과목 멘토링 결과보고서를 제출해주시기 바랍니다.",
      deadline: "2025-06-20",
      applyLink: "https://sw.hallym.ac.kr/apply/mentoring",
    },
    {
      title: "[디지털 경진대회 예선 진출자 안내]",
      date: "2025-06-09",
      description: "2025 디지털 경진대회 예선에 진출하신 분들을 안내드립니다.",
      deadline: "2025-06-25",
      applyLink: "https://sw.hallym.ac.kr/apply/contest",
    },
    {
      title: "코딩스쿨 수료증 확인",
      date: "2025-06-08",
      description: "2025 코딩스쿨 수료증을 확인하시기 바랍니다.",
      deadline: "2025-06-15",
      applyLink: "https://sw.hallym.ac.kr/apply/codingschool",
    },
    {
      title: "[오픈소스 특강] 7월 오픈소스 특강(2건) 안내",
      date: "2025-06-05",
      description: "7월에 진행되는 오픈소스 특강 2건에 대해 안내드립니다.",
      deadline: "2025-06-30",
      applyLink: "https://sw.hallym.ac.kr/apply/opensource",
    },
    {
      title: "2025년 1학기 SW캡스톤디자인 경진대회 수상 발표",
      date: "2025-06-05",
      description: "2025년 1학기 SW캡스톤디자인 경진대회 수상자를 발표합니다.",
      deadline: null,
      applyLink: null,
    },
    {
      title: "웹개발 인턴쉽 모집",
      date: "2025-06-06",
      description: "웹개발 인턴쉽 참가자를 모집합니다.",
      deadline: "2025-06-20",
      applyLink: "https://sw.hallym.ac.kr/apply/internship",
    },
    {
      title: "2025학년도 디지털경진대회 참가팀 안내",
      date: "2025-06-02",
      description: "2025학년도 디지털경진대회 참가팀을 안내드립니다.",
      deadline: null,
      applyLink: null,
    },
    {
      title: "SW중심대학사업 설명회",
      date: "2025-06-14",
      description: "SW중심대학사업에 대한 설명회를 개최합니다.",
      deadline: "2025-06-13",
      applyLink: "https://sw.hallym.ac.kr/apply/swcenter",
    },
    {
      title: "AI-SW경진대회 공고",
      date: "2025-06-17",
      description: "AI-SW경진대회 참가자를 모집합니다.",
      deadline: "2025-07-01",
      applyLink: "https://sw.hallym.ac.kr/apply/ai-contest",
    },
    {
      title: "산학협 일정안내",
      date: "2025-06-25",
      description: "산학협력 관련 일정을 안내드립니다.",
      deadline: "2025-07-10",
      applyLink: "https://sw.hallym.ac.kr/apply/industry",
    },
    {
      title: "하계 워크샵",
      date: "2025-07-15",
      description: "하계 워크샵 참가자를 모집합니다.",
      deadline: "2025-07-05",
      applyLink: "https://sw.hallym.ac.kr/apply/workshop",
    },
    {
      title: "성과발표회",
      date: "2025-07-20",
      description: "성과발표회 일정을 안내드립니다.",
      deadline: "2025-07-15",
      applyLink: "https://sw.hallym.ac.kr/apply/results",
    },
  ],
  사업단: [
    {
      title: "2024 강원 ICT 이노베이션스퀘어 AI 해커톤 대회 최..",
      date: "2024-11-18",
      description: "2024 강원 ICT 이노베이션스퀘어 AI 해커톤 대회 최종 결과를 안내드립니다.",
      deadline: null,
      applyLink: null,
    },
    {
      title: "ETRI 주최 '인간이해 초점 맞춘 AI경진대회' 대상 ..",
      date: "2024-10-22",
      description: "ETRI 주최 '인간이해 초점 맞춘 AI경진대회' 대상 수상을 축하합니다.",
      deadline: null,
      applyLink: null,
    },
    {
      title: "한림대학교 『 2024년 SW중심대학사업 』 최종 선정",
      date: "2024-10-15",
      description: "한림대학교가 2024년 SW중심대학사업에 최종 선정되었습니다.",
      deadline: null,
      applyLink: null,
    },
    {
      title: "한림대 '2024 강원 SW 페스티벌' 수상",
      date: "2024-09-02",
      description: "한림대학교가 2024 강원 SW 페스티벌에서 수상하였습니다.",
      deadline: null,
      applyLink: null,
    },
    {
      title: "한림대 '2024 SW중심대학 디지털 경진대회' 수상",
      date: "2024-08-08",
      description: "한림대학교가 2024 SW중심대학 디지털 경진대회에서 수상하였습니다.",
      deadline: null,
      applyLink: null,
    },
    {
      title: "신규 프로그램 런칭",
      date: "2025-06-15",
      description: "새로운 프로그램을 런칭합니다.",
      deadline: "2025-06-30",
      applyLink: "https://sw.hallym.ac.kr/apply/newprogram",
    },
    {
      title: "성과발표회 개최",
      date: "2025-06-20",
      description: "성과발표회를 개최합니다.",
      deadline: "2025-06-18",
      applyLink: "https://sw.hallym.ac.kr/apply/results",
    },
    {
      title: "운영계획 발표",
      date: "2025-06-10",
      description: "운영계획을 발표합니다.",
      deadline: null,
      applyLink: null,
    },
    {
      title: "멘토링 프로그램",
      date: "2025-06-05",
      description: "멘토링 프로그램 참가자를 모집합니다.",
      deadline: "2025-06-15",
      applyLink: "https://sw.hallym.ac.kr/apply/mentoring",
    },
    {
      title: "사업단 회의",
      date: "2025-07-10",
      description: "사업단 회의 일정을 안내드립니다.",
      deadline: null,
      applyLink: null,
    },
    { title: "예산 계획", date: "2025-07-25", description: "예산 계획을 발표합니다.", deadline: null, applyLink: null },
  ],
  업무: [
    {
      title: "시스템 점검",
      date: "2025-06-25",
      description: "시스템 점검이 예정되어 있습니다.",
      deadline: null,
      applyLink: null,
    },
    {
      title: "월간 보고서",
      date: "2025-06-01",
      description: "월간 보고서 제출 기한입니다.",
      deadline: "2025-06-05",
      applyLink: "https://sw.hallym.ac.kr/apply/report",
    },
    {
      title: "프로세스 개선",
      date: "2025-06-10",
      description: "프로세스 개선 회의가 예정되어 있습니다.",
      deadline: null,
      applyLink: null,
    },
    {
      title: "업무 계획 수립",
      date: "2025-06-15",
      description: "업무 계획 수립 회의가 예정되어 있습니다.",
      deadline: null,
      applyLink: null,
    },
    {
      title: "분기별 평가",
      date: "2025-07-01",
      description: "분기별 평가가 예정되어 있습니다.",
      deadline: "2025-07-05",
      applyLink: "https://sw.hallym.ac.kr/apply/evaluation",
    },
  ],
  개인: [
    {
      title: "개인정보 교육",
      date: "2025-06-20",
      description: "개인정보 교육이 예정되어 있습니다.",
      deadline: "2025-06-19",
      applyLink: "https://sw.hallym.ac.kr/apply/privacy",
    },
    {
      title: "역량 강화",
      date: "2025-06-30",
      description: "역량 강화 프로그램이 예정되어 있습니다.",
      deadline: "2025-06-25",
      applyLink: "https://sw.hallym.ac.kr/apply/capability",
    },
    {
      title: "성과 평가",
      date: "2025-06-25",
      description: "성과 평가가 예정되어 있습니다.",
      deadline: null,
      applyLink: null,
    },
    {
      title: "개인 면담",
      date: "2025-07-05",
      description: "개인 면담이 예정되어 있습니다.",
      deadline: "2025-07-01",
      applyLink: "https://sw.hallym.ac.kr/apply/interview",
    },
  ],
  교육: [
    {
      title: "SW 기초 교육",
      date: "2025-06-01",
      description: "SW 기초 교육이 예정되어 있습니다.",
      deadline: "2025-05-30",
      applyLink: "https://sw.hallym.ac.kr/apply/basic",
    },
    {
      title: "AI/ML 심화",
      date: "2025-06-15",
      description: "AI/ML 심화 교육이 예정되어 있습니다.",
      deadline: "2025-06-10",
      applyLink: "https://sw.hallym.ac.kr/apply/aiml",
    },
    {
      title: "코딩 부트캠프",
      date: "2025-06-01",
      description: "코딩 부트캠프가 예정되어 있습니다.",
      deadline: "2025-05-25",
      applyLink: "https://sw.hallym.ac.kr/apply/bootcamp",
    },
    {
      title: "온라인 플랫폼",
      date: "2025-06-01",
      description: "온라인 플랫폼 교육이 예정되어 있습니다.",
      deadline: "2025-05-28",
      applyLink: "https://sw.hallym.ac.kr/apply/online",
    },
    {
      title: "여름 특강",
      date: "2025-07-08",
      description: "여름 특강이 예정되어 있습니다.",
      deadline: "2025-07-01",
      applyLink: "https://sw.hallym.ac.kr/apply/summer",
    },
    {
      title: "프로젝트 발표",
      date: "2025-07-22",
      description: "프로젝트 발표가 예정되어 있습니다.",
      deadline: "2025-07-15",
      applyLink: "https://sw.hallym.ac.kr/apply/project",
    },
  ],
}

const categoryColors = {
  공지사항: "bg-red-500",
  사업단: "bg-yellow-500",
  업무: "bg-blue-500",
  개인: "bg-green-500",
  교육: "bg-purple-500",
}

const categoryTextColors = {
  공지사항: "text-red-500",
  사업단: "text-yellow-600",
  업무: "text-blue-500",
  개인: "text-green-500",
  교육: "text-purple-500",
}

const monthNames = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"]

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("공지사항")
  const [checkedItems, setCheckedItems] = useState({
    공지사항: true,
    사업단: false,
    업무: false,
    개인: false,
    교육: false,
  })
  const [currentYear, setCurrentYear] = useState(2025)
  const [currentMonth, setCurrentMonth] = useState(6) // 6월
  const [currentDay, setCurrentDay] = useState(13) // 현재 날짜를 6월 13일로 설정
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [studentId, setStudentId] = useState("")

  const [personalEvents, setPersonalEvents] = useState<{
    [key: string]: Array<{ title: string; description?: string; date: string; isImportant?: boolean }>
  }>({})
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [showAddEventModal, setShowAddEventModal] = useState(false)
  const [eventTitle, setEventTitle] = useState("")
  const [eventDescription, setEventDescription] = useState("")
  const [eventImportant, setEventImportant] = useState(false)

  // 알림 관련 상태
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>("default")
  const [showOnlyImportant, setShowOnlyImportant] = useState(false)

  // 일정 상세 정보 모달 상태
  const [showEventDetailModal, setShowEventDetailModal] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<any>(null)

  // 관심 일정 및 신청 일정 상태
  const [interestedEvents, setInterestedEvents] = useState<string[]>([])
  const [appliedEvents, setAppliedEvents] = useState<string[]>([])
  const [eventImportance, setEventImportance] = useState<{ [key: string]: boolean }>({})

  const router = useRouter()

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true"
    const storedStudentId = localStorage.getItem("studentId") || ""
    const storedPersonalEvents = JSON.parse(localStorage.getItem("personalEvents") || "{}")
    const storedAppliedEvents = JSON.parse(localStorage.getItem("appliedEvents") || "[]")
    const storedEventImportance = JSON.parse(localStorage.getItem("eventImportance") || "{}")

    // 기존 관심 일정을 중요 일정으로 통합
    const storedInterestedEvents = JSON.parse(localStorage.getItem("interestedEvents") || "[]")
    if (storedInterestedEvents.length > 0) {
      const updatedEventImportance = { ...storedEventImportance }
      storedInterestedEvents.forEach((key) => {
        updatedEventImportance[key] = true
      })
      localStorage.setItem("eventImportance", JSON.stringify(updatedEventImportance))
      localStorage.removeItem("interestedEvents")
      setEventImportance(updatedEventImportance)
    } else {
      setEventImportance(storedEventImportance)
    }

    setIsLoggedIn(loggedIn)
    setStudentId(storedStudentId)
    setPersonalEvents(storedPersonalEvents)
    setAppliedEvents(storedAppliedEvents)

    // 로그아웃 시 개인 카테고리가 선택되어 있다면 공지사항으로 변경
    if (!loggedIn && selectedCategory === "개인") {
      setSelectedCategory("공지사항")
    }

    // 알림 권한 확인
    if (typeof window !== "undefined" && "Notification" in window) {
      setNotificationPermission(Notification.permission)
    }

    // 중요 일정 알림 체크
    if (loggedIn && notificationPermission === "granted") {
      checkImportantEvents()
      checkDeadlines()
    }
  }, [selectedCategory, notificationPermission])

  // 알림 권한 요청
  const requestNotificationPermission = async () => {
    if (typeof window !== "undefined" && "Notification" in window) {
      try {
        const permission = await Notification.requestPermission()
        setNotificationPermission(permission)

        if (permission === "granted") {
          // 환영 알림 표시
          new Notification("알림 설정 완료", {
            body: "이제 중요 일정에 대한 알림을 받을 수 있습니다.",
            icon: "/favicon.ico",
          })

          // 중요 일정 체크
          checkImportantEvents()
          checkDeadlines()
        }
      } catch (error) {
        console.error("알림 권한 요청 중 오류 발생:", error)
      }
    }
  }

  // 중요 일정 체크 및 알림
  const checkImportantEvents = () => {
    if (notificationPermission !== "granted" || !isLoggedIn) return

    const today = `${currentYear}-${currentMonth.toString().padStart(2, "0")}-${currentDay.toString().padStart(2, "0")}`

    // 오늘 날짜의 중요 일정 확인
    const todayEvents = personalEvents[today] || []
    const importantEvents = todayEvents.filter((event) => event.isImportant)

    // 중요 일정이 있으면 알림 표시
    importantEvents.forEach((event) => {
      new Notification("중요 일정 알림", {
        body: `${event.title}${event.description ? ` - ${event.description}` : ""}`,
        icon: "/favicon.ico",
      })
    })

    // 내일 날짜의 중요 일정도 확인하여 미리 알림
    const tomorrow = new Date(currentYear, currentMonth - 1, currentDay + 1)
    const tomorrowStr = `${tomorrow.getFullYear()}-${(tomorrow.getMonth() + 1).toString().padStart(2, "0")}-${tomorrow.getDate().toString().padStart(2, "0")}`

    const tomorrowEvents = personalEvents[tomorrowStr] || []
    const importantTomorrowEvents = tomorrowEvents.filter((event) => event.isImportant)

    // 내일의 중요 일정이 있으면 알림 표시
    importantTomorrowEvents.forEach((event) => {
      new Notification("내일 중요 일정 알림", {
        body: `내일: ${event.title}${event.description ? ` - ${event.description}` : ""}`,
        icon: "/favicon.ico",
      })
    })

    // 중요 표시된 일반 일정도 확인
    Object.keys(eventImportance).forEach((key) => {
      if (eventImportance[key]) {
        const [category, date, title] = key.split("|")
        if (date === today) {
          const event = findEventByTitleAndDate(category, title, date)
          if (event) {
            new Notification("중요 일정 알림", {
              body: `${event.title}${event.description ? ` - ${event.description}` : ""}`,
              icon: "/favicon.ico",
            })
          }
        } else if (date === tomorrowStr) {
          const event = findEventByTitleAndDate(category, title, date)
          if (event) {
            new Notification("내일 중요 일정 알림", {
              body: `내일: ${event.title}${event.description ? ` - ${event.description}` : ""}`,
              icon: "/favicon.ico",
            })
          }
        }
      }
    })
  }

  // 마감 기한 체크 및 알림
  const checkDeadlines = () => {
    if (notificationPermission !== "granted" || !isLoggedIn) return

    const today = new Date(currentYear, currentMonth - 1, currentDay)

    // 관심 일정 및 신청한 일정의 마감 기한 확인
    const allEvents = [...interestedEvents, ...appliedEvents]

    allEvents.forEach((eventKey) => {
      const [category, date, title] = eventKey.split("|")
      const event = findEventByTitleAndDate(category, title, date)

      if (event && event.deadline) {
        const deadlineDate = new Date(event.deadline)
        const timeDiff = deadlineDate.getTime() - today.getTime()
        const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24))

        // 마감 3일 전, 1일 전, 당일에 알림
        if (daysDiff === 3 || daysDiff === 1 || daysDiff === 0) {
          new Notification(`일정 마감 ${daysDiff === 0 ? "당일" : daysDiff + "일 전"} 알림`, {
            body: `${event.title} - 마감일: ${event.deadline}`,
            icon: "/favicon.ico",
          })
        }
      }
    })
  }

  // 제목과 날짜로 이벤트 찾기
  const findEventByTitleAndDate = (category: string, title: string, date: string) => {
    if (category === "개인") {
      const events = personalEvents[date] || []
      return events.find((event) => event.title === title)
    } else {
      const events = newsData[category as keyof typeof newsData] || []
      return events.find((event) => event.title === title && event.date === date)
    }
  }

  // 중요 일정 필터 토글
  const toggleImportantFilter = () => {
    setShowOnlyImportant(!showOnlyImportant)
  }

  const handleCheckboxChange = (category: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [category]: !prev[category as keyof typeof prev],
    }))
  }

  const handleNavClick = (category: string) => {
    setSelectedCategory(category)
  }

  const handleLoginClick = () => {
    if (isLoggedIn) {
      localStorage.removeItem("isLoggedIn")
      localStorage.removeItem("studentId")
      setIsLoggedIn(false)
      setStudentId("")

      // 중요 일정 필터 해제
      setShowOnlyImportant(false)
    } else {
      router.push("/login")
    }
  }

  // 이전 달로 이동
  const goToPreviousMonth = () => {
    if (currentMonth === 1) {
      setCurrentMonth(12)
      setCurrentYear(currentYear - 1)
    } else {
      setCurrentMonth(currentMonth - 1)
    }
  }

  // 다음 달로 이동
  const goToNextMonth = () => {
    if (currentMonth === 12) {
      setCurrentMonth(1)
      setCurrentYear(currentYear + 1)
    } else {
      setCurrentMonth(currentMonth + 1)
    }
  }

  const handleCalendarCellClick = (day: number, isCurrentMonth: boolean) => {
    // 현재 월의 날짜만 클릭 가능
    if (!isCurrentMonth) return

    const dateStr = `${currentYear}-${currentMonth.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`
    setSelectedDate(dateStr)

    // 로그인 상태인 경우에만 개인 일정 추가 모달 표시
    if (isLoggedIn) {
      // 선택된 날짜 표시
      const dateObj = new Date(currentYear, currentMonth - 1, day)
      const dateString = `${currentYear}년 ${currentMonth}월 ${day}일`
      setSelectedDate(dateStr)
      setShowAddEventModal(true)

      // 폼 리셋
      setEventTitle("")
      setEventDescription("")
      setEventImportant(false)
    }
  }

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault()

    if (!eventTitle.trim() || !selectedDate) return

    const eventData = {
      title: eventTitle.trim(),
      description: eventDescription.trim(),
      date: selectedDate,
      isImportant: eventImportant,
    }

    const updatedPersonalEvents = { ...personalEvents }
    if (!updatedPersonalEvents[selectedDate]) {
      updatedPersonalEvents[selectedDate] = []
    }
    updatedPersonalEvents[selectedDate].push(eventData)

    setPersonalEvents(updatedPersonalEvents)
    localStorage.setItem("personalEvents", JSON.stringify(updatedPersonalEvents))

    // 모달 닫기
    setShowAddEventModal(false)

    // 개인 카테고리가 체크되어 있지 않다면 체크
    if (!checkedItems.개인) {
      setCheckedItems((prev) => ({ ...prev, 개인: true }))
    }

    // 중요 일정으로 표시했고 알림 권한이 있으면 알림 표시
    if (eventImportant && notificationPermission === "granted") {
      new Notification("중요 일정 등록됨", {
        body: `${eventTitle}${eventDescription ? ` - ${eventDescription}` : ""}`,
        icon: "/favicon.ico",
      })
    }
  }

  // 일정 상세 정보 표시
  const showEventDetail = (e: React.MouseEvent, category: string, date: string, title: string) => {
    e.stopPropagation() // 셀 클릭 이벤트 전파 방지

    let event
    if (category === "개인") {
      const events = personalEvents[date] || []
      event = events.find((e) => e.title === title)
    } else {
      event = newsData[category as keyof typeof newsData].find((e) => e.title === title && e.date === date)
    }

    if (!event) return

    const eventKey = `${category}|${date}|${title}`
    const isImportant = category === "개인" ? event.isImportant : isEventImportant(category, date, title)
    const isInterested = isEventInterested(category, date, title)
    const isApplied = isEventApplied(category, date, title)

    setSelectedEvent({
      ...event,
      category,
      eventKey,
      isImportant,
      isInterested,
      isApplied,
    })

    setShowEventDetailModal(true)
  }

  // 일정이 중요 표시되었는지 확인
  const isEventImportant = (category: string, date: string, title: string) => {
    const key = `${category}|${date}|${title}`
    return eventImportance[key] === true
  }

  // 일정이 관심 표시되었는지 확인
  const isEventInterested = (category: string, date: string, title: string) => {
    const key = `${category}|${date}|${title}`
    return interestedEvents.includes(key)
  }

  // 일정이 신청되었는지 확인
  const isEventApplied = (category: string, date: string, title: string) => {
    const key = `${category}|${date}|${title}`
    return appliedEvents.includes(key)
  }

  // 일정 중요 표시 토글
  const toggleEventImportance = () => {
    if (!selectedEvent) return

    const { category, date, title } = selectedEvent
    const key = `${category}|${date}|${title}`

    if (category === "개인") {
      // 개인 일정인 경우 personalEvents 객체 직접 수정
      const events = [...(personalEvents[date] || [])]
      const eventIndex = events.findIndex((e) => e.title === title)

      if (eventIndex !== -1) {
        events[eventIndex] = {
          ...events[eventIndex],
          isImportant: !events[eventIndex].isImportant,
        }

        const updatedPersonalEvents = {
          ...personalEvents,
          [date]: events,
        }

        setPersonalEvents(updatedPersonalEvents)
        localStorage.setItem("personalEvents", JSON.stringify(updatedPersonalEvents))

        // 선택된 이벤트 상태 업데이트
        setSelectedEvent({
          ...selectedEvent,
          isImportant: !selectedEvent.isImportant,
        })
      }
    } else {
      // 일반 일정인 경우 eventImportance 객체 수정
      const updatedEventImportance = {
        ...eventImportance,
        [key]: !eventImportance[key],
      }

      setEventImportance(updatedEventImportance)
      localStorage.setItem("eventImportance", JSON.stringify(updatedEventImportance))

      // 선택된 이벤트 상태 업데이트
      setSelectedEvent({
        ...selectedEvent,
        isImportant: !selectedEvent.isImportant,
      })
    }
  }

  // 일정 관심 표시 토글
  const toggleEventInterested = () => {
    if (!selectedEvent) return

    const { category, date, title } = selectedEvent
    const key = `${category}|${date}|${title}`
    const index = interestedEvents.indexOf(key)

    let updatedInterestedEvents
    if (index === -1) {
      updatedInterestedEvents = [...interestedEvents, key]
    } else {
      updatedInterestedEvents = interestedEvents.filter((k) => k !== key)
    }

    setInterestedEvents(updatedInterestedEvents)
    localStorage.setItem("interestedEvents", JSON.stringify(updatedInterestedEvents))

    // 선택된 이벤트 상태 업데이트
    setSelectedEvent({
      ...selectedEvent,
      isInterested: index === -1,
    })
  }

  // 일정 신청 상태 토글
  const toggleEventApplied = () => {
    if (!selectedEvent) return

    const { category, date, title } = selectedEvent
    const key = `${category}|${date}|${title}`
    const index = appliedEvents.indexOf(key)

    let updatedAppliedEvents
    if (index === -1) {
      updatedAppliedEvents = [...appliedEvents, key]
    } else {
      updatedAppliedEvents = appliedEvents.filter((k) => k !== key)
    }

    setAppliedEvents(updatedAppliedEvents)
    localStorage.setItem("appliedEvents", JSON.stringify(updatedAppliedEvents))

    // 선택된 이벤트 상태 업데이트
    setSelectedEvent({
      ...selectedEvent,
      isApplied: index === -1,
    })
  }

  // 특정 날짜의 일정을 가져오는 함수
  const getEventsForDate = (day: number) => {
    const dateStr = `${currentYear}-${currentMonth.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`
    const events = []

    Object.entries(checkedItems).forEach(([category, isChecked]) => {
      if (isChecked) {
        if (category === "개인") {
          // 개인 일정 추가
          const personalEventsForDate = personalEvents[dateStr] || []

          // 중요 일정 필터가 활성화된 경우 중요 일정만 표시
          const filteredEvents = showOnlyImportant
            ? personalEventsForDate.filter((e) => e.isImportant)
            : personalEventsForDate

          events.push(
            ...filteredEvents.map((event) => ({
              ...event,
              category: "개인" as keyof typeof categoryColors,
            })),
          )
        } else if (newsData[category as keyof typeof newsData]) {
          // 기존 뉴스 데이터
          const categoryEvents = newsData[category as keyof typeof newsData].filter((item) => item.date === dateStr)

          // 중요 일정 필터가 활성화된 경우 중요 표시된 일정만 표시
          const filteredEvents = showOnlyImportant
            ? categoryEvents.filter((event) => isEventImportant(category, event.date, event.title))
            : categoryEvents

          events.push(
            ...filteredEvents.map((event) => ({
              ...event,
              category: category as keyof typeof categoryColors,
              isImportant: isEventImportant(category, event.date, event.title),
              isInterested: isEventInterested(category, event.date, event.title),
              isApplied: isEventApplied(category, event.date, event.title),
            })),
          )
        }
      }
    })

    return events
  }

  // 달력의 첫 번째 날이 무슨 요일인지 계산
  const getFirstDayOfMonth = () => {
    return new Date(currentYear, currentMonth - 1, 1).getDay()
  }

  // 해당 월의 총 일수 계산
  const getDaysInMonth = () => {
    return new Date(currentYear, currentMonth, 0).getDate()
  }

  // 이전 달의 총 일수 계산
  const getDaysInPreviousMonth = () => {
    return new Date(currentYear, currentMonth - 1, 0).getDate()
  }

  // 달력 셀 렌더링 함수
  const renderCalendarCell = (day: number, isCurrentMonth = true, isPreviousMonth = false) => {
    const events = isCurrentMonth ? getEventsForDate(day) : []

    // 현재 날짜 강조 표시
    const isToday = isCurrentMonth && day === currentDay && currentMonth === 6 && currentYear === 2025
    const todayClass = isToday ? "bg-blue-50 ring-2 ring-blue-500" : ""

    return (
      <td
        key={`${isPreviousMonth ? "prev" : isCurrentMonth ? "curr" : "next"}-${day}`}
        className={`border border-[#dddddd] text-left p-2 align-top relative ${
          isCurrentMonth ? "cursor-pointer hover:bg-blue-50 transition-colors" : ""
        } ${todayClass}`}
        style={{ height: "96px" }}
        onClick={() => isCurrentMonth && handleCalendarCellClick(day, isCurrentMonth)}
      >
        <div className={`text-sm mb-1 font-medium ${!isCurrentMonth ? "text-[#888888]" : ""}`}>{day}</div>
        {events.length > 0 && (
          <div className="space-y-1 h-[calc(100%-24px)] overflow-hidden">
            {events.slice(0, 3).map((event, index) => {
              if (event.category === "개인") {
                return (
                  <div
                    key={index}
                    className={`${event.isImportant ? "bg-amber-50 border-l-2 border-amber-500" : "bg-green-50 border-l-2 border-green-500"} px-1 py-0.5 text-xs truncate`}
                    title={`${event.title}${event.description ? " - " + event.description : ""}`}
                    onClick={(e) => showEventDetail(e, event.category, event.date, event.title)}
                  >
                    {event.isImportant && <Star className="inline-block w-3 h-3 mr-1 text-amber-500" />}
                    <span className={event.isImportant ? "text-amber-700" : "text-green-700"}>{event.title}</span>
                    {/* 중요 일정이고 마감일이 있는 경우 마감일 표시 */}
                    {event.isImportant && event.deadline && (
                      <span className="text-xs text-gray-500 ml-1">
                        (~{new Date(event.deadline).getMonth() + 1}/{new Date(event.deadline).getDate()})
                      </span>
                    )}
                  </div>
                )
              } else {
                const color = categoryColors[event.category]
                return (
                  <div
                    key={index}
                    className={`flex items-center gap-1 group p-0.5 rounded ${
                      event.isImportant ? "bg-amber-50" : ""
                    } ${event.isInterested ? "bg-pink-50" : ""} ${event.isApplied ? "bg-emerald-50" : ""}`}
                    title={event.title}
                    onClick={(e) => showEventDetail(e, event.category, event.date, event.title)}
                  >
                    <div className={`w-2 h-2 rounded-full ${color} flex-shrink-0`} />
                    <span className={`text-xs ${categoryTextColors[event.category]} font-medium truncate`}>
                      {event.isImportant && <Star className="inline-block w-3 h-3 mr-0.5 text-amber-500" />}
                      {event.isApplied && <Check className="inline-block w-3 h-3 mr-0.5 text-emerald-500" />}
                      {event.title}
                      {/* 중요 일정이고 마감일이 있는 경우 마감일 표시 */}
                      {event.isImportant && event.deadline && (
                        <span className="text-xs text-gray-500 ml-1">
                          (~{new Date(event.deadline).getMonth() + 1}/{new Date(event.deadline).getDate()})
                        </span>
                      )}
                    </span>
                  </div>
                )
              }
            })}
            {events.length > 3 && <div className="text-xs text-gray-500">+{events.length - 3}개 더</div>}
          </div>
        )}
      </td>
    )
  }

  // 달력 생성
  const generateCalendar = () => {
    const firstDay = getFirstDayOfMonth()
    const daysInMonth = getDaysInMonth()
    const daysInPrevMonth = getDaysInPreviousMonth()
    const weeks = []
    let currentWeek = []

    // 이전 달의 마지막 날들
    for (let i = firstDay - 1; i >= 0; i--) {
      currentWeek.push(renderCalendarCell(daysInPrevMonth - i, false, true))
    }

    // 현재 달의 날들
    for (let day = 1; day <= daysInMonth; day++) {
      if (currentWeek.length === 7) {
        weeks.push(<tr key={weeks.length}>{currentWeek}</tr>)
        currentWeek = []
      }
      currentWeek.push(renderCalendarCell(day, true))
    }

    // 다음 달의 첫 날들
    let nextMonthDay = 1
    while (currentWeek.length < 7) {
      currentWeek.push(renderCalendarCell(nextMonthDay, false))
      nextMonthDay++
    }
    weeks.push(<tr key={weeks.length}>{currentWeek}</tr>)

    return weeks
  }

  // 뉴스 목록 가져오기 (중요 일정 필터링 추가)
  const getNewsList = () => {
    if (selectedCategory === "개인") {
      // 개인 일정 표시
      let events = Object.entries(personalEvents).flatMap(([date, events]) =>
        events.map((event) => ({
          ...event,
          displayTitle: event.title,
          date: date,
        })),
      )

      // 중요 일정 필터가 활성화된 경우 중요 일정만 표시
      if (showOnlyImportant) {
        events = events.filter((event) => event.isImportant)
      }

      // 날짜순 정렬 (오래된 날짜가 위로)
      return events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).slice(0, 5)
    } else {
      // 기존 뉴스 데이터 (오래된 날짜순으로 정렬)
      const categoryNews = [...newsData[selectedCategory as keyof typeof newsData]]

      // 중요 일정 필터가 활성화된 경우 중요 표시된 일정만 표시
      const filteredNews = showOnlyImportant
        ? categoryNews.filter((event) => isEventImportant(selectedCategory, event.date, event.title))
        : categoryNews

      return filteredNews
        .map((event) => ({
          ...event,
          isImportant: isEventImportant(selectedCategory, event.date, event.title),
          isInterested: isEventInterested(selectedCategory, event.date, event.title),
          isApplied: isEventApplied(selectedCategory, event.date, event.title),
        }))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .slice(0, 5)
    }
  }

  return (
    <div className="min-h-screen bg-[#f2f2f2]">
      {/* Header */}
      <header className="bg-white border-b border-[#dddddd] px-4 py-2 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <div className="font-bold">HALLYM UNIV</div>
          <div className="text-sm">한림대학교</div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="text-sm">사이트맵</div>
          <Button onClick={handleLoginClick} className="bg-[#377fcb] hover:bg-[#046dc6] text-white text-sm h-8 px-3">
            {isLoggedIn ? "로그아웃" : "로그인"}
          </Button>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-[#dddddd] px-4 py-3">
        <ul className="flex justify-center space-x-12 text-sm">
          <li>사업단소개</li>
          <li>SW정공</li>
          <li>SW기초</li>
          <li>SW융합</li>
          <li>SW전략협력</li>
          <li>SW기획예산</li>
          <li>커뮤니티</li>
        </ul>
      </nav>

      {/* Hero Banner with Profile Card */}
      <div className="relative">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/placeholder.svg?height=300&width=1200')`,
          }}
        />

        {/* Blue Overlay for transparency */}
        <div className="absolute inset-0 bg-[#377fcb] bg-opacity-80"></div>

        {/* Content */}
        <div className="relative z-10 py-16">
          <div className="max-w-4xl mx-auto px-4 flex flex-wrap md:flex-nowrap gap-6 items-center">
            {/* Left side - Hero content */}
            <div className="flex-1 relative min-w-[300px]">
              <div className="text-white text-center md:text-left py-8">
                <p className="text-lg">SW 인재양성 사업단과 함께하세요</p>
                <h1 className="text-3xl font-bold mt-2 text-white">SW중심대학사업단</h1>
              </div>

              {/* Dots Navigation */}
              <div className="flex justify-center md:justify-start space-x-1 mt-4">
                <div className="w-2 h-2 rounded-full bg-white opacity-50"></div>
                <div className="w-2 h-2 rounded-full bg-white opacity-50"></div>
                <div className="w-2 h-2 rounded-full bg-white"></div>
                <div className="w-2 h-2 rounded-full bg-white opacity-50"></div>
              </div>
            </div>

            {/* Right side - Profile Card (only when logged in) */}
            {isLoggedIn && (
              <div className="w-full md:w-auto">
                <ProfileCard name="강성진" studentId={studentId || "20205103"} mileage={100} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Icon Navigation */}
      <div className="bg-[#377fcb] py-6 px-4">
        <div className="max-w-4xl mx-auto flex justify-between">
          <div className="flex flex-col items-center text-white">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <Circle className="w-6 h-6" />
            </div>
            <span className="mt-2 text-sm">캡스톤 디자인</span>
          </div>
          <div className="flex flex-col items-center text-white">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <Circle className="w-6 h-6" />
            </div>
            <span className="mt-2 text-sm">산학협력프로젝트</span>
          </div>
          <div className="flex flex-col items-center text-white">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <Circle className="w-6 h-6" />
            </div>
            <span className="mt-2 text-sm">온라인 신청</span>
          </div>
          <div className="flex flex-col items-center text-white">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <Circle className="w-6 h-6" />
            </div>
            <span className="mt-2 text-sm">취업 및 인턴쉽</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto py-8 px-4">
        {/* 알림 설정 및 중요 일정 필터 버튼 */}
        {isLoggedIn && (
          <div className="flex justify-end gap-3 mb-4">
            {notificationPermission === "default" && (
              <Button
                onClick={requestNotificationPermission}
                className="bg-blue-500 hover:bg-blue-600 text-white"
                size="sm"
              >
                <Bell className="w-4 h-4 mr-2" />
                알림 권한 허용
              </Button>
            )}
            <Button
              onClick={toggleImportantFilter}
              className={`${showOnlyImportant ? "bg-amber-500 hover:bg-amber-600" : "bg-gray-500 hover:bg-gray-600"} text-white`}
              size="sm"
            >
              <Star className="w-4 h-4 mr-2" />
              {showOnlyImportant ? "모든 일정 보기" : "중요 일정만 보기"}
            </Button>
          </div>
        )}

        {/* Left Side - Calendar */}
        <div className="w-full">
          {/* Checkbox Section - 달력 위로 이동 */}
          <div className="bg-white border border-[#dddddd] border-b-0 px-6 py-4">
            <div className="flex flex-wrap gap-6 justify-center">
              <div className="flex items-center group cursor-pointer" onClick={() => handleCheckboxChange("공지사항")}>
                <div className="relative">
                  <input
                    type="checkbox"
                    id="check1"
                    className="sr-only"
                    checked={checkedItems.공지사항}
                    onChange={() => handleCheckboxChange("공지사항")}
                  />
                  <div
                    className={`w-5 h-5 rounded border-2 transition-all duration-200 ${
                      checkedItems.공지사항
                        ? "bg-red-500 border-red-500 shadow-md"
                        : "bg-white border-gray-300 group-hover:border-red-500"
                    }`}
                  >
                    {checkedItems.공지사항 && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-sm"></div>
                      </div>
                    )}
                  </div>
                </div>
                <label
                  htmlFor="check1"
                  className={`ml-3 text-sm cursor-pointer transition-colors duration-200 ${
                    checkedItems.공지사항 ? "text-red-500 font-medium" : "text-gray-700 group-hover:text-red-500"
                  }`}
                >
                  공지사항
                </label>
              </div>

              <div className="flex items-center group cursor-pointer" onClick={() => handleCheckboxChange("사업단")}>
                <div className="relative">
                  <input
                    type="checkbox"
                    id="check2"
                    className="sr-only"
                    checked={checkedItems.사업단}
                    onChange={() => handleCheckboxChange("사업단")}
                  />
                  <div
                    className={`w-5 h-5 rounded border-2 transition-all duration-200 ${
                      checkedItems.사업단
                        ? "bg-yellow-500 border-yellow-500 shadow-md"
                        : "bg-white border-gray-300 group-hover:border-yellow-500"
                    }`}
                  >
                    {checkedItems.사업단 && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-sm"></div>
                      </div>
                    )}
                  </div>
                </div>
                <label
                  htmlFor="check2"
                  className={`ml-3 text-sm cursor-pointer transition-colors duration-200 ${
                    checkedItems.사업단 ? "text-yellow-600 font-medium" : "text-gray-700 group-hover:text-yellow-600"
                  }`}
                >
                  사업단
                </label>
              </div>

              <div className="flex items-center group cursor-pointer" onClick={() => handleCheckboxChange("업무")}>
                <div className="relative">
                  <input
                    type="checkbox"
                    id="check3"
                    className="sr-only"
                    checked={checkedItems.업무}
                    onChange={() => handleCheckboxChange("업무")}
                  />
                  <div
                    className={`w-5 h-5 rounded border-2 transition-all duration-200 ${
                      checkedItems.업무
                        ? "bg-blue-500 border-blue-500 shadow-md"
                        : "bg-white border-gray-300 group-hover:border-blue-500"
                    }`}
                  >
                    {checkedItems.업무 && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-sm"></div>
                      </div>
                    )}
                  </div>
                </div>
                <label
                  htmlFor="check3"
                  className={`ml-3 text-sm cursor-pointer transition-colors duration-200 ${
                    checkedItems.업무 ? "text-blue-500 font-medium" : "text-gray-700 group-hover:text-blue-500"
                  }`}
                >
                  업무
                </label>
              </div>

              <div className="flex items-center group cursor-pointer" onClick={() => handleCheckboxChange("교육")}>
                <div className="relative">
                  <input
                    type="checkbox"
                    id="check4"
                    className="sr-only"
                    checked={checkedItems.교육}
                    onChange={() => handleCheckboxChange("교육")}
                  />
                  <div
                    className={`w-5 h-5 rounded border-2 transition-all duration-200 ${
                      checkedItems.교육
                        ? "bg-purple-500 border-purple-500 shadow-md"
                        : "bg-white border-gray-300 group-hover:border-purple-500"
                    }`}
                  >
                    {checkedItems.교육 && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-sm"></div>
                      </div>
                    )}
                  </div>
                </div>
                <label
                  htmlFor="check4"
                  className={`ml-3 text-sm cursor-pointer transition-colors duration-200 ${
                    checkedItems.교육 ? "text-purple-500 font-medium" : "text-gray-700 group-hover:text-purple-500"
                  }`}
                >
                  교육
                </label>
              </div>

              {isLoggedIn && (
                <div className="flex items-center group cursor-pointer" onClick={() => handleCheckboxChange("개인")}>
                  <div className="relative">
                    <input
                      type="checkbox"
                      id="check4"
                      className="sr-only"
                      checked={checkedItems.개인}
                      onChange={() => handleCheckboxChange("개인")}
                    />
                    <div
                      className={`w-5 h-5 rounded border-2 transition-all duration-200 ${
                        checkedItems.개인
                          ? "bg-green-500 border-green-500 shadow-md"
                          : "bg-white border-gray-300 group-hover:border-green-500"
                      }`}
                    >
                      {checkedItems.개인 && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-sm"></div>
                        </div>
                      )}
                    </div>
                  </div>
                  <label
                    htmlFor="check4"
                    className={`ml-3 text-sm cursor-pointer transition-colors duration-200 ${
                      checkedItems.개인 ? "text-green-500 font-medium" : "text-gray-700 group-hover:text-green-500"
                    }`}
                  >
                    개인
                  </label>
                </div>
              )}
            </div>
          </div>

          {/* Calendar */}
          <div className="bg-white border border-[#dddddd] overflow-x-auto">
            {/* Calendar Header with Navigation */}
            <div className="flex items-center justify-between py-4 px-4 font-bold border-b border-[#dddddd]">
              <Button variant="ghost" size="sm" onClick={goToPreviousMonth} className="hover:bg-gray-100">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <div className="text-center">
                {currentYear}년 {monthNames[currentMonth - 1]}
              </div>
              <Button variant="ghost" size="sm" onClick={goToNextMonth} className="hover:bg-gray-100">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            <div className="min-w-full">
              <table className="w-full border-collapse table-fixed">
                <thead>
                  <tr className="text-center text-sm">
                    <th className="py-2 border-t border-b border-[#dddddd] text-[#ff0000] w-[14.28%]">일요일</th>
                    <th className="py-2 border-t border-b border-[#dddddd] w-[14.28%]">월요일</th>
                    <th className="py-2 border-t border-b border-[#dddddd] w-[14.28%]">화요일</th>
                    <th className="py-2 border-t border-b border-[#dddddd] w-[14.28%]">수요일</th>
                    <th className="py-2 border-t border-b border-[#dddddd] w-[14.28%]">목요일</th>
                    <th className="py-2 border-t border-b border-[#dddddd] w-[14.28%]">금요일</th>
                    <th className="py-2 border-t border-b border-[#dddddd] w-[14.28%]">토요일</th>
                  </tr>
                </thead>
                <tbody>{generateCalendar()}</tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer Navigation - 순서 변경: 교육과 개인 위치 변경 */}
        <div className="mt-4 flex text-center text-sm">
          <button
            className={`flex-1 py-2 ${selectedCategory === "공지사항" ? "bg-white text-black" : "bg-[#616161] text-white"}`}
            onClick={() => handleNavClick("공지사항")}
          >
            공지사항
          </button>
          <button
            className={`flex-1 py-2 ${selectedCategory === "사업단" ? "bg-white text-black" : "bg-[#616161] text-white"}`}
            onClick={() => handleNavClick("사업단")}
          >
            사업단소식
          </button>
          <button
            className={`flex-1 py-2 ${selectedCategory === "업무" ? "bg-white text-black" : "bg-[#616161] text-white"}`}
            onClick={() => handleNavClick("업무")}
          >
            업무
          </button>
          <button
            className={`flex-1 py-2 ${selectedCategory === "교육" ? "bg-white text-black" : "bg-[#616161] text-white"}`}
            onClick={() => handleNavClick("교육")}
          >
            교육
          </button>
          {isLoggedIn && (
            <button
              className={`flex-1 py-2 ${selectedCategory === "개인" ? "bg-white text-black" : "bg-[#616161] text-white"}`}
              onClick={() => handleNavClick("개인")}
            >
              개인
            </button>
          )}
        </div>

        {/* News List - 중요 일정 필터링 추가 */}
        <div className="mt-6">
          {getNewsList().length > 0
            ? getNewsList().map((item, index) => (
                <div
                  key={index}
                  className={`flex py-3 border-b border-[#dddddd] cursor-pointer hover:bg-gray-50 ${
                    item.isImportant ? "bg-amber-50" : ""
                  } ${item.isInterested ? "bg-pink-50" : ""} ${item.isApplied ? "bg-emerald-50" : ""}`}
                  onClick={(e) => showEventDetail(e, selectedCategory, item.date, item.title)}
                >
                  <div className="flex-1 truncate" title={item.description || ""}>
                    {item.isImportant && <Star className="inline-block w-4 h-4 mr-1 text-amber-500" />}
                    {item.isApplied && <Check className="inline-block w-4 h-4 mr-1 text-emerald-500" />}
                    {item.title}
                    {item.description && <div className="text-sm text-gray-600 mt-1 truncate">{item.description}</div>}
                  </div>
                  <div className="w-24 text-sm text-[#888888]">{item.date}</div>
                </div>
              ))
            : selectedCategory === "개인" && (
                <div className="py-6 text-center text-gray-500">
                  {showOnlyImportant ? "중요 일정이 없습니다." : "등록된 일정이 없습니다."}
                </div>
              )}
        </div>

        {/* Footer Bar */}
        <div className="mt-8 h-8 bg-[#616161]"></div>
      </div>

      {/* 개인 일정 추가 모달 - 중요 일정 체크박스 추가 */}
      {showAddEventModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-lg w-96 relative">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[#377fcb] mb-2">개인 일정 추가</h2>
              <p className="text-gray-600">
                {selectedDate &&
                  new Date(selectedDate + "T00:00:00").toLocaleDateString("ko-KR", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
              </p>
            </div>

            <form onSubmit={handleAddEvent} className="space-y-6">
              <div>
                <label htmlFor="eventTitle" className="block text-sm font-medium text-gray-700 mb-2">
                  일정 제목
                </label>
                <input
                  type="text"
                  id="eventTitle"
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-[#dddddd] rounded-md focus:outline-none focus:ring-2 focus:ring-[#377fcb] focus:border-transparent"
                  placeholder="일정 제목을 입력하세요"
                  required
                />
              </div>

              <div>
                <label htmlFor="eventDescription" className="block text-sm font-medium text-gray-700 mb-2">
                  설명 (선택사항)
                </label>
                <textarea
                  id="eventDescription"
                  value={eventDescription}
                  onChange={(e) => setEventDescription(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-[#dddddd] rounded-md focus:outline-none focus:ring-2 focus:ring-[#377fcb] focus:border-transparent resize-none"
                  placeholder="일정 설명을 입력하세요"
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="eventImportant"
                  checked={eventImportant}
                  onChange={(e) => setEventImportant(e.target.checked)}
                  className="h-4 w-4 text-amber-500 focus:ring-amber-500 border-gray-300 rounded"
                />
                <label htmlFor="eventImportant" className="ml-2 block text-sm text-gray-700">
                  중요 일정으로 표시
                </label>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddEventModal(false)}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-md transition-colors"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#377fcb] hover:bg-[#046dc6] text-white py-2 px-4 rounded-md transition-colors"
                >
                  추가
                </button>
              </div>
            </form>

            <button
              onClick={() => setShowAddEventModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* 일정 상세 정보 모달 */}
      {showEventDetailModal && selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in duration-300">
            <div className="relative">
              <div
                className={`absolute inset-0 ${
                  selectedEvent.category === "공지사항"
                    ? "bg-gradient-to-br from-red-500 to-red-700"
                    : selectedEvent.category === "사업단"
                      ? "bg-gradient-to-br from-yellow-500 to-yellow-700"
                      : selectedEvent.category === "업무"
                        ? "bg-gradient-to-br from-blue-500 to-blue-700"
                        : selectedEvent.category === "개인"
                          ? "bg-gradient-to-br from-green-500 to-green-700"
                          : "bg-gradient-to-br from-purple-500 to-purple-700"
                }`}
              ></div>
              <div className="relative p-8 text-left">
                <h2 className="text-2xl font-bold text-white mb-2">{selectedEvent.title}</h2>
                <p className="text-white/90 text-sm">
                  {new Date(selectedEvent.date + "T00:00:00").toLocaleDateString("ko-KR", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    weekday: "long",
                  })}
                </p>
              </div>
              <button
                onClick={() => setShowEventDetailModal(false)}
                className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 rounded-full p-1 text-white transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>

            <div className="p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="text-gray-500 mt-1 flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-2 text-gray-800">설명</h3>
                  <p className="text-gray-700">{selectedEvent.description || "설명이 없습니다."}</p>
                </div>
              </div>

              {selectedEvent.deadline && (
                <div className="flex items-start gap-4 mb-6">
                  <div className="text-gray-500 mt-1 flex-shrink-0">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-2 text-gray-800">마감일</h3>
                    <p className="text-gray-700 flex items-center">
                      {selectedEvent.deadline}
                      {(() => {
                        const today = new Date(currentYear, currentMonth - 1, currentDay)
                        const deadlineDate = new Date(selectedEvent.deadline)
                        const timeDiff = deadlineDate.getTime() - today.getTime()
                        const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24))

                        if (daysDiff < 0) {
                          return (
                            <span className="ml-2 px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded">
                              마감됨
                            </span>
                          )
                        } else if (daysDiff === 0) {
                          return (
                            <span className="ml-2 px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-medium rounded">
                              오늘 마감
                            </span>
                          )
                        } else {
                          return (
                            <span className="ml-2 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded">
                              마감까지 {daysDiff}일 남음
                            </span>
                          )
                        }
                      })()}
                    </p>
                  </div>
                </div>
              )}

              {selectedEvent.applyLink && isLoggedIn && (
                <div className="flex items-start gap-4 mb-6">
                  <div className="text-gray-500 mt-1 flex-shrink-0">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-2 text-gray-800">신청</h3>
                    <a
                      href={selectedEvent.applyLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors shadow-sm hover:shadow"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                      신청 페이지로 이동
                    </a>
                  </div>
                </div>
              )}

              {isLoggedIn && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8 pt-6 border-t border-gray-200">
                  <button
                    onClick={toggleEventImportance}
                    className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg transition-all ${
                      selectedEvent.isImportant
                        ? "bg-amber-100 text-amber-700 border border-amber-300 font-medium"
                        : "bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200"
                    }`}
                  >
                    <Star className={`w-4 h-4 ${selectedEvent.isImportant ? "fill-current" : ""}`} />
                    중요 일정
                  </button>

                  {selectedEvent.applyLink && (
                    <button
                      onClick={toggleEventApplied}
                      className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg transition-all ${
                        selectedEvent.isApplied
                          ? "bg-emerald-100 text-emerald-700 border border-emerald-300 font-medium"
                          : "bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200"
                      }`}
                    >
                      <Check className={`w-4 h-4 ${selectedEvent.isApplied ? "fill-current" : ""}`} />
                      신청 완료
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
