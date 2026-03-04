// 뉴스 데이터
const newsData = {
  공지사항: [
    {
      title: "2025-1학기 SW교과목 멘토링 결과보고서 제출안내",
      date: "2025-06-11",
      description: "2025학년도 1학기 SW교과목 멘토링 결과보고서를 제출해주시기 바랍니다.",
      deadline: "2025-06-20",
      applyLink: "https://hlsw.hallym.ac.kr/index.php?mt=page&mp=5_2&mm=oxbbs&oxid=2&cpage=1&key=&val=&CAT_ID=&BID=2139&cmd=view",
    },
    {
      title: "[디지털 경진대회 예선 진출자 안내]",
      date: "2025-06-09",
      description: "2025 디지털 경진대회 예선에 진출하신 분들을 안내드립니다.",
      deadline: "2025-06-25",
      applyLink: "https://hlsw.hallym.ac.kr/index.php?mt=page&mp=5_2&mm=oxbbs&oxid=2&cpage=1&key=&val=&CAT_ID=&BID=2135&cmd=view",
    },
   
    {
      title: "[오픈소스 특강] 7월 오픈소스 특강(2건) 안내",
      date: "2025-06-05",
      description: "7월에 진행되는 오픈소스 특강 2건에 대해 안내드립니다.",
      deadline: "2025-06-30",
      applyLink: "https://hlsw.hallym.ac.kr/index.php?mt=page&mp=5_2&mm=oxbbs&oxid=2&cpage=1&key=&val=&CAT_ID=&BID=2137&cmd=view",
    },
    {
      title: "2025년 1학기 SW캡스톤디자인 경진대회 수상 발표",
      date: "2025-06-05",
      description: "2025년 1학기 SW캡스톤디자인 경진대회 수상자를 발표합니다.",
      deadline: null,
      applyLink: null,
    },
    {
      title: "잡코리아 인턴쉽 모집",
      date: "2025-06-06",
      description: "잡코리아 참가자를 모집합니다.",
      deadline: "2025-06-20",
      applyLink: "https://www.jobkorea.co.kr",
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
      applyLink: "https://hlsw.hallym.ac.kr/index.php?mt=page&mp=5_1&mm=oxbbs&oxid=1&cpage=1&key=&val=&CAT_ID=&BID=1982&cmd=view",
    },
    {
      title: "AI-SW경진대회 공고",
      date: "2025-06-17",
      description: "AI-SW경진대회 참가자를 모집합니다.",
      deadline: "2025-07-01",
      applyLink: "https://www.programmers.co.kr",
    },
    {
      title: "2025년 SW중심대학사업단 창업 지원 사업 spin-off 창업 팀 모집 공고",
      date: "2025-06-25",
      description: "2025년 SW중심대학사업단 창업 지원 사업 spin-off 창업 팀 모집 공고 안내드립니다.",
      deadline: "2025-07-10",
      applyLink: "https://hlsw.hallym.ac.kr/index.php?mt=page&mp=5_2&mm=oxbbs&oxid=2&cpage=1&key=&val=&CAT_ID=&BID=2082&cmd=view",
    },
    {
      title: "2025학년도 학부생 학술대회 논문발표 지원(내용수정)",
      date: "2025-07-15",
      description: "2025학년도 학부생 학술대회 논문발표 지원 안내드립니다.",
      deadline: "2025-07-05",
      applyLink: "https://hlsw.hallym.ac.kr/index.php?mt=page&mp=5_2&mm=oxbbs&oxid=2&cpage=1&key=&val=&CAT_ID=&BID=2051&cmd=view",
    },
    {
      title: "	2025 하계 해외 SW연수(Utah) 합격자 발표",
      date: "2025-07-20",
      description: "	2025 하계 해외 SW연수(Utah) 합격자 발표",
      deadline: "2025-07-15",
      applyLink: "https://hlsw.hallym.ac.kr/index.php?mt=page&mp=5_2&mm=oxbbs&oxid=2&cpage=1&key=&val=&CAT_ID=0&BID=2102&cmd=view",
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
      applyLink: "https://www.edx.org",
    },
    {
      title: "성과발표회 개최",
      date: "2025-06-20",
      description: "성과발표회를 개최합니다.",
      deadline: "2025-06-18",
      applyLink: "https://www.udemy.com",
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
      applyLink: "https://www.codecademy.com",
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
      applyLink: "https://docs.google.com",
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
      applyLink: "https://forms.google.com",
    },
  ],
  개인: [
    {
      title: "개인정보 교육",
      date: "2025-06-20",
      description: "개인정보 교육이 예정되어 있습니다.",
      deadline: "2025-06-19",
      applyLink: "https://www.notion.so",
    },
    {
      title: "역량 강화",
      date: "2025-06-30",
      description: "역량 강화 프로그램이 예정되어 있습니다.",
      deadline: "2025-06-25",
      applyLink: "https://www.figma.com",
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
      applyLink: "https://www.canva.com",
    },
  ],
  교육: [
    {
      title: "SW 기초 교육",
      date: "2025-06-01",
      description: "SW 기초 교육이 예정되어 있습니다.",
      deadline: "2025-05-30",
      applyLink: "https://www.w3schools.com",
    },
    {
      title: "AI/ML 심화",
      date: "2025-06-15",
      description: "AI/ML 심화 교육이 예정되어 있습니다.",
      deadline: "2025-06-10",
      applyLink: "https://www.kaggle.com",
    },
    {
      title: "코딩 부트캠프",
      date: "2025-06-01",
      description: "코딩 부트캠프가 예정되어 있습니다.",
      deadline: "2025-05-25",
      applyLink: "https://www.freecodecamp.org",
    },
    {
      title: "온라인 플랫폼",
      date: "2025-06-01",
      description: "온라인 플랫폼 교육이 예정되어 있습니다.",
      deadline: "2025-05-28",
      applyLink: "https://www.khanacademy.org",
    },
    {
      title: "여름 특강",
      date: "2025-07-08",
      description: "여름 특강이 예정되어 있습니다.",
      deadline: "2025-07-01",
      applyLink: "https://www.youtube.com",
    },
    {
      title: "프로젝트 발표",
      date: "2025-07-22",
      description: "프로젝트 발표가 예정되어 있습니다.",
      deadline: "2025-07-15",
      applyLink: "https://stackoverflow.com",
    },
  ],
}

