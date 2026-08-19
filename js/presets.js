// 한국 연구/학술 분야별 고품질 샘플 데이터 프리셋
const RESEARCH_PRESETS = [
  {
    id: "preset-ai-llm",
    name: "🤖 멀티모달 LLM 한국어 추론 고도화 연구",
    category: "인공지능 / 소프트웨어",
    title: "도메인 특화 지식 증강 기반 멀티모달 초거대 언어모델의 한국어 심층 추론 프레임워크 개발",
    titleEn: "Development of Korean In-Depth Reasoning Framework for Multimodal LLMs with Domain Knowledge Augmentation",
    field: "AI · 자연어처리",
    status: "진행 중", // 계획, 진행 중, 논문 투고, 완료, 특허 출원
    statusColor: "blue",
    pi: "김서연 교수",
    piRole: "연구책임자 (PI)",
    coResearchers: "이민우 박사과정, 박준형 석사, 정다은 연구원",
    organization: "한국과학기술원 (KAIST)",
    lab: "지능형 언어 및 멀티모달 연구실 (ILM Lab)",
    grantOrg: "과학기술정보통신부 · 정보통신기획평가원 (IITP)",
    grantNumber: "2024-RS-00389211",
    periodStart: "2024-03-01",
    periodEnd: "2026-12-31",
    budget: "15.8억 원",
    trl: 5, // 1~9
    trlLabel: "TRL 5 (확정된 시작품 제작 및 성능 평가)",
    
    abstract: "본 연구는 법률·의료·공학 등 전문 도메인에서 한국어 고유의 문맥과 복합 다이어그램·표를 동시에 이해하고 논리적 오류 없이 단계별 추론(Chain-of-Thought)을 수행하는 차세대 멀티모달 파운데이션 모델을 구축합니다.",
    methodology: "• 계층적 지식 그래프 기반 RAG(검색 증강 생성) 파이프라인\n• 한국어 시각-언어 정렬을 위한 50만 건 규모 다중모달 정밀 지시 튜닝\n• 비판적 추론 검증을 위한 강화학습(DPO/RLHF) 최적화",
    contributions: [
      "한국어 멀티모달 복합 추론 벤치마크(Kor-M2Reason) 1위 달성 (정확도 89.4%)",
      "전문 도메인 환각(Hallucination) 발생률 기존 SOTA 모델 대비 64% 저감",
      "경량화 온디바이스 추론 엔진 개발로 초당 토큰 처리 속도 2.8배 가속"
    ],
    expectedImpact: "전문가 보조 AI 시스템 국산화 및 한국어 특화 생성형 AI 생태계 글로벌 경쟁력 확보",
    
    tags: ["LLM", "Multimodal", "Vision-Language", "RAG", "한국어AI", "Reasoning"],
    projectUrl: "https://github.com/example/korean-multimodal-reasoning",
    doi: "10.1145/3613904.3642109",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80",
    imageCaption: "지식 증강 기반 멀티모달 정렬 및 단계별 심층 추론 아키텍처",
    
    // 디자인 기본값
    template: "paper", // paper, grant, tech, badge, lab
    colorTheme: "navy", // navy, purple, emerald, crimson, amber, slate, cyber
    aspectRatio: "16:9", // 16:9, 4:3, 1:1, 2:3
    fontStyle: "sans", // sans, serif, mono
    bgPattern: "grid" // clean, grid, dots, glass
  },
  {
    id: "preset-bio-nano",
    name: "🧬 표적 항암 나노 약물전달체 개발",
    category: "바이오 / 의약",
    title: "종양 미세환경 감응형 스마트 나노 입자를 이용한 표적 항암제 정밀 전달 및 병용 면역 치료 기술",
    titleEn: "Tumor Microenvironment-Responsive Smart Nanoparticles for Precision Targeted Chemotherapy and Combination Immunotherapy",
    field: "바이오 · 나노의학",
    status: "특허 출원",
    statusColor: "emerald",
    pi: "최원석 박사",
    piRole: "수석연구원",
    coResearchers: "한지혜 선임연구원, 윤상혁 박사, 강민정 연구원",
    organization: "한국화학연구원 (KRICT)",
    lab: "스마트 바이오의약 융합연구단",
    grantOrg: "한국연구재단 (NRF) · 바이오·의료기술개발사업",
    grantNumber: "NRF-2023M3A9E4098231",
    periodStart: "2023-09-01",
    periodEnd: "2026-08-31",
    budget: "24.0억 원",
    trl: 4,
    trlLabel: "TRL 4 (실험실 환경에서의 시작품/생체 외 검증)",
    
    abstract: "기존 항암제의 전신 독성 한계를 극복하기 위해, 암세포 특이적 산성 환경(pH 6.5)과 과발현 효소에만 선택적으로 반응하여 약물을 방출하는 생체적합성 지질-고분자 하이브리드 나노 캐리어를 개발합니다.",
    methodology: "• pH/글루타치온(GSH) 듀얼 감응형 가교 결합 고분자 합성\n• 면역관문억제제 및 화학요법제 동시 봉입(봉입효율 > 92%)\n• 동소이식 종양 동물 모델에서의 생체 내 분포 및 항종양 효능 평가",
    contributions: [
      "정상 조직 대비 종양 내 약물 축적률 8.5배 향상 및 전신 부작용 70% 감소",
      "삼중음성유방암(TNBC) 동물 모델에서 종양 완전 관해율(CR) 42% 달성",
      "국내 특허 3건 등록 및 미국/유럽 특허 출원 완료"
    ],
    expectedImpact: "난치성 고형암 표적 치료의 새로운 패러다임 제시 및 국내 제약사 기술이전 추진",
    
    tags: ["Nanomedicine", "Drug Delivery", "Immunotherapy", "Cancer", "바이오의약"],
    projectUrl: "https://doi.org/10.1016/j.biomaterials.2024.122501",
    doi: "10.1016/j.biomaterials.2024.122501",
    imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=80",
    imageCaption: "종양 미세환경 반응성 나노입자의 표적 방출 메커니즘",
    
    template: "grant",
    colorTheme: "emerald",
    aspectRatio: "16:9",
    fontStyle: "sans",
    bgPattern: "glass"
  },
  {
    id: "preset-energy-battery",
    name: "⚡ 차세대 전고체 배터리 고체전해질",
    category: "에너지 / 신소재",
    title: "초고이온전도성 황화물계 고체전해질 및 계면 안정화 설계를 통한 고에너지밀도 전고체 리튬전지 개발",
    titleEn: "Development of High-Energy-Density All-Solid-State Lithium Batteries via Ultra-High Ionic Conductive Sulfide Electrolytes and Interface Stabilization",
    field: "에너지 · 이차전지",
    status: "논문 투고",
    statusColor: "purple",
    pi: "장현우 교수",
    piRole: "연구단장 (Center Director)",
    coResearchers: "오승재 박사후연구원, 송예린 석박통합, 임태현 연구원",
    organization: "서울대학교 에너지신소재연구소",
    lab: "차세대 에너지재료 연구실 (NextGen Energy Lab)",
    grantOrg: "산업통상자원부 · 한국산업기술기획평가원 (KEIT)",
    grantNumber: "20019842",
    periodStart: "2022-04-01",
    periodEnd: "2025-12-31",
    budget: "32.5억 원",
    trl: 6,
    trlLabel: "TRL 6 (유사 환경에서의 시스템 시작품 성능 검증)",
    
    abstract: "폭발 위험이 없는 차세대 전고체 배터리의 상용화를 위해, 상온 이온전도도 15 mS/cm 이상의 아지로다이트(Argyrodite) 구조 황화물 고체전해질 대량 합성 공정과 리튬 음극 계면 열화 억제 원천기술을 확보합니다.",
    methodology: "• 원자 치환 설계를 통한 결정 격자 결함 제어 및 이온 확산 경로 극대화\n• 고체전해질-양극 복합체 계면 원자층 증착(ALD) 보호막 형성\n• 1Ah급 파우치형 전고체 셀 제조 및 1,000사이클 가혹 수명 시험",
    contributions: [
      "상온 이온전도도 16.2 mS/cm 달성 (세계 최고 수준 공인 시험 성적서 획득)",
      "1,000회 충방전 후 용량 유지율 88.5% (기존 대비 25%p 개선)",
      "대기 수분 노출 시 유독성 황화수소(H2S) 가스 발생량 80% 저감"
    ],
    expectedImpact: "전기차 주행거리 800km 이상 구현 및 K-배터리 글로벌 초격차 기술 리더십 공고화",
    
    tags: ["전고체배터리", "Solid-State Battery", "고체전해질", "이차전지", "신소재"],
    projectUrl: "https://www.nature.com/articles/s41560-example",
    doi: "10.1038/s41560-024-01582-x",
    imageUrl: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1000&q=80",
    imageCaption: "황화물계 고체전해질 결정 구조 및 리튬 계면 전하 이동 분석",
    
    template: "tech",
    colorTheme: "amber",
    aspectRatio: "16:9",
    fontStyle: "sans",
    bgPattern: "grid"
  },
  {
    id: "preset-robot-slam",
    name: "🚘 악천후 자율주행 융합 SLAM 시스템",
    category: "로봇 / 스마트모빌리티",
    title: "폭우·폭설 극한 환경에서의 강인한 위치 인식 및 3차원 정밀 지도 작성을 위한 4D 레이더-라이다-비전 센서 융합 SLAM",
    titleEn: "Robust 4D Radar-LiDAR-Vision Sensor Fusion SLAM for Extreme Weather Autonomous Navigation and 3D High-Definition Mapping",
    field: "로봇 · 자율주행",
    status: "완료",
    statusColor: "purple",
    pi: "황도진 책임연구원",
    piRole: "프로젝트 리더",
    coResearchers: "신재민 선임연구원, 배수진 연구원, 류승호 엔지니어",
    organization: "한국전자통신연구원 (ETRI)",
    lab: "자율지능모빌리티연구실",
    grantOrg: "과학기술정보통신부 · 국가과학기술연구회 (NST)",
    grantNumber: "CAP-21-04-ETRI",
    periodStart: "2021-01-01",
    periodEnd: "2024-06-30",
    budget: "18.2억 원",
    trl: 7,
    trlLabel: "TRL 7 (실제 환경에서의 시스템 성능 검증/시범 운용)",
    
    abstract: "안개, 폭우, 야간 등 기존 광학/라이다 센서가 무력화되는 조건에서도 투과력이 우수한 4D 이미징 레이더와 딥러닝 기반 센서 융합 알고리즘을 결합하여 오차 5cm 이내의 연속 위치 추정이 가능한 실시간 SLAM 엔진을 구현했습니다.",
    methodology: "• 다중 모달리티 불확실성 적응형 칼만 필터 및 인자 그래프(Factor Graph) 최적화\n• 악천후 노이즈 필터링을 위한 시간적 일관성 포인트 클라우드 신경망\n• 도로 실주행 5,000km 데이터셋 구축 및 실시간 임베디드 보드 실증",
    contributions: [
      "시정거리 10m 이하 농무 환경에서 위치 오차 4.2cm 달성 (업계 최고 수준)",
      "NVIDIA Drive 플랫폼에서 초당 30fps 실시간 고정밀 매핑 연산 검증",
      "오픈소스 데이터셋 및 벤치마크 공개 (GitHub 1.2k Stars 기록)"
    ],
    expectedImpact: "레벨 4/5 완전 자율주행 상용화 및 국방 무인 수색 차량 핵심 센서 모듈 적용",
    
    tags: ["SLAM", "Sensor Fusion", "4D Radar", "Autonomous Driving", "LiDAR"],
    projectUrl: "https://github.com/example/radar-lidar-fusion-slam",
    doi: "10.1109/TRO.2024.3382910",
    imageUrl: "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?auto=format&fit=crop&w=1000&q=80",
    imageCaption: "4D 이미징 레이더 및 라이다 융합 3차원 포인트 클라우드 매핑",
    
    template: "badge",
    colorTheme: "crimson",
    aspectRatio: "16:9",
    fontStyle: "sans",
    bgPattern: "grid"
  }
];

