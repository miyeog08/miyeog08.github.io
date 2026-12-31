(() => {
  "use strict";

  const STORAGE_KEY = "snu2027_calendar_done_v1";

  const MONTHS = [
    { key: "2026-12", year: 2026, month: 12, label: "2026년 12월" },
    { key: "2027-01", year: 2027, month: 1, label: "2027년 1월" },
    { key: "2027-02", year: 2027, month: 2, label: "2027년 2월" },
    { key: "2027-03", year: 2027, month: 3, label: "2027년 3월" },
  ];

  // Korean public holidays (verified via KoreanLunisolarCalendar: 2027 Seollal = Feb 7, Sun)
  const HOLIDAYS = {
    "2026-12-25": "성탄절",
    "2027-01-01": "신정",
    "2027-02-06": "설날 연휴",
    "2027-02-07": "설날",
    "2027-02-08": "설날 연휴",
    "2027-02-09": "대체공휴일",
    "2027-03-01": "삼일절",
  };

  const CATEGORY_META = {
    required: { label: "필수", badgeClass: "badge-required" },
    conditional: { label: "해당자", badgeClass: "badge-conditional" },
    optional: { label: "선택", badgeClass: "badge-optional" },
  };

  const EVENTS = [
    {
      id: "pre-univ-apply",
      title: "서울대학교 예비대학 신청 (수시 합격자)",
      shortTitle: "예비대학 신청",
      category: "optional",
      start: "2026-12-18",
      end: "2026-12-28",
      timeNote: "수강: 01.04 ~ 01.29 (4주)",
      source: "합격자 안내 p.4",
      details: [
        "입학 전 기초교과(수학·통계·물리·화학·생명과학·컴퓨팅·영어·글쓰기 등 12과목) 선행 학습 프로그램 신청 기간입니다.",
        "수강 기간은 2027.01.04 ~ 01.29 (4주 과정)입니다.",
        "SNUON 온라인 기초콘텐츠는 합격 후~여름방학 상시 학습 가능합니다.",
      ],
      links: [{ label: "학부대학 안내", url: "https://snuc.snu.ac.kr" }],
    },
    {
      id: "doc-reg",
      title: "온라인 문서등록 및 합격증 출력·보관",
      shortTitle: "온라인 문서등록",
      category: "required",
      start: "2026-12-21",
      end: "2026-12-23",
      timeNote: "12.21 09:00 ~ 12.23 16:00",
      source: "합격자 안내 p.1",
      details: [
        "기간: 12.21(월) 09:00 ~ 12.23(수) 16:00 온라인 문서등록 완료 필수.",
        "문서등록 확인서 및 합격증을 반드시 12.23(수) 16:00 이내 출력·보관해야 합니다(기간 종료 후 합격증 출력 불가).",
        "예치금 납부는 없으며, 이중등록 금지 규정에 따라 타 대학 등록 정리 여부를 확인해야 합니다.",
      ],
      links: [{ label: "서울대 입학본부", url: "https://admission.snu.ac.kr/" }],
    },
    {
      id: "tuition-waiver",
      title: "등록금 감면대상자 서류 제출 (해당자)",
      shortTitle: "등록금 감면 서류",
      category: "conditional",
      start: "2026-12-23",
      end: "2026-12-30",
      timeNote: "16:00 마감",
      source: "합격자 안내 p.22~24",
      details: [
        "대상: 기초생활수급자, 차상위계층, 국가유공자 본인·(손)자녀, 북한이탈주민.",
        "제출: 이메일(snu4u@snu.ac.kr)로 3개월 내 발급 원본 스캔본 제출(휴대전화 사진 미인정).",
        "등록금 고지서 금액이 0원이라도 2월 등록기간 내 은행 납부확인을 받아야 최종 등록이 완료됩니다.",
      ],
      links: [{ label: "한국장학재단", url: "https://www.kosaf.go.kr/" }],
    },
    {
      id: "exam-eng-math-apply",
      title: "신입생 특별시험 [영어(TEPS) · 수학] 접수",
      shortTitle: "영어·수학 특별시험 접수",
      category: "required",
      start: "2026-12-29",
      end: "2027-02-09",
      timeNote: "12.29 10:00 ~ 02.09 23:59",
      longTerm: true,
      source: "합격자 안내 p.8,10~11",
      details: [
        "12.29(화) 10:00 ~ 2027.02.09(화) 23:59 무료 접수(인기 고사장 조기 마감 주의).",
        "첨단융합학부는 영어(TEPS)와 수학 모두 필수 응시 대상입니다. 전용 사이트에서 각각 접수하되 반드시 동일한 고사장을 선택하세요.",
        "전국 11개 고사장 중 선택(서울 당산서중·개포고·오금중·신림고 / 대구 대구하이텍고 / 대전 충남여중 / 부산 신라중 등).",
        "2.13 응시가 어려운 경우 30% 할인 정기 TEPS(414회 1.9 / 415회 1.30) 전용 사이트(group.teps.or.kr/html/snudc.html)를 활용할 수 있습니다.",
      ],
      links: [
        { label: "영어 특별시험 접수", url: "https://group.teps.or.kr/html/SNUENG.html" },
        { label: "수학 특별시험 접수", url: "https://group.teps.or.kr/html/SNUMATH.html" },
      ],
    },
    {
      id: "pre-univ-study",
      title: "서울대학교 예비대학 수강 (4주)",
      shortTitle: "예비대학 수강",
      category: "optional",
      start: "2027-01-04",
      end: "2027-01-29",
      timeNote: "4주 과정",
      longTerm: true,
      source: "합격자 안내 p.4",
      details: [
        "12월에 신청한 기초교과 과목의 인트로 특강·온라인 콘텐츠·조교세션에 참여합니다(4주 과정).",
      ],
      links: [{ label: "학부대학 홈페이지", url: "https://snuc.snu.ac.kr" }],
    },
    {
      id: "ot-apply",
      title: "새내기대학(신입생 OT) 신청",
      shortTitle: "새내기대학(OT) 신청",
      category: "optional",
      start: "2027-01-05",
      end: "2027-01-07",
      timeNote: "01.05 10:00 ~ 01.07 17:00",
      source: "합격자 안내 p.3",
      details: [
        "마이스누(mySNU) 포털 가입 후 SNU 비교과(extra.snu.ac.kr)에서 신청합니다.",
        "차수: 1차 2.1(월) · 2차 2.4(목) [각 750명, 1·2차 권장] / 3차 2.10(수) · 4차 2.12(금) [각 150명].",
        "분반 배정 결과는 1월 4주차 이후 개별 연락되며, 상세 내용은 학생지원과 공지를 확인하세요.",
      ],
      links: [
        { label: "SNU 비교과", url: "https://extra.snu.ac.kr" },
        { label: "마이스누 가입", url: "https://my.snu.ac.kr" },
      ],
    },
    {
      id: "military-exam-apply",
      title: "병역판정검사(병역신검) 일자·장소 본인선택 신청 시작",
      shortTitle: "병역신검 신청 시작",
      category: "required",
      start: "2027-01-07",
      end: "2027-01-07",
      timeNote: "신청 시작일 (선착순 마감 주의)",
      source: "병무청 (추가 일정)",
      details: [
        "2027년 병역판정검사(병역신검) 일자 및 장소 본인선택 신청 시작일입니다.",
        "병무청 누리집(mma.go.kr) 또는 병무청 앱에서 본인인증 후 희망 검사 일자·장소를 선착순으로 신청합니다.",
        "입학 주요 일정(OT, 영어·수학 특별시험 2.13, 수강신청 2.19~24, 개강 3.2)과 겹치지 않도록 미리 확인 후 신청하세요.",
      ],
      links: [{ label: "병무청 누리집", url: "https://www.mma.go.kr" }],
    },
    {
      id: "scard-photo-change",
      title: "S-CARD(학생증) 사진 변경",
      shortTitle: "S-CARD 사진변경",
      category: "optional",
      start: "2027-01-18",
      end: "2027-01-22",
      timeNote: "사진 변경 희망자 신청",
      source: "추가 일정 (S-CARD)",
      details: [
        "S-CARD(서울대학교 학생증)에 인쇄될 증명사진 변경 기간입니다.",
        "입학 원서 제출 사진이 아닌 다른 사진으로 발급받으려면 기간 내 마이스누(mySNU) 안내에 따라 변경하세요.",
      ],
      links: [{ label: "마이스누 포털", url: "https://my.snu.ac.kr" }],
    },
    {
      id: "exam-sci-apply",
      title: "신입생 특별시험 [물리 · 화학] 접수 (고급강좌 희망자)",
      shortTitle: "물리·화학 특별시험 접수",
      category: "optional",
      start: "2027-01-25",
      end: "2027-02-15",
      timeNote: "01.25 10:00 ~ 02.15 14:00",
      longTerm: true,
      source: "합격자 안내 p.8,12~13",
      details: [
        "01.25(월) 10:00 ~ 02.15(월) 14:00 온라인 접수.",
        "첨단융합학부 신입생 중 '고급물리학 및 실험 1, 2' 또는 '고급화학 및 실험' 수강 희망자만 선택 응시(미응시 불이익 없음).",
      ],
      links: [
        { label: "물리·화학 특별시험 접수", url: "https://science.snu.ac.kr/freshman-exam/register.do" },
      ],
    },
    {
      id: "dorm-apply",
      title: "관악학생생활관(기숙사) 입주 신청",
      shortTitle: "기숙사 입주 신청",
      category: "conditional",
      start: "2027-02-01",
      end: "2027-02-11",
      timeNote: "02.01 10:00 ~ 02.11 18:00",
      source: "합격자 안내 p.19~21",
      details: [
        "포털 마이스누(mySNU)에서 온라인 신청합니다.",
        "자격: 부모 거주지 모두 지방(비수도권) 또는 서울 노원·도봉구 등 거리 기준 충족자. 1월 중 관악학생생활관 홈페이지 상세 공지 필수 확인.",
        "선발 배점: 거리(최대 40점) + 2027-1학기 1차 국가장학금 학자금지원구간(40~60점).",
      ],
      links: [
        { label: "관악학생생활관", url: "http://snudorm.snu.ac.kr" },
        { label: "마이스누 신청", url: "https://my.snu.ac.kr" },
      ],
    },
    {
      id: "ot-attend",
      title: "새내기대학(신입생 OT) 참석",
      shortTitle: "새내기대학(OT) 기간",
      category: "optional",
      start: "2027-02-01",
      end: "2027-02-12",
      timeNote: "1차 2.1 · 2차 2.4 · 3차 2.10 · 4차 2.12",
      source: "합격자 안내 p.3",
      details: [
        "신청한 차수 1일 참석: 1차 2.1(월) · 2차 2.4(목) · 3차 2.10(수) · 4차 2.12(금), 09:30~18:00.",
        "장소: 서울대학교 71동 체육관 및 관악캠퍼스 일대(학교생활 안내·도시락·멘토와의 시간·야외 팀워크·선포식).",
      ],
      links: [{ label: "학생지원과 공지", url: "http://student.snu.ac.kr" }],
    },
    {
      id: "scard-issue",
      title: "S-CARD(학생증) 발급 신청",
      shortTitle: "S-CARD 발급신청",
      category: "required",
      start: "2027-02-02",
      end: "2027-02-12",
      timeNote: "신입생 학생증 발급 신청 기간",
      source: "추가 일정 (S-CARD)",
      details: [
        "서울대학교 신입생 학생증(S-CARD) 발급 신청 기간입니다.",
        "마이스누(mySNU) 및 관련 안내에 따라 기간 내 신청을 완료하세요(도서관 출입·교내 시설 이용 등에 필요).",
      ],
      links: [
        { label: "마이스누 포털", url: "https://my.snu.ac.kr" },
        { label: "학생지원과 공지", url: "http://student.snu.ac.kr" },
      ],
    },
    {
      id: "tuition-notice",
      title: "등록금 납부 상세 안내 확인",
      shortTitle: "등록금 안내 확인",
      category: "required",
      start: "2027-02-05",
      end: "2027-02-05",
      timeNote: "정시 합격자 안내 발표일",
      source: "합격자 안내 p.1",
      details: [
        "정시모집 합격자 안내사항(2027.02.05 예정)에서 등록금 고지서 출력 방법 및 가상계좌 납부 세부 사항을 확인합니다.",
      ],
      links: [{ label: "입학본부 공지", url: "https://admission.snu.ac.kr/" }],
    },
    {
      id: "tuition-pay",
      title: "등록금 납부 (최종 등록 완료)",
      shortTitle: "등록금 납부 (필수)",
      category: "required",
      start: "2027-02-10",
      end: "2027-02-12",
      timeNote: "02.10 09:00 ~ 02.12 16:00",
      source: "합격자 안내 p.1",
      details: [
        "02.10(수) 09:00 ~ 02.12(금) 16:00까지 가상계좌 입금 또는 은행창구(농협·우리·신한은행 전 지점) 납부.",
        "신입생 등록금은 분할 납부 불가! 기한 내 미납 시 입학포기 처리됩니다.",
      ],
      links: [{ label: "입학본부 안내", url: "https://admission.snu.ac.kr/" }],
    },
    {
      id: "exam-eng-math-test",
      title: "신입생 특별시험 [영어(TEPS) · 수학] 응시",
      shortTitle: "영어·수학 특별시험 응시",
      category: "required",
      start: "2027-02-13",
      end: "2027-02-13",
      timeNote: "영어 14:20~16:45 / 수학 17:10~19:10",
      source: "합격자 안내 p.8~11",
      details: [
        "영어(TEPS): 14:20~16:45 (준비물: 신분증, 컴퓨터용 싸인펜, 수정테이프, 아날로그 손목시계, 수험표).",
        "수학: 17:10~19:10 (준비물: 신분증, 볼펜 등 지워지지 않는 필기구, 아날로그 손목시계, 수험표).",
        "정당한 사유 미응시자 수학 추가 온라인 시험: 2.16(화) 11:00 (2.13 23:59까지 신청) / 최종 온라인 시험: 2.19(금) 11:00.",
      ],
      links: [
        { label: "수학 특별시험 안내", url: "http://taoffice.math.snu.ac.kr/board/index.php?mid=page_cbgh81" },
      ],
    },
    {
      id: "dorm-result-writing-notice",
      title: "기숙사 선발 발표 & 글쓰기 평가 플랫폼 공지 확인",
      shortTitle: "기숙사 발표·글쓰기 공지",
      category: "required",
      start: "2027-02-15",
      end: "2027-02-15",
      timeNote: "11:00 발표",
      source: "합격자 안내 p.14,19",
      details: [
        "관악학생생활관 선발결과 발표: 02.15(월) 11:00 생활관 홈페이지 확인.",
        "신입생 글쓰기 평가 플랫폼 및 부정방지 전용 브라우저 설치 방법 공지: 학부대학(snuc.snu.ac.kr) 및 마이스누 학사공지 확인.",
      ],
      links: [
        { label: "생활관 결과 확인", url: "http://snudorm.snu.ac.kr" },
        { label: "글쓰기 공지 확인", url: "https://snuc.snu.ac.kr" },
      ],
    },
    {
      id: "dorm-reg",
      title: "관악학생생활관(기숙사) 합격자 등록",
      shortTitle: "기숙사 합격자 등록",
      category: "conditional",
      start: "2027-02-15",
      end: "2027-02-19",
      timeNote: "평일 10:00~17:00 (2.15는 11:00~)",
      source: "합격자 안내 p.19~20",
      details: [
        "02.15(월) 11:00~17:00, 02.16(화)~02.19(금) 평일 10:00~17:00 등록 (900동 서류접수처).",
        "결핵(흉부 X-ray)·홍역 예방접종 확인서 등 필수 건강서류는 1월 생활관 상세 공지에서 사전 확인하세요.",
      ],
      links: [{ label: "관악학생생활관", url: "http://snudorm.snu.ac.kr" }],
    },
    {
      id: "exam-results-sci",
      title: "영어·수학 특별시험 성적 확인 (& 물리·화학 응시)",
      shortTitle: "영·수 성적 / 물·화 응시",
      category: "required",
      start: "2027-02-18",
      end: "2027-02-18",
      timeNote: "수학 12:00 / 영어 16:00",
      source: "합격자 안내 p.8~9,12~13",
      details: [
        "수학 성적 발표: 12:00 (수리과학부 특별시험 안내 홈페이지).",
        "영어(TEPS) 성적 발표: 16:00 (teps.or.kr 로그인 → 답안지 기재 4자리 비밀번호 입력).",
        "(선택 희망자만) 화학 특별시험 13:30~14:30 · 물리 특별시험 15:00~16:30 (자연대 28동 예정, 결과 2.24 17:00 발표).",
      ],
      links: [
        { label: "TEPS 성적 확인", url: "https://www.teps.or.kr" },
        { label: "수학 성적 확인", url: "http://taoffice.math.snu.ac.kr/board/index.php?mid=page_cbgh81" },
      ],
    },
    {
      id: "course-reg",
      title: "2027학년도 1학기 신입생 수강신청",
      shortTitle: "1학기 신입생 수강신청",
      category: "required",
      start: "2027-02-19",
      end: "2027-02-24",
      timeNote: "신입생 수강신청 기간",
      source: "합격자 안내 p.9,16~17",
      details: [
        "영어(TEPS)·수학 특별시험 결과와 첨단융합학부 이수규정에 맞춰 1학기 교과목을 수강신청합니다.",
        "대학 글쓰기 1은 글쓰기 평가 응시 여부와 무관하게 신청 가능합니다(대학 글쓰기 1·2 동시수강 금지).",
      ],
      links: [{ label: "서울대 수강신청", url: "https://sugang.snu.ac.kr" }],
    },
    {
      id: "orig-docs",
      title: "온라인 업로드 서류 원본 제출 (해당자)",
      shortTitle: "서류 원본 제출",
      category: "conditional",
      start: "2027-02-19",
      end: "2027-02-26",
      timeNote: "평일 10:00~18:00",
      source: "합격자 안내 p.1",
      details: [
        "수시 지원 시 온라인 업로드로 서류를 제출한 최종등록자만 해당합니다.",
        "원서접수 사이트에서 발송용 봉투 겉표지를 출력·부착해 우편 또는 방문 제출합니다.",
        "제출처: (08826) 서울시 관악구 관악로 1 서울대학교 입학본부 150동 401호. 미제출·상이 시 합격 취소 가능.",
      ],
      links: [{ label: "서울대 입학본부", url: "https://admission.snu.ac.kr/" }],
    },
    {
      id: "exam-writing",
      title: "신입생 글쓰기 평가 (온라인 1회 응시)",
      shortTitle: "글쓰기 평가 (택1)",
      category: "required",
      start: "2027-02-22",
      end: "2027-02-25",
      timeNote: "2.22(월) 또는 2.25(목) 14:00~16:30",
      source: "합격자 안내 p.8,14~15",
      details: [
        "02.22(월) 14:00~16:30 또는 02.25(목) 14:00~16:30 양일 중 선택하여 1회 온라인 응시(별도 접수 불필요).",
        "논술형 글쓰기(1,800~2,000자) · 생성형 AI 활용 금지 · 부정방지 전용 브라우저 사전 설치(2.15 공지 확인).",
        "미응시 시 2027-2학기~2028-1학기 '대학 글쓰기 2' 수강신청 제한 및 전담 튜터 상담 1회 필수(결과 4월 중 마이스누 확인).",
      ],
      links: [{ label: "학부대학 공지", url: "https://snuc.snu.ac.kr" }],
    },
    {
      id: "dorm-movein",
      title: "관악학생생활관(기숙사) 입주 (예정)",
      shortTitle: "기숙사 입주 (예정)",
      category: "conditional",
      start: "2027-02-25",
      end: "2027-02-27",
      timeNote: "배정 동 조교실 방문 입주",
      source: "합격자 안내 p.19",
      details: [
        "배정 동 조교실 방문 입주 예정(상세 일정 및 반입 품목은 1월 생활관 본 공지 확인).",
      ],
      links: [{ label: "관악학생생활관", url: "http://snudorm.snu.ac.kr" }],
    },
    {
      id: "semester-start",
      title: "2027학년도 1학기 개강 및 수강신청 변경기간",
      shortTitle: "1학기 개강 · 수강변경",
      category: "required",
      start: "2027-03-02",
      end: "2027-03-08",
      timeNote: "03.02(화) 개강",
      source: "합격자 안내 p.9",
      details: [
        "2027학년도 1학기 개강(03.02 화) 및 수강신청 변경기간(03.02~03.08) 동안 최종 시간표를 확정합니다.",
      ],
      links: [{ label: "마이스누 포털", url: "https://my.snu.ac.kr" }],
    },
  ];

  // ---------- Date Utilities (Timezone-safe YYYY-MM-DD) ----------
  function toDateStr(year, month, day) {
    return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  function parseDateStr(str) {
    const [y, m, d] = str.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function addDays(str, delta) {
    const dt = parseDateStr(str);
    dt.setDate(dt.getDate() + delta);
    return toDateStr(dt.getFullYear(), dt.getMonth() + 1, dt.getDate());
  }

  function diffDays(aStr, bStr) {
    const a = Date.UTC(...aStr.split("-").map((v, i) => (i === 1 ? Number(v) - 1 : Number(v))));
    const b = Date.UTC(...bStr.split("-").map((v, i) => (i === 1 ? Number(v) - 1 : Number(v))));
    return Math.round((b - a) / 86400000);
  }

  function getTodayStr() {
    const now = new Date();
    return toDateStr(now.getFullYear(), now.getMonth() + 1, now.getDate());
  }

  const WEEKDAY_KR = ["일", "월", "화", "수", "목", "금", "토"];

  function formatShortDate(str) {
    const [, m, d] = str.split("-");
    const wd = WEEKDAY_KR[parseDateStr(str).getDay()];
    return `${m}.${d}(${wd})`;
  }

  function formatRangeLabel(ev) {
    if (ev.start === ev.end) return formatShortDate(ev.start);
    return `${formatShortDate(ev.start)} ~ ${formatShortDate(ev.end)}`;
  }

  function formatFullKoreanDate(str) {
    const [y, m, d] = str.split("-").map(Number);
    const wd = WEEKDAY_KR[parseDateStr(str).getDay()];
    return `${y}년 ${m}월 ${d}일 (${wd})`;
  }

  function getDdayInfo(ev, todayStr) {
    if (todayStr < ev.start) {
      const days = diffDays(todayStr, ev.start);
      return {
        text: `D-${days}`,
        cls: days <= 5 ? "urgent" : "",
        status: "upcoming",
      };
    }
    if (todayStr >= ev.start && todayStr <= ev.end) {
      const left = diffDays(todayStr, ev.end);
      if (left === 0) return { text: "오늘 마감", cls: "urgent", status: "ongoing" };
      return { text: `진행 중 (마감 D-${left})`, cls: left <= 2 ? "urgent" : "ongoing", status: "ongoing" };
    }
    return { text: "종료", cls: "", status: "past" };
  }

  // ---------- State ----------
  const todayStr = getTodayStr();
  let doneSet = loadDoneState();

  function getInitialMonthKey() {
    const ym = todayStr.slice(0, 7);
    if (MONTHS.some((m) => m.key === ym)) return ym;
    if (todayStr < "2026-12-01") return "2026-12";
    return "2027-02";
  }

  const state = {
    view: "month", // "month" | "all-months" | "list"
    monthKey: getInitialMonthKey(),
    filter: "all", // "all" | "required" | "conditional" | "optional"
    search: "",
    hideDone: false,
    compactLong: true,
    selectedDate: MONTHS.some((m) => m.key === todayStr.slice(0, 7)) ? todayStr : null,
    selectedEventId: null,
  };

  function loadDoneState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? new Set(arr) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveDoneState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...doneSet]));
    } catch {
      // ignore storage quota / private mode errors
    }
  }

  function toggleDone(eventId) {
    if (doneSet.has(eventId)) doneSet.delete(eventId);
    else doneSet.add(eventId);
    saveDoneState();
    renderAll();
  }

  // ---------- Filtering ----------
  function getFilteredEvents() {
    const q = state.search.trim().toLowerCase();
    return EVENTS.filter((ev) => {
      if (state.filter !== "all" && ev.category !== state.filter) return false;
      if (state.hideDone && doneSet.has(ev.id)) return false;
      if (q) {
        const hay = `${ev.title} ${ev.shortTitle} ${ev.timeNote || ""} ${ev.details.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  // ---------- Calendar Grid Builder (True Multi-Day Spanning Layout) ----------
  function buildMonthWeeks(year, month) {
    const firstStr = toDateStr(year, month, 1);
    const firstDayOfWeek = parseDateStr(firstStr).getDay(); // 0=Sun..6=Sat
    const daysInMonth = new Date(year, month, 0).getDate();
    const totalCells = Math.ceil((firstDayOfWeek + daysInMonth) / 7) * 7;
    const gridStart = addDays(firstStr, -firstDayOfWeek);

    const weeks = [];
    for (let w = 0; w < totalCells / 7; w++) {
      const days = [];
      for (let c = 0; c < 7; c++) {
        const dateStr = addDays(gridStart, w * 7 + c);
        const mNum = Number(dateStr.slice(5, 7));
        days.push({
          dateStr,
          dayNum: Number(dateStr.slice(8, 10)),
          col: c,
          isOutside: mNum !== month,
          isToday: dateStr === todayStr,
          holiday: HOLIDAYS[dateStr] || null,
        });
      }
      weeks.push({
        start: days[0].dateStr,
        end: days[6].dateStr,
        days,
      });
    }
    return weeks;
  }

  /**
   * Expand events into visual bars for the calendar grid.
   * When compactLong is ON, long-term events (> 2 weeks) are shown in the month's top banner
   * AND represented on the calendar grid as crisp Start ("시작") and End ("마감") markers.
   */
  function buildGridSegments(events) {
    const segs = [];
    for (const ev of events) {
      if (state.compactLong && ev.longTerm) {
        segs.push({
          ev,
          start: ev.start,
          end: ev.start,
          tag: "시작",
          isMarker: true,
        });
        segs.push({
          ev,
          start: ev.end,
          end: ev.end,
          tag: ev.id === "pre-univ-study" ? "종료" : "마감",
          isMarker: true,
        });
      } else {
        segs.push({
          ev,
          start: ev.start,
          end: ev.end,
          tag: "",
          isMarker: false,
        });
      }
    }
    return segs;
  }

  /**
   * Pack overlapping event segments within a single week row into non-overlapping lanes.
   */
  function layoutWeekLanes(week, segments) {
    const weekItems = [];
    for (const seg of segments) {
      if (seg.end < week.start || seg.start > week.end) continue;
      const clampedStart = seg.start < week.start ? week.start : seg.start;
      const clampedEnd = seg.end > week.end ? week.end : seg.end;
      const startCol = diffDays(week.start, clampedStart); // 0..6
      const endCol = diffDays(week.start, clampedEnd); // 0..6
      weekItems.push({
        ...seg,
        startCol,
        endCol,
        span: endCol - startCol + 1,
        contLeft: seg.start < week.start,
        contRight: seg.end > week.end,
      });
    }

    // Sort: earlier start first, then longer span first, then required before optional
    const catRank = { required: 0, conditional: 1, optional: 2 };
    weekItems.sort((a, b) => {
      if (a.startCol !== b.startCol) return a.startCol - b.startCol;
      if (b.span !== a.span) return b.span - a.span;
      return catRank[a.ev.category] - catRank[b.ev.category];
    });

    const lanes = [];
    for (const item of weekItems) {
      let placed = false;
      for (const lane of lanes) {
        const last = lane[lane.length - 1];
        if (last.endCol < item.startCol) {
          lane.push(item);
          placed = true;
          break;
        }
      }
      if (!placed) lanes.push([item]);
    }
    return lanes;
  }

  function renderLongBanner(container, year, month, events, onSelectEvent) {
    if (!state.compactLong) {
      container.hidden = true;
      container.innerHTML = "";
      return;
    }
    const monthStart = toDateStr(year, month, 1);
    const monthEnd = toDateStr(year, month, new Date(year, month, 0).getDate());
    const longEvents = events.filter(
      (ev) => ev.longTerm && ev.end >= monthStart && ev.start <= monthEnd
    );

    if (longEvents.length === 0) {
      container.hidden = true;
      container.innerHTML = "";
      return;
    }

    container.hidden = false;
    container.innerHTML = "";

    const title = document.createElement("p");
    title.className = "long-banner-title";
    title.textContent = "📌 이달에 걸쳐 진행되는 장기 일정 (달력 내 시작·마감일 별도 표시)";
    container.appendChild(title);

    const wrap = document.createElement("div");
    wrap.className = "long-banner-items";

    for (const ev of longEvents) {
      const btn = document.createElement("button");
      btn.type = "button";
      const isDone = doneSet.has(ev.id);
      btn.className = `long-pill cat-${ev.category}${isDone ? " is-done" : ""}`;
      btn.innerHTML = `
        <span>${isDone ? "✓ " : ""}${escapeHtml(ev.shortTitle)}</span>
        <span class="lp-range">${formatShortDate(ev.start)} ~ ${formatShortDate(ev.end)}</span>
      `;
      btn.addEventListener("click", () => onSelectEvent(ev));
      wrap.appendChild(btn);
    }

    container.appendChild(wrap);
  }

  function renderMonthGrid(container, year, month, events, options) {
    const { onSelectDate, onSelectEvent, highlightSelected } = options;
    const weeks = buildMonthWeeks(year, month);
    const segments = buildGridSegments(events);

    container.innerHTML = "";

    for (const week of weeks) {
      const weekEl = document.createElement("div");
      weekEl.className = "cal-week";
      weekEl.setAttribute("role", "row");

      // 1. Background clickable day cells
      const bgLayer = document.createElement("div");
      bgLayer.className = "cal-week-bg";
      for (const d of week.days) {
        const cell = document.createElement("div");
        cell.className = "cal-day-bg";
        if (d.isOutside) cell.classList.add("is-outside");
        if (d.isToday) cell.classList.add("is-today");
        if (highlightSelected && state.selectedDate === d.dateStr) {
          cell.classList.add("is-selected");
        }
        cell.setAttribute("role", "gridcell");
        cell.setAttribute("aria-label", formatFullKoreanDate(d.dateStr));
        cell.addEventListener("click", () => onSelectDate(d.dateStr));
        bgLayer.appendChild(cell);
      }
      weekEl.appendChild(bgLayer);

      // 2. Date number & holiday header row
      const datesLayer = document.createElement("div");
      datesLayer.className = "cal-week-dates";
      for (const d of week.days) {
        const head = document.createElement("div");
        head.className = "cal-date-head";
        if (d.isOutside) head.classList.add("is-outside");
        if (d.col === 0) head.classList.add("is-sun");
        if (d.col === 6) head.classList.add("is-sat");
        if (d.holiday) head.classList.add("is-holiday");
        if (d.isToday) head.classList.add("is-today");

        const numSpan = document.createElement("span");
        numSpan.className = "date-num";
        numSpan.textContent = d.dayNum === 1 && d.isOutside ? `${Number(d.dateStr.slice(5, 7))}/${d.dayNum}` : String(d.dayNum);
        head.appendChild(numSpan);

        if (d.holiday) {
          const holSpan = document.createElement("span");
          holSpan.className = "holiday-label";
          holSpan.textContent = d.holiday;
          head.appendChild(holSpan);
        }
        datesLayer.appendChild(head);
      }
      weekEl.appendChild(datesLayer);

      // 3. Spanning event bars
      const lanes = layoutWeekLanes(week, segments);
      if (lanes.length > 0) {
        const evLayer = document.createElement("div");
        evLayer.className = "cal-week-events";

        for (const lane of lanes) {
          const laneEl = document.createElement("div");
          laneEl.className = "cal-event-lane";

          for (const item of lane) {
            const isDone = doneSet.has(item.ev.id);
            const bar = document.createElement("button");
            bar.type = "button";
            bar.className = `cal-event-bar cat-${item.ev.category}`;
            if (isDone) bar.classList.add("is-done");
            if (item.isMarker) bar.classList.add("is-marker");
            if (item.contLeft) bar.classList.add("cont-left");
            if (item.contRight) bar.classList.add("cont-right");
            if (highlightSelected && state.selectedEventId === item.ev.id) {
              bar.classList.add("is-active-event");
            }
            bar.style.gridColumn = `${item.startCol + 1} / span ${item.span}`;
            bar.title = `${item.ev.title} (${formatRangeLabel(item.ev)})`;

            const tagHtml = item.tag
              ? `<span class="ev-tag">${escapeHtml(item.tag)}</span>`
              : isDone
                ? `<span class="ev-tag">✓</span>`
                : "";
            bar.innerHTML = `${tagHtml}<span class="ev-label">${escapeHtml(item.ev.shortTitle)}</span>`;
            bar.addEventListener("click", (e) => {
              e.stopPropagation();
              onSelectEvent(item.ev);
            });
            laneEl.appendChild(bar);
          }
          evLayer.appendChild(laneEl);
        }
        weekEl.appendChild(evLayer);
      }

      container.appendChild(weekEl);
    }
  }

  // ---------- Detail Cards & Inspector ----------
  function createDetailCard(ev) {
    const isDone = doneSet.has(ev.id);
    const cat = CATEGORY_META[ev.category];
    const dday = getDdayInfo(ev, todayStr);

    const card = document.createElement("article");
    card.className = `detail-card cat-${ev.category}${isDone ? " is-done" : ""}`;

    const linksHtml = (ev.links || [])
      .map(
        (lk) =>
          `<a class="ext-link-btn" href="${lk.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(lk.label)} ↗</a>`
      )
      .join("");

    card.innerHTML = `
      <div class="detail-top">
        <div class="detail-badges">
          <span class="badge ${cat.badgeClass}">${cat.label}</span>
          ${isDone ? `<span class="badge badge-done">완료</span>` : `<span class="badge badge-dday ${dday.cls}">${dday.text}</span>`}
        </div>
      </div>
      <h4 class="detail-title">${escapeHtml(ev.title)}</h4>
      <div class="detail-date-box">
        <span>📅 ${formatRangeLabel(ev)}</span>
        ${ev.timeNote ? `<span class="detail-date-sub">· ${escapeHtml(ev.timeNote)}</span>` : ""}
      </div>
      <ul class="detail-notes">
        ${ev.details.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
      </ul>
      ${linksHtml ? `<div class="detail-links">${linksHtml}</div>` : ""}
      <div class="detail-footer">
        <span class="source-tag">${escapeHtml(ev.source)}</span>
        <button type="button" class="done-toggle-btn${isDone ? " is-done" : ""}">
          ${isDone ? "✓ 완료됨 (취소)" : "☐ 완료 체크"}
        </button>
      </div>
    `;

    card.querySelector(".done-toggle-btn").addEventListener("click", () => {
      toggleDone(ev.id);
    });

    return card;
  }

  function renderInspector(events) {
    const kickerEl = document.getElementById("inspectorKicker");
    const titleEl = document.getElementById("inspectorTitle");
    const bodyEl = document.getElementById("inspectorBody");
    bodyEl.innerHTML = "";

    // Case 1: Specific Event Selected
    if (state.selectedEventId) {
      const ev = EVENTS.find((e) => e.id === state.selectedEventId);
      if (ev) {
        kickerEl.textContent = "선택된 일정 상세";
        titleEl.textContent = ev.shortTitle;
        bodyEl.appendChild(createDetailCard(ev));

        // Show other events overlapping the same start date or month
        const backBtn = document.createElement("button");
        backBtn.type = "button";
        backBtn.className = "action-btn";
        backBtn.style.alignSelf = "flex-start";
        backBtn.textContent = "← 이달 전체 일정 목록 보기";
        backBtn.addEventListener("click", () => {
          state.selectedEventId = null;
          state.selectedDate = null;
          renderAll();
        });
        bodyEl.appendChild(backBtn);
        return;
      }
    }

    // Case 2: Specific Date Selected
    if (state.selectedDate) {
      const hol = HOLIDAYS[state.selectedDate];
      kickerEl.textContent = hol ? `선택된 날짜 · ${hol}` : "선택된 날짜 일정";
      titleEl.textContent = formatFullKoreanDate(state.selectedDate);

      const dayEvents = events.filter(
        (ev) => ev.start <= state.selectedDate && ev.end >= state.selectedDate
      );

      if (dayEvents.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-state";
        empty.textContent = "이 날짜에는 해당하는 입학 준비 일정이 없습니다.";
        bodyEl.appendChild(empty);
      } else {
        for (const ev of dayEvents) {
          bodyEl.appendChild(createDetailCard(ev));
        }
      }

      const backBtn = document.createElement("button");
      backBtn.type = "button";
      backBtn.className = "action-btn";
      backBtn.style.alignSelf = "flex-start";
      backBtn.textContent = "← 이달 전체 일정 보기";
      backBtn.addEventListener("click", () => {
        state.selectedDate = null;
        renderAll();
      });
      bodyEl.appendChild(backBtn);
      return;
    }

    // Case 3: Default — Monthly Summary List for Current Month
    const mInfo = MONTHS.find((m) => m.key === state.monthKey);
    const monthStart = toDateStr(mInfo.year, mInfo.month, 1);
    const monthEnd = toDateStr(mInfo.year, mInfo.month, new Date(mInfo.year, mInfo.month, 0).getDate());
    const monthEvents = events.filter((ev) => ev.end >= monthStart && ev.start <= monthEnd);

    kickerEl.textContent = `${mInfo.label} 요약`;
    titleEl.textContent = `이달의 일정 (${monthEvents.length}건)`;

    if (monthEvents.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "현재 필터 조건에 해당하는 이달의 일정이 없습니다.";
      bodyEl.appendChild(empty);
      return;
    }

    const listWrap = document.createElement("div");
    listWrap.className = "month-summary-list";

    for (const ev of monthEvents) {
      const isDone = doneSet.has(ev.id);
      const cat = CATEGORY_META[ev.category];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `mini-event-item${isDone ? " is-done" : ""}`;
      btn.innerHTML = `
        <div class="mini-event-top">
          <span>${formatRangeLabel(ev)}</span>
          <span class="badge ${isDone ? "badge-done" : cat.badgeClass}">${isDone ? "완료" : cat.label}</span>
        </div>
        <div class="mini-event-name">${escapeHtml(ev.title)}</div>
      `;
      btn.addEventListener("click", () => {
        state.selectedEventId = ev.id;
        state.selectedDate = null;
        renderAll();
      });
      listWrap.appendChild(btn);
    }

    bodyEl.appendChild(listWrap);
  }

  // ---------- Modal (for 4-Month View or Quick Inspect) ----------
  const modalBackdrop = document.getElementById("detailModalBackdrop");
  const modalKicker = document.getElementById("modalKicker");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  let activeModalContext = null;

  function openModalForEvent(ev) {
    activeModalContext = { type: "event", id: ev.id };
    modalKicker.textContent = "일정 상세 안내";
    modalTitle.textContent = ev.shortTitle;
    modalBody.innerHTML = "";
    modalBody.appendChild(createDetailCard(ev));
    modalBackdrop.hidden = false;
  }

  function openModalForDate(dateStr, events) {
    activeModalContext = { type: "date", dateStr };
    const hol = HOLIDAYS[dateStr];
    modalKicker.textContent = hol ? `날짜별 일정 · ${hol}` : "날짜별 일정";
    modalTitle.textContent = formatFullKoreanDate(dateStr);
    modalBody.innerHTML = "";

    const dayEvents = events.filter((ev) => ev.start <= dateStr && ev.end >= dateStr);
    if (dayEvents.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "이 날짜에는 해당하는 입학 준비 일정이 없습니다.";
      modalBody.appendChild(empty);
    } else {
      for (const ev of dayEvents) {
        modalBody.appendChild(createDetailCard(ev));
      }
    }
    modalBackdrop.hidden = false;
  }

  function refreshModalIfOpen(events) {
    if (modalBackdrop.hidden || !activeModalContext) return;
    if (activeModalContext.type === "event") {
      const ev = EVENTS.find((e) => e.id === activeModalContext.id);
      if (ev) openModalForEvent(ev);
    } else if (activeModalContext.type === "date") {
      openModalForDate(activeModalContext.dateStr, events);
    }
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    activeModalContext = null;
  }

  // ---------- Views Rendering ----------
  function renderSummary() {
    document.getElementById("todayBadge").textContent = `오늘 ${formatFullKoreanDate(todayStr)}`;

    const requiredEvents = EVENTS.filter((e) => e.category === "required");
    const reqDone = requiredEvents.filter((e) => doneSet.has(e.id)).length;
    const totalDone = EVENTS.filter((e) => doneSet.has(e.id)).length;
    const pct = Math.round((reqDone / requiredEvents.length) * 100);

    document.getElementById("requiredProgressText").textContent = `${reqDone} / ${requiredEvents.length}`;
    document.getElementById("progressBarFill").style.width = `${pct}%`;
    document.getElementById("progressBarTrack").setAttribute("aria-valuenow", String(pct));
    document.getElementById("totalProgressText").textContent = `전체 ${EVENTS.length}개 일정 중 ${totalDone}개 완료 (${pct}% 필수 달성)`;

    // Update category filter counts
    document.querySelector('[data-count="all"]').textContent = String(EVENTS.length);
    document.querySelector('[data-count="required"]').textContent = String(requiredEvents.length);
    document.querySelector('[data-count="conditional"]').textContent = String(
      EVENTS.filter((e) => e.category === "conditional").length
    );
    document.querySelector('[data-count="optional"]').textContent = String(
      EVENTS.filter((e) => e.category === "optional").length
    );

    // Next upcoming / active required event
    const nextReq = requiredEvents.find((ev) => !doneSet.has(ev.id) && ev.end >= todayStr)
      || requiredEvents.find((ev) => !doneSet.has(ev.id));

    const nextTitleEl = document.getElementById("nextEventTitle");
    const nextMetaEl = document.getElementById("nextEventMeta");
    const nextDdayEl = document.getElementById("nextEventDday");

    if (!nextReq) {
      nextDdayEl.textContent = "모두 완료!";
      nextDdayEl.className = "dday-chip is-done";
      nextTitleEl.textContent = "🎉 모든 필수 입학 일정을 완료했습니다!";
      nextMetaEl.textContent = "서울대학교 2027학년도 입학을 축하합니다.";
      nextTitleEl.onclick = null;
    } else {
      const info = getDdayInfo(nextReq, todayStr);
      nextDdayEl.textContent = info.text;
      nextDdayEl.className = `dday-chip${info.status === "ongoing" ? " is-active" : ""}`;
      nextTitleEl.textContent = nextReq.title;
      nextMetaEl.textContent = `${formatRangeLabel(nextReq)}${nextReq.timeNote ? ` · ${nextReq.timeNote}` : ""}`;
      nextTitleEl.onclick = () => jumpToEvent(nextReq.id);
    }
  }

  function renderMonthView(events) {
    const mIdx = MONTHS.findIndex((m) => m.key === state.monthKey);
    const mInfo = MONTHS[mIdx];

    document.getElementById("currentMonthTitle").textContent = mInfo.label;
    document.getElementById("prevMonthBtn").disabled = mIdx <= 0;
    document.getElementById("nextMonthBtn").disabled = mIdx >= MONTHS.length - 1;

    document.querySelectorAll(".month-tab").forEach((btn) => {
      const active = btn.dataset.month === state.monthKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    renderLongBanner(
      document.getElementById("monthLongBanner"),
      mInfo.year,
      mInfo.month,
      events,
      (ev) => {
        state.selectedEventId = ev.id;
        state.selectedDate = null;
        renderAll();
        if (window.innerWidth <= 1060) openModalForEvent(ev);
      }
    );

    renderMonthGrid(
      document.getElementById("monthCalendarGrid"),
      mInfo.year,
      mInfo.month,
      events,
      {
        highlightSelected: true,
        onSelectDate: (dateStr) => {
          const clickedMonth = dateStr.slice(0, 7);
          if (clickedMonth !== state.monthKey && MONTHS.some((m) => m.key === clickedMonth)) {
            state.monthKey = clickedMonth;
          }
          state.selectedDate = dateStr;
          state.selectedEventId = null;
          renderAll();
          if (window.innerWidth <= 1060) openModalForDate(dateStr, events);
        },
        onSelectEvent: (ev) => {
          state.selectedEventId = ev.id;
          state.selectedDate = null;
          renderAll();
          if (window.innerWidth <= 1060) openModalForEvent(ev);
        },
      }
    );

    renderInspector(events);
  }

  function renderAllMonthsView(events) {
    const container = document.getElementById("allMonthsContainer");
    container.innerHTML = "";

    for (const mInfo of MONTHS) {
      const monthStart = toDateStr(mInfo.year, mInfo.month, 1);
      const monthEnd = toDateStr(mInfo.year, mInfo.month, new Date(mInfo.year, mInfo.month, 0).getDate());
      const activeCount = events.filter((ev) => ev.end >= monthStart && ev.start <= monthEnd).length;

      const card = document.createElement("article");
      card.className = "card all-month-card";

      const header = document.createElement("div");
      header.className = "all-month-header";
      header.innerHTML = `
        <h3>${mInfo.label}</h3>
        <span class="all-month-count">일정 ${activeCount}건</span>
      `;
      card.appendChild(header);

      const banner = document.createElement("div");
      banner.className = "long-banner";
      renderLongBanner(banner, mInfo.year, mInfo.month, events, (ev) => openModalForEvent(ev));
      card.appendChild(banner);

      const weekdays = document.createElement("div");
      weekdays.className = "cal-weekdays";
      weekdays.innerHTML = `
        <div class="wd sun">일</div>
        <div class="wd">월</div>
        <div class="wd">화</div>
        <div class="wd">수</div>
        <div class="wd">목</div>
        <div class="wd">금</div>
        <div class="wd sat">토</div>
      `;
      card.appendChild(weekdays);

      const grid = document.createElement("div");
      grid.className = "cal-weeks";
      renderMonthGrid(grid, mInfo.year, mInfo.month, events, {
        highlightSelected: false,
        onSelectDate: (dateStr) => openModalForDate(dateStr, events),
        onSelectEvent: (ev) => openModalForEvent(ev),
      });
      card.appendChild(grid);

      container.appendChild(card);
    }
  }

  function renderListView(events) {
    const container = document.getElementById("listContainer");
    container.innerHTML = "";

    if (events.length === 0) {
      container.innerHTML = `<div class="empty-state">현재 필터 조건에 해당하는 일정이 없습니다.</div>`;
      return;
    }

    for (const mInfo of MONTHS) {
      const groupEvents = events.filter((ev) => ev.start.slice(0, 7) === mInfo.key);
      if (groupEvents.length === 0) continue;

      const group = document.createElement("section");
      group.className = "list-month-group";
      group.innerHTML = `<h3 class="list-month-heading">${mInfo.label}</h3>`;

      for (const ev of groupEvents) {
        const isDone = doneSet.has(ev.id);
        const cat = CATEGORY_META[ev.category];
        const dday = getDdayInfo(ev, todayStr);

        const item = document.createElement("article");
        item.className = `list-item cat-${ev.category}${isDone ? " is-done" : ""}`;

        const linksHtml = (ev.links || [])
          .map(
            (lk) =>
              `<a class="ext-link-btn" href="${lk.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(lk.label)} ↗</a>`
          )
          .join("");

        item.innerHTML = `
          <div class="list-date-col">
            <span class="list-date-main">${formatRangeLabel(ev)}</span>
            ${ev.timeNote ? `<span class="list-date-sub">${escapeHtml(ev.timeNote)}</span>` : ""}
            <span class="source-tag">${escapeHtml(ev.source)}</span>
          </div>
          <div class="list-body-col">
            <div class="list-title-row">
              <input type="checkbox" class="list-check" ${isDone ? "checked" : ""} aria-label="${escapeHtml(ev.title)} 완료 체크" />
              <div style="flex:1">
                <div class="detail-badges" style="margin-bottom:5px">
                  <span class="badge ${cat.badgeClass}">${cat.label}</span>
                  ${isDone ? `<span class="badge badge-done">완료</span>` : `<span class="badge badge-dday ${dday.cls}">${dday.text}</span>`}
                </div>
                <h4 class="detail-title">${escapeHtml(ev.title)}</h4>
              </div>
            </div>
            <ul class="detail-notes">
              ${ev.details.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
            </ul>
            ${linksHtml ? `<div class="detail-links">${linksHtml}</div>` : ""}
          </div>
        `;

        item.querySelector(".list-check").addEventListener("change", () => toggleDone(ev.id));
        group.appendChild(item);
      }

      container.appendChild(group);
    }
  }

  function renderAll() {
    const events = getFilteredEvents();
    renderSummary();

    const monthSec = document.getElementById("monthViewSection");
    const allSec = document.getElementById("allMonthsViewSection");
    const listSec = document.getElementById("listViewSection");

    monthSec.hidden = state.view !== "month";
    allSec.hidden = state.view !== "all-months";
    listSec.hidden = state.view !== "list";

    document.querySelectorAll(".view-btn").forEach((btn) => {
      const active = btn.dataset.view === state.view;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (state.view === "month") renderMonthView(events);
    else if (state.view === "all-months") renderAllMonthsView(events);
    else renderListView(events);

    refreshModalIfOpen(events);
  }

  function jumpToEvent(eventId) {
    const ev = EVENTS.find((e) => e.id === eventId);
    if (!ev) return;
    state.view = "month";
    state.monthKey = ev.start.slice(0, 7);
    state.selectedEventId = ev.id;
    state.selectedDate = null;
    if (state.filter !== "all" && state.filter !== ev.category) {
      state.filter = "all";
      syncFilterButtons();
    }
    renderAll();
    document.getElementById("monthViewSection").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function syncFilterButtons() {
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      const active = btn.dataset.filter === state.filter;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  // ---------- ICS Export ----------
  function exportToICS() {
    const escapeICS = (s) =>
      String(s)
        .replace(/\\/g, "\\\\")
        .replace(/\n/g, "\\n")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;");

    const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//SNU 2027 Admission Calendar//KO",
      "CALSCALE:GREGORIAN",
      "X-WR-CALNAME:서울대학교 2027 입학 준비 일정",
    ];

    for (const ev of EVENTS) {
      const dtStart = ev.start.replace(/-/g, "");
      // RFC 5545 all-day DTEND is exclusive (+1 day)
      const dtEnd = addDays(ev.end, 1).replace(/-/g, "");
      const catLabel = CATEGORY_META[ev.category].label;
      const desc = [
        ev.timeNote ? `[시간/비고] ${ev.timeNote}` : "",
        ...ev.details,
        ...(ev.links || []).map((l) => `${l.label}: ${l.url}`),
        `출처: ${ev.source}`,
      ]
        .filter(Boolean)
        .join("\n");

      lines.push(
        "BEGIN:VEVENT",
        `UID:snu2027-${ev.id}@miyeog08.github.io`,
        `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${dtStart}`,
        `DTEND;VALUE=DATE:${dtEnd}`,
        `SUMMARY:${escapeICS(`[${catLabel}] ${ev.title}`)}`,
        `DESCRIPTION:${escapeICS(desc)}`,
        "END:VEVENT"
      );
    }

    lines.push("END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "SNU-2027-Schedule.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------- Event Wiring ----------
  function bindEvents() {
    // View switcher
    document.querySelectorAll(".view-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        renderAll();
      });
    });

    // Category filters
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.dataset.filter;
        syncFilterButtons();
        renderAll();
      });
    });

    // Month tabs
    document.querySelectorAll(".month-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.monthKey = btn.dataset.month;
        state.selectedDate = null;
        state.selectedEventId = null;
        renderAll();
      });
    });

    // Prev / Next month arrows
    document.getElementById("prevMonthBtn").addEventListener("click", () => {
      const idx = MONTHS.findIndex((m) => m.key === state.monthKey);
      if (idx > 0) {
        state.monthKey = MONTHS[idx - 1].key;
        state.selectedDate = null;
        state.selectedEventId = null;
        renderAll();
      }
    });

    document.getElementById("nextMonthBtn").addEventListener("click", () => {
      const idx = MONTHS.findIndex((m) => m.key === state.monthKey);
      if (idx < MONTHS.length - 1) {
        state.monthKey = MONTHS[idx + 1].key;
        state.selectedDate = null;
        state.selectedEventId = null;
        renderAll();
      }
    });

    // Search
    document.getElementById("searchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderAll();
    });

    // Checkboxes
    document.getElementById("hideDoneToggle").addEventListener("change", (e) => {
      state.hideDone = e.target.checked;
      renderAll();
    });

    document.getElementById("compactLongToggle").addEventListener("change", (e) => {
      state.compactLong = e.target.checked;
      renderAll();
    });

    // Today jump
    document.getElementById("jumpTodayBtn").addEventListener("click", () => {
      state.view = "month";
      state.monthKey = getInitialMonthKey();
      state.selectedDate = MONTHS.some((m) => m.key === todayStr.slice(0, 7)) ? todayStr : null;
      state.selectedEventId = null;
      renderAll();
    });

    // Milestone quick jumps
    document.querySelectorAll("[data-jump-event]").forEach((btn) => {
      btn.addEventListener("click", () => jumpToEvent(btn.dataset.jumpEvent));
    });

    // Export ICS & Print
    document.getElementById("exportIcsBtn").addEventListener("click", exportToICS);
    document.getElementById("printBtn").addEventListener("click", () => window.print());

    // Reset done
    document.getElementById("resetDoneBtn").addEventListener("click", () => {
      if (doneSet.size === 0) return;
      if (window.confirm("저장된 완료 체크 기록을 모두 초기화할까요?")) {
        doneSet.clear();
        saveDoneState();
        renderAll();
      }
    });

    // Modal closing
    document.getElementById("closeModalBtn").addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modalBackdrop.hidden) closeModal();
    });
  }

  bindEvents();
  renderAll();
})();