// 카테고리 색상 매핑
const categoryColors = {
  공지사항: "red",
  사업단: "yellow",
  업무: "blue",
  개인: "green",
  교육: "purple",
}

// 월 이름
const monthNames = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"]

// 전역 상태
let currentYear = 2025
let currentMonth = 6 // 6월
const currentDay = 13 // 현재 날짜를 6월 13일로 설정
let selectedCategory = "공지사항"
const checkedItems = {
  공지사항: true,
  사업단: false,
  업무: false,
  개인: false,
  교육: false,
}
let isLoggedIn = false
let studentId = ""

// 전역 상태에 추가
const personalEvents = JSON.parse(localStorage.getItem("personalEvents")) || {}
let selectedDate = null
let notificationPermission = "default" // 알림 권한 상태

// 관심 일정 및 신청 일정 상태
const appliedEvents = JSON.parse(localStorage.getItem("appliedEvents")) || []
const eventImportance = JSON.parse(localStorage.getItem("eventImportance")) || {}
// 기존 관심 일정을 중요 일정으로 통합
const interestedEvents = JSON.parse(localStorage.getItem("interestedEvents")) || []
if (interestedEvents.length > 0) {
  // 기존 관심 일정을 중요 일정으로 변환
  interestedEvents.forEach((key) => {
    eventImportance[key] = true
  })
  localStorage.setItem("eventImportance", JSON.stringify(eventImportance))
  // 관심 일정 데이터 초기화
  localStorage.removeItem("interestedEvents")
}

// DOM 요소들
const loginBtn = document.getElementById("loginBtn")
const loginModal = document.getElementById("loginModal")
const closeModal = document.getElementById("closeModal")
const loginForm = document.getElementById("loginForm")
const profileCard = document.getElementById("profileCard")
const profileName = document.getElementById("profileName")
const currentMonthEl = document.getElementById("currentMonth")
const prevMonthBtn = document.getElementById("prevMonth")
const nextMonthBtn = document.getElementById("nextMonth")
const calendarBody = document.getElementById("calendarBody")
const newsList = document.getElementById("newsList")

// DOM 요소들에 추가
const addEventModal = document.getElementById("addEventModal")
const closeAddEventModal = document.getElementById("closeAddEventModal")
const cancelAddEvent = document.getElementById("cancelAddEvent")
const addEventForm = document.getElementById("addEventForm")
const selectedDateText = document.getElementById("selectedDateText")
const eventDetailModal = document.getElementById("eventDetailModal")
const closeEventDetailModal = document.getElementById("closeEventDetailModal")