// TRL 단계별 공식 한국어 정의
const TRL_DEFINITIONS = {
  1: { stage: "기초연구", name: "기초 이론/개념 정립", desc: "기초 원리 관찰 및 보고, 연구 아이디어 및 수학적 개념 확립" },
  2: { stage: "기초연구", name: "기술 개념 및 응용 방안 확립", desc: "기술의 실용적 응용 가능성 도출, 기본 프로토콜 수립" },
  3: { stage: "응용연구", name: "개념 검증 (Proof of Concept)", desc: "실험실 규모의 분석 및 실험적 특성 증명 (PoC 완료)" },
  4: { stage: "응용연구", name: "실험실 부품/시스템 검증", desc: "실험실 환경에서의 기본 시작품 제작 및 주요 파라미터 검증" },
  5: { stage: "개발연구", name: "유사 환경 시작품 검증", desc: "주요 부품들의 통합 및 모의 환경에서의 성능 평가" },
  6: { stage: "개발연구", name: "유사 환경 시스템 실증", desc: "실제 운용 환경과 유사한 조건에서 엔지니어링 모델(EM) 성능 실증" },
  7: { stage: "상용화", name: "실제 환경 시스템 시작품 시연", desc: "실제 운용 환경에서 완성형 프로토타입 시연 및 공인 시험" },
  8: { stage: "상용화", name: "제품 인증 및 표준화", desc: "최종 제품 수준의 시험 평가, 공인 인증 획득 및 양산 설계" },
  9: { stage: "사업화", name: "사업화 및 상용 운용", desc: "실제 시장 출시, 양산 및 성공적인 상업 운용 완료" }
};