// 초기화
document.addEventListener("DOMContentLoaded", () => {
  // 로컬 스토리지에서 로그인 상태 확인
  const storedLogin = localStorage.getItem("isLoggedIn")
  const storedStudentId = localStorage.getItem("studentId")

  if (storedLogin === "true") {
    isLoggedIn = true
    studentId = storedStudentId || ""
    updateLoginState()
  }

  // 이벤트 리스너 설정
  setupEventListeners()

  // 초기 렌더링
  renderCalendar()
  renderNewsList()
  updateCheckboxes()

  // 알림 권한 확인
  checkNotificationPermission()

  // 중요 일정 알림 체크 (페이지 로드 시)
  if (isLoggedIn) {
    checkImportantEvents()
    checkDeadlines()
  }
})

// 알림 권한 확인
function checkNotificationPermission() {
  if (!("Notification" in window)) {
    console.log("이 브라우저는 알림을 지원하지 않습니다.")
    return
  }

  notificationPermission = Notification.permission

  // 알림 권한이 아직 요청되지 않았다면 버튼을 표시
  if (notificationPermission === "default") {
    const notificationBtn = document.getElementById("notificationBtn")
    if (notificationBtn) {
      notificationBtn.style.display = "block"
    }
  }
}

// 알림 권한 요청
function requestNotificationPermission() {
  if (!("Notification" in window)) {
    alert("이 브라우저는 알림을 지원하지 않습니다.")
    return
  }

  Notification.requestPermission().then((permission) => {
    notificationPermission = permission

    if (permission === "granted") {
      // 권한이 허용되면 버튼 숨기기
      const notificationBtn = document.getElementById("notificationBtn")
      if (notificationBtn) {
        notificationBtn.style.display = "none"
      }

      // 환영 알림 표시
      new Notification("알림 설정 완료", {
        body: "이제 중요 일정에 대한 알림을 받을 수 있습니다.",
        icon: "/favicon.ico",
      })

      // 중요 일정 체크
      checkImportantEvents()
      checkDeadlines()
    }
  })
}

// 중요 일정 체크 및 알림
function checkImportantEvents() {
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
function checkDeadlines() {
  if (notificationPermission !== "granted" || !isLoggedIn) return

  const today = new Date(currentYear, currentMonth - 1, currentDay)
  const todayStr = `${currentYear}-${currentMonth.toString().padStart(2, "0")}-${currentDay.toString().padStart(2, "0")}`

  // 관심 일정 및 신청한 일정의 마감 기한 확인
  const allEvents = [...appliedEvents]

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
function findEventByTitleAndDate(category, title, date) {
  if (category === "개인") {
    const events = personalEvents[date] || []
    return events.find((event) => event.title === title)
  } else {
    const events = newsData[category] || []
    return events.find((event) => event.title === title && event.date === date)
  }
}

// 이벤트 리스너 설정
function setupEventListeners() {
  // 로그인 버튼
  loginBtn.addEventListener("click", handleLoginClick)

  // 모달 닫기
  closeModal.addEventListener("click", () => {
    loginModal.style.display = "none"
  })

  // 모달 외부 클릭시 닫기
  loginModal.addEventListener("click", (e) => {
    if (e.target === loginModal) {
      loginModal.style.display = "none"
    }
  })

  // 로그인 폼 제출
  loginForm.addEventListener("submit", handleLogin)

  // 달력 네비게이션
  prevMonthBtn.addEventListener("click", goToPreviousMonth)
  nextMonthBtn.addEventListener("click", goToNextMonth)

  // 체크박스 이벤트
  document.querySelectorAll(".checkbox-item").forEach((item) => {
    item.addEventListener("click", () => {
      const category = item.dataset.category
      handleCheckboxChange(category)
    })
  })

  // 네비게이션 탭 이벤트
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const category = tab.dataset.category
      handleNavClick(category)
    })
  })

  // 개인 일정 모달 닫기
  closeAddEventModal.addEventListener("click", () => {
    addEventModal.style.display = "none"
  })

  cancelAddEvent.addEventListener("click", () => {
    addEventModal.style.display = "none"
  })

  // 개인 일정 모달 외부 클릭시 닫기
  addEventModal.addEventListener("click", (e) => {
    if (e.target === addEventModal) {
      addEventModal.style.display = "none"
    }
  })

  // 개인 일정 추가 폼 제출
  addEventForm.addEventListener("submit", handleAddEvent)

  // 알림 권한 요청 버튼
  const notificationBtn = document.getElementById("notificationBtn")
  if (notificationBtn) {
    notificationBtn.addEventListener("click", requestNotificationPermission)
  }

  // 중요 일정 필터 버튼
  const importantFilterBtn = document.getElementById("importantFilterBtn")
  if (importantFilterBtn) {
    importantFilterBtn.addEventListener("click", toggleImportantFilter)
  }

  // 이벤트 상세 모달 닫기
  closeEventDetailModal.addEventListener("click", () => {
    eventDetailModal.style.display = "none"
  })

  // 이벤트 상세 모달 외부 클릭시 닫기
  eventDetailModal.addEventListener("click", (e) => {
    if (e.target === eventDetailModal) {
      eventDetailModal.style.display = "none"
    }
  })
}

// 중요 일정 필터 토글
let showOnlyImportant = false
function toggleImportantFilter() {
  showOnlyImportant = !showOnlyImportant
  const importantFilterBtn = document.getElementById("importantFilterBtn")

  if (showOnlyImportant) {
    importantFilterBtn.classList.add("active")
    importantFilterBtn.textContent = "모든 일정 보기"
  } else {
    importantFilterBtn.classList.remove("active")
    importantFilterBtn.textContent = "중요 일정만 보기"
  }

  renderNewsList()
  renderCalendar()
}

// 로그인 클릭 처리
function handleLoginClick() {
  if (isLoggedIn) {
    // 로그아웃
    localStorage.removeItem("isLoggedIn")
    localStorage.removeItem("studentId")
    isLoggedIn = false
    studentId = ""
    updateLoginState()

    // 개인 카테고리가 선택되어 있다면 공지사항으로 변경
    if (selectedCategory === "개인") {
      selectedCategory = "공지사항"
      updateNavTabs()
      renderNewsList()
    }
  } else {
    // 로그인 모달 표시
    loginModal.style.display = "flex"
  }
}

// 로그인 처리
function handleLogin(e) {
  e.preventDefault()
  const studentIdInput = document.getElementById("studentId").value
  const passwordInput = document.getElementById("password").value

  if (studentIdInput && passwordInput) {
    localStorage.setItem("isLoggedIn", "true")
    localStorage.setItem("studentId", studentIdInput)
    isLoggedIn = true
    studentId = studentIdInput

    updateLoginState()
    loginModal.style.display = "none"

    // 폼 리셋
    loginForm.reset()

    // 로그인 후 중요 일정 체크
    checkImportantEvents()
    checkDeadlines()
  }
}

// 로그인 상태 업데이트
function updateLoginState() {
  if (isLoggedIn) {
    loginBtn.textContent = "로그아웃"
    profileCard.style.display = "block"
    profileName.textContent = `강성진 (${studentId})`

    // 개인 카테고리 표시
    document.querySelectorAll(".personal").forEach((el) => {
      el.style.display = "flex"
    })
    document.querySelectorAll(".personal-tab").forEach((el) => {
      el.style.display = "block"
    })

    // 알림 버튼과 중요 일정 필터 버튼 표시
    document.getElementById("notificationBtn").style.display = notificationPermission === "default" ? "block" : "none"
    document.getElementById("importantFilterBtn").style.display = "block"
  } else {
    loginBtn.textContent = "로그인"
    profileCard.style.display = "none"

    // 개인 카테고리 숨기기
    document.querySelectorAll(".personal").forEach((el) => {
      el.style.display = "none"
    })
    document.querySelectorAll(".personal-tab").forEach((el) => {
      el.style.display = "none"
    })

    // 개인 체크박스 해제
    checkedItems.개인 = false

    // 알림 버튼과 중요 일정 필터 버튼 숨기기
    document.getElementById("notificationBtn").style.display = "none"
    document.getElementById("importantFilterBtn").style.display = "none"

    // 중요 일정 필터 해제
    showOnlyImportant = false
    const importantFilterBtn = document.getElementById("importantFilterBtn")
    if (importantFilterBtn) {
      importantFilterBtn.classList.remove("active")
      importantFilterBtn.textContent = "중요 일정만 보기"
    }
  }

  updateCheckboxes()
  renderCalendar()
}

// 체크박스 변경 처리
function handleCheckboxChange(category) {
  checkedItems[category] = !checkedItems[category]
  updateCheckboxes()
  renderCalendar()
}

// 체크박스 상태 업데이트
function updateCheckboxes() {
  document.querySelectorAll(".checkbox-item").forEach((item) => {
    const category = item.dataset.category
    const checkbox = item.querySelector(".checkbox")
    const isChecked = checkedItems[category]

    if (isChecked) {
      checkbox.classList.add("checked")
      item.classList.add("checked")
      item.classList.add(categoryColors[category])
    } else {
      checkbox.classList.remove("checked")
      item.classList.remove("checked")
      item.classList.remove(categoryColors[category])
    }
  })
}

// 네비게이션 탭 클릭 처리
function handleNavClick(category) {
  selectedCategory = category
  updateNavTabs()
  renderNewsList()
}

// 네비게이션 탭 상태 업데이트
function updateNavTabs() {
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    const category = tab.dataset.category
    if (category === selectedCategory) {
      tab.classList.add("active")
    } else {
      tab.classList.remove("active")
    }
  })
}

// 이전 달로 이동
function goToPreviousMonth() {
  if (currentMonth === 1) {
    currentMonth = 12
    currentYear--
  } else {
    currentMonth--
  }
  updateMonthDisplay()
  renderCalendar()
}

// 다음 달로 이동
function goToNextMonth() {
  if (currentMonth === 12) {
    currentMonth = 1
    currentYear++
  } else {
    currentMonth++
  }
  updateMonthDisplay()
  renderCalendar()
}

// 월 표시 업데이트
function updateMonthDisplay() {
  currentMonthEl.textContent = `${currentYear}년 ${monthNames[currentMonth - 1]}`
}

// 특정 날짜의 이벤트 가져오기 (기존 함수 수정)
function getEventsForDate(day) {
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
            category: "개인",
          })),
        )
      } else if (newsData[category]) {
        // 기존 뉴스 데이터
        const categoryEvents = newsData[category].filter((item) => item.date === dateStr)

        // 중요 일정 필터가 활성화된 경우 중요 표시된 일정만 표시
        const filteredEvents = showOnlyImportant
          ? categoryEvents.filter((event) => isEventImportant(category, event.date, event.title))
          : categoryEvents

        events.push(
          ...filteredEvents.map((event) => ({
            ...event,
            category: category,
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

// 일정이 중요 표시되었는지 확인
function isEventImportant(category, date, title) {
  const key = `${category}|${date}|${title}`
  return eventImportance[key] === true
}

// 일정이 관심 표시되었는지 확인
function isEventInterested(category, date, title) {
  // 이제 중요 일정과 동일하게 처리
  return isEventImportant(category, date, title)
}

// 일정이 신청되었는지 확인
function isEventApplied(category, date, title) {
  const key = `${category}|${date}|${title}`
  return appliedEvents.includes(key)
}

// 달력 렌더링
function renderCalendar() {
  updateMonthDisplay()

  const firstDay = new Date(currentYear, currentMonth - 1, 1).getDay()
  const daysInMonth = new Date(currentYear, currentMonth, 0).getDate()
  const daysInPrevMonth = new Date(currentYear, currentMonth - 1, 0).getDate()

  let html = ""
  let currentWeek = []

  // 이전 달의 마지막 날들
  for (let i = firstDay - 1; i >= 0; i--) {
    currentWeek.push(renderCalendarCell(daysInPrevMonth - i, false, true))
  }

  // 현재 달의 날들
  for (let day = 1; day <= daysInMonth; day++) {
    if (currentWeek.length === 7) {
      html += `<tr>${currentWeek.join("")}</tr>`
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
  html += `<tr>${currentWeek.join("")}</tr>`

  calendarBody.innerHTML = html
}

// 달력 셀 렌더링 함수 수정 - 마감일 표시 추가
function renderCalendarCell(day, isCurrentMonth = true, isPreviousMonth = false) {
  const events = isCurrentMonth ? getEventsForDate(day) : []
  const dayClass = !isCurrentMonth ? "other-month" : ""
  const clickableClass = isCurrentMonth ? "clickable current-month" : ""

  // 현재 날짜 강조 표시
  const isToday = isCurrentMonth && day === currentDay && currentMonth === 6 && currentYear === 2025
  const todayClass = isToday ? "today" : ""

  let eventsHtml = ""
  if (events.length > 0) {
    const visibleEvents = events.slice(0, 3)
    eventsHtml = '<div class="calendar-events">'

    visibleEvents.forEach((event) => {
      const color = categoryColors[event.category]
      const eventKey = `${event.category}|${currentYear}-${currentMonth.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}|${event.title}`

      // 개인 일정인 경우 특별한 스타일 적용
      if (event.category === "개인") {
        // 중요 일정인 경우 별표 아이콘 추가
        const importantMark = event.isImportant ? '<span class="important-mark">★</span> ' : ""

        // 중요 일정이고 마감일이 있는 경우 마감일 표시
        let deadlineInfo = ""
        if (event.isImportant && event.deadline) {
          const deadlineDate = new Date(event.deadline)
          const formattedDeadline = `${deadlineDate.getMonth() + 1}/${deadlineDate.getDate()}`
          deadlineInfo = `<span class="deadline-info">(~${formattedDeadline})</span>`
        }

        eventsHtml += `
          <div class="personal-event${event.isImportant ? " important" : ""}" 
               data-event-key="${eventKey}"
               onclick="showEventDetail(event, '${event.category}', '${currentYear}-${currentMonth.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}', '${event.title.replace(/'/g, "\\'")}')"
               title="${event.title}${event.description ? " - " + event.description : ""}${event.deadline ? " (마감: " + event.deadline + ")" : ""}">
            ${importantMark}<span class="personal-event-title">${event.title}</span>${deadlineInfo}
          </div>
        `
      } else {
        // 중요 표시된 일정인 경우 별표 아이콘 추가
        const importantMark = event.isImportant ? '<span class="important-mark">★</span> ' : ""
        // 신청한 일정인 경우 체크 아이콘 추가
        const appliedMark = event.isApplied ? '<span class="applied-mark">✓</span> ' : ""

        // 중요 일정이고 마감일이 있는 경우 마감일 표시
        let deadlineInfo = ""
        if (event.isImportant && event.deadline) {
          const deadlineDate = new Date(event.deadline)
          const formattedDeadline = `${deadlineDate.getMonth() + 1}/${deadlineDate.getDate()}`
          deadlineInfo = `<span class="deadline-info">(~${formattedDeadline})</span>`
        }

        eventsHtml += `
          <div class="calendar-event${event.isImportant ? " important" : ""}${event.isApplied ? " applied" : ""}" 
               data-event-key="${eventKey}"
               onclick="showEventDetail(event, '${event.category}', '${currentYear}-${currentMonth.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}', '${event.title.replace(/'/g, "\\'")}')"
               title="${event.title}${event.deadline ? " (마감: " + event.deadline + ")" : ""}">
            <div class="event-dot ${color}"></div>
            <span class="event-title ${color}">
              ${importantMark}${appliedMark}${event.title}${deadlineInfo}
            </span>
          </div>
        `
      }
    })

    if (events.length > 3) {
      eventsHtml += `<div class="event-more">+${events.length - 3}개 더</div>`
    }

    eventsHtml += "</div>"
  }

  return `
    <td class="${clickableClass} ${todayClass}" onclick="handleCalendarCellClick(${day}, ${isCurrentMonth})">
      <div class="calendar-day ${dayClass}">${day}</div>
      ${eventsHtml}
    </td>
  `
}

// 이벤트 상세 정보 표시
function showEventDetail(e, category, date, title) {
  e.stopPropagation() // 셀 클릭 이벤트 전파 방지

  let event
  if (category === "개인") {
    const events = personalEvents[date] || []
    event = events.find((e) => e.title === title)
  } else {
    event = newsData[category].find((e) => e.title === title && e.date === date)
  }

  if (!event) return

  const eventKey = `${category}|${date}|${title}`
  const isImportant = category === "개인" ? event.isImportant : isEventImportant(category, date, title)
  const isApplied = isEventApplied(category, date, title)

  // 이벤트 상세 정보 모달 내용 설정
  const eventDetailTitle = document.getElementById("eventDetailTitle")
  const eventDetailDate = document.getElementById("eventDetailDate")
  const eventDetailDescription = document.getElementById("eventDetailDescription")
  const eventDetailDeadline = document.getElementById("eventDetailDeadline")
  const eventDetailApplySection = document.getElementById("eventDetailApplySection")
  const eventDetailActions = document.getElementById("eventDetailActions")
  const modalHeaderBg = document.querySelector(".modal-header-bg")

  // 카테고리별 헤더 배경색 설정
  modalHeaderBg.className = "modal-header-bg"
  modalHeaderBg.classList.add(category)

  eventDetailTitle.textContent = event.title

  // 날짜 형식 변경
  const dateObj = new Date(date + "T00:00:00")
  const formattedDate = dateObj.toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  })
  eventDetailDate.textContent = formattedDate

  eventDetailDescription.textContent = event.description || "설명이 없습니다."

  // 마감일 표시
  if (event.deadline) {
    const today = new Date(currentYear, currentMonth - 1, currentDay)
    const deadlineDate = new Date(event.deadline)
    const timeDiff = deadlineDate.getTime() - today.getTime()
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24))

    let deadlineStatus = ""
    if (daysDiff < 0) {
      deadlineStatus = `<span class="deadline-passed">마감됨</span>`
    } else if (daysDiff === 0) {
      deadlineStatus = `<span class="deadline-today">오늘 마감</span>`
    } else {
      deadlineStatus = `<span class="deadline-coming">마감까지 ${daysDiff}일 남음</span>`
    }

    eventDetailDeadline.querySelector(".detail-content p").innerHTML = `${event.deadline} ${deadlineStatus}`
    eventDetailDeadline.style.display = "flex"
  } else {
    eventDetailDeadline.style.display = "none"
  }

  // 신청 링크 표시
  if (event.applyLink && isLoggedIn) {
    eventDetailApplySection.querySelector("a").href = event.applyLink
    eventDetailApplySection.querySelector("a").target = "_blank"
    eventDetailApplySection.querySelector("a").rel = "noopener noreferrer"
    eventDetailApplySection.style.display = "flex"
  } else {
    eventDetailApplySection.style.display = "none"
  }

  // 액션 버튼 표시 (로그인 시에만)
  if (isLoggedIn) {
    eventDetailActions.innerHTML = `
      <button id="toggleImportantBtn" class="action-btn ${isImportant ? "active" : ""}">
        <svg xmlns="http://www.w3.org/2000/svg" fill="${isImportant ? "currentColor" : "none"}" viewBox="0 0 24 24" stroke="currentColor" class="action-icon">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
        중요 일정
      </button>
      ${
        event.applyLink
          ? `
        <button id="toggleAppliedBtn" class="action-btn ${isApplied ? "active" : ""}">
          <svg xmlns="http://www.w3.org/2000/svg" fill="${isApplied ? "currentColor" : "none"}" viewBox="0 0 24 24" stroke="currentColor" class="action-icon">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          신청 완료
        </button>
      `
          : ""
      }
    `
    eventDetailActions.style.display = "flex"

    // 액션 버튼 이벤트 리스너 설정
    document.getElementById("toggleImportantBtn").addEventListener("click", () => {
      toggleEventImportance(category, date, title)
    })

    if (event.applyLink) {
      document.getElementById("toggleAppliedBtn").addEventListener("click", () => {
        toggleEventApplied(category, date, title)
      })
    }
  } else {
    eventDetailActions.style.display = "none"
  }

  // 모달 표시
  eventDetailModal.style.display = "flex"
}

// 일정 중요 표시 토글
function toggleEventImportance(category, date, title) {
  const key = `${category}|${date}|${title}`

  if (category === "개인") {
    // 개인 일정인 경우 personalEvents 객체 직접 수정
    const events = personalEvents[date] || []
    const eventIndex = events.findIndex((e) => e.title === title)

    if (eventIndex !== -1) {
      events[eventIndex].isImportant = !events[eventIndex].isImportant
      personalEvents[date] = events
      localStorage.setItem("personalEvents", JSON.stringify(personalEvents))
    }
  } else {
    // 일반 일정인 경우 eventImportance 객체 수정
    eventImportance[key] = !eventImportance[key]
    localStorage.setItem("eventImportance", JSON.stringify(eventImportance))
  }

  // UI 업데이트
  const toggleBtn = document.getElementById("toggleImportantBtn")
  if (toggleBtn) {
    toggleBtn.classList.toggle("active")
  }

  renderCalendar()
  renderNewsList()
}

// 일정 신청 상태 토글
function toggleEventApplied(category, date, title) {
  const key = `${category}|${date}|${title}`
  const index = appliedEvents.indexOf(key)

  if (index === -1) {
    appliedEvents.push(key)
  } else {
    appliedEvents.splice(index, 1)
  }

  localStorage.setItem("appliedEvents", JSON.stringify(appliedEvents))

  // UI 업데이트
  const toggleBtn = document.getElementById("toggleAppliedBtn")
  if (toggleBtn) {
    toggleBtn.classList.toggle("active")
  }

  renderCalendar()
  renderNewsList()
}

// 뉴스 목록 렌더링 (수정: 중요 일정 필터링 추가)
function renderNewsList() {
  let news = []

  if (selectedCategory === "개인") {
    // 개인 일정 표시
    Object.entries(personalEvents).forEach(([date, events]) => {
      // 중요 일정 필터가 활성화된 경우 중요 일정만 표시
      const filteredEvents = showOnlyImportant ? events.filter((event) => event.isImportant) : events

      news.push(
        ...filteredEvents.map((event) => ({
          ...event,
          date: date,
          isImportant: event.isImportant || false,
        })),
      )
    })
    // 날짜순 정렬 (오래된 날짜가 위로)
    news.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  } else {
    // 기존 뉴스 데이터 (오래된 날짜순으로 정렬)
    const categoryNews = [...newsData[selectedCategory]]

    // 중요 일정 필터가 활성화된 경우 중요 표시된 일정만 표시
    const filteredNews = showOnlyImportant
      ? categoryNews.filter((event) => isEventImportant(selectedCategory, event.date, event.title))
      : categoryNews

    news = filteredNews
      .map((event) => ({
        ...event,
        isImportant: isEventImportant(selectedCategory, event.date, event.title),
        isInterested: isEventInterested(selectedCategory, event.date, event.title),
        isApplied: isEventApplied(selectedCategory, event.date, event.title),
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  }

  // 최대 5개만 표시
  news = news.slice(0, 5)

  let html = ""
  news.forEach((item) => {
    const titleText = item.description ? `${item.title} - ${item.description}` : item.title
    const importantMark = item.isImportant ? '<span class="important-mark">★</span> ' : ""
    const interestedMark = item.isInterested ? '<span class="interested-mark">♥</span> ' : ""
    const appliedMark = item.isApplied ? '<span class="applied-mark">✓</span> ' : ""

    const eventKey = `${selectedCategory}|${item.date}|${item.title}`

    html += `
      <div class="news-item${item.isImportant ? " important" : ""}${item.isInterested ? " interested" : ""}${item.isApplied ? " applied" : ""}"
           data-event-key="${eventKey}"
           onclick="showEventDetail(event, '${selectedCategory}', '${item.date}', '${item.title.replace(/'/g, "\\'")}')">
        <div class="news-title" title="${titleText}">
          ${importantMark}${interestedMark}${appliedMark}${item.title}
        </div>
        <div class="news-date">${item.date}</div>
      </div>
    `
  })

  // 개인 카테고리이고 표시할 일정이 없는 경우
  if (selectedCategory === "개인" && news.length === 0) {
    if (showOnlyImportant) {
      html = '<div class="no-events">중요 일정이 없습니다.</div>'
    } else {
      html = '<div class="no-events">등록된 일정이 없습니다.</div>'
    }
  }

  newsList.innerHTML = html
}

// 달력 셀 클릭 처리
function handleCalendarCellClick(day, isCurrentMonth) {
  // 현재 월의 날짜만 클릭 가능
  if (!isCurrentMonth) return

  selectedDate = `${currentYear}-${currentMonth.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`

  // 로그인 상태인 경우에만 개인 일정 추가 모달 표시
  if (isLoggedIn) {
    // 선택된 날짜 표시
    const dateObj = new Date(currentYear, currentMonth - 1, day)
    const dateString = `${currentYear}년 ${currentMonth}월 ${day}일`
    selectedDateText.textContent = dateString

    // 모달 표시
    addEventModal.style.display = "flex"

    // 폼 리셋
    addEventForm.reset()
  }
}

// 개인 일정 추가 처리
function handleAddEvent(e) {
  e.preventDefault()

  const title = document.getElementById("eventTitle").value.trim()
  const description = document.getElementById("eventDescription").value.trim()
  const isImportant = document.getElementById("eventImportant").checked

  if (!title) return

  // 개인 일정 데이터 생성
  const eventData = {
    title: title,
    description: description,
    date: selectedDate,
    isImportant: isImportant,
  }

  // 해당 날짜에 개인 일정 추가
  if (!personalEvents[selectedDate]) {
    personalEvents[selectedDate] = []
  }

  personalEvents[selectedDate].push(eventData)

  // 로컬 스토리지에 저장
  localStorage.setItem("personalEvents", JSON.stringify(personalEvents))

  // 모달 닫기
  addEventModal.style.display = "none"

  // 달력 다시 렌더링
  renderCalendar()

  // 개인 카테고리가 체크되어 있지 않다면 체크
  if (!checkedItems.개인) {
    checkedItems.개인 = true
    updateCheckboxes()
    renderCalendar()
  }

  // 중요 일정으로 표시했고 알림 권한이 있으면 알림 표시
  if (isImportant && notificationPermission === "granted") {
    new Notification("중요 일정 등록됨", {
      body: `${title}${description ? ` - ${description}` : ""}`,
      icon: "/favicon.ico",
    })
  }

  // 뉴스 목록 업데이트 (개인 카테고리가 선택된 경우)
  if (selectedCategory === "개인") {
    renderNewsList()
  }
}

// 개인 일정 가져오기
function getPersonalEventsForDate(day) {
  const dateStr = `${currentYear}-${currentMonth.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`
  return personalEvents[dateStr] || []
}
