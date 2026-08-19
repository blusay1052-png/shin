// SciCard Studio - 메인 애플리케이션 제어 및 상태 관리 모듈

const App = {
  // 기본 초기 상태
  state: {
    project: {
      id: "project-" + Date.now(),
      title: "도메인 특화 지식 증강 기반 멀티모달 초거대 언어모델의 한국어 심층 추론 프레임워크 개발",
      titleEn: "Development of Korean In-Depth Reasoning Framework for Multimodal LLMs with Domain Knowledge Augmentation",
      field: "AI · 자연어처리",
      status: "진행 중",
      pi: "김서연 교수",
      piRole: "연구책임자 (PI)",
      coResearchers: "이민우 박사과정, 박준형 석사, 정다은 연구원",
      organization: "한국과학기술원 (KAIST)",
      lab: "지능형 언어 및 멀티모달 연구실 (ILM Lab)",
      grantOrg: "과학기술정보통신부 · IITP",
      grantNumber: "2024-RS-00389211",
      budget: "15.8억 원",
      periodStart: "2024-03-01",
      periodEnd: "2026-12-31",
      trl: 5,
      abstract: "본 연구는 법률·의료·공학 등 전문 도메인에서 한국어 고유의 문맥과 복합 다이어그램·표를 동시에 이해하고 논리적 오류 없이 단계별 추론(Chain-of-Thought)을 수행하는 차세대 멀티모달 파운데이션 모델을 구축합니다.",
      methodology: "• 계층적 지식 그래프 기반 RAG(검색 증강 생성) 파이프라인\n• 한국어 시각-언어 정렬을 위한 50만 건 규모 다중모달 정밀 지시 튜닝\n• 비판적 추론 검증을 위한 강화학습(DPO/RLHF) 최적화",
      contributions: [
        "한국어 멀티모달 복합 추론 벤치마크(Kor-M2Reason) 1위 달성 (정확도 89.4%)",
        "전문 도메인 환각(Hallucination) 발생률 기존 SOTA 모델 대비 64% 저감",
        "경량화 온디바이스 추론 엔진 개발로 초당 토큰 처리 속도 2.8배 가속"
      ],
      expectedImpact: "전문가 보조 AI 시스템 국산화 및 한국어 특화 생성형 AI 생태계 글로벌 경쟁력 확보",
      tags: ["LLM", "Multimodal", "Vision-Language", "RAG", "한국어AI"],
      projectUrl: "https://github.com/example/korean-multimodal-reasoning",
      doi: "10.1145/3613904.3642109",
      imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80",
      imageCaption: "지식 증강 기반 멀티모달 정렬 및 단계별 심층 추론 아키텍처",
      template: "paper",
      colorTheme: "navy",
      aspectRatio: "16:9",
      fontStyle: "sans",
      bgPattern: "grid"
    },
    zoom: 1.0,
    savedProjects: []
  },

  // 초기화 진입점
  init() {
    this.loadSavedProjects();
    this.bindEvents();
    this.populateFormFromState();
    this.renderTRLGuideModal();
    this.renderPresetsModal();
    this.renderCard();
    this.fitCardToScreen();

    // 창 크기 변경 시 자동 리사이징 맞춤
    window.addEventListener("resize", () => this.fitCardToScreen());
  },

  // 로컬 스토리지에서 저장된 프로젝트 목록 로드
  loadSavedProjects() {
    try {
      const stored = localStorage.getItem("scicard_saved_projects");
      if (stored) {
        this.state.savedProjects = JSON.parse(stored);
      }
      this.updateSavedCountBadge();
    } catch (e) {
      console.warn("로컬 저장소 로드 실패:", e);
    }
  },

  // 저장 개수 뱃지 갱신
  updateSavedCountBadge() {
    const badge = document.getElementById("saved-count-badge");
    if (badge) {
      badge.textContent = this.state.savedProjects.length;
    }
  },

  // 현재 프로젝트 로컬 스토리지에 저장
  saveCurrentProject() {
    const p = this.state.project;
    if (!p.title || p.title.trim() === "") {
      Exporter.showToast("연구 프로젝트 제목을 입력해주세요.", "error");
      return;
    }

    const existingIdx = this.state.savedProjects.findIndex((item) => item.id === p.id);
    const projectToSave = {
      ...p,
      updatedAt: new Date().toISOString()
    };

    if (existingIdx >= 0) {
      this.state.savedProjects[existingIdx] = projectToSave;
    } else {
      this.state.savedProjects.unshift(projectToSave);
    }

    localStorage.setItem("scicard_saved_projects", JSON.stringify(this.state.savedProjects));
    this.updateSavedCountBadge();
    Exporter.triggerConfetti();
    Exporter.showToast("💾 내 보관함에 카드가 안전하게 저장되었습니다!", "success");
  },

  // 폼 입력값을 현재 상태로 동기화
  syncFormToState() {
    const p = this.state.project;
    p.title = document.getElementById("field-title")?.value || "";
    p.titleEn = document.getElementById("field-titleEn")?.value || "";
    p.field = document.getElementById("field-field")?.value || "";
    p.status = document.getElementById("field-status")?.value || "진행 중";
    p.pi = document.getElementById("field-pi")?.value || "";
    p.piRole = document.getElementById("field-piRole")?.value || "";
    p.organization = document.getElementById("field-organization")?.value || "";
    p.lab = document.getElementById("field-lab")?.value || "";
    p.coResearchers = document.getElementById("field-coResearchers")?.value || "";
    p.grantOrg = document.getElementById("field-grantOrg")?.value || "";
    p.grantNumber = document.getElementById("field-grantNumber")?.value || "";
    p.budget = document.getElementById("field-budget")?.value || "";
    p.periodStart = document.getElementById("field-periodStart")?.value || "";
    p.periodEnd = document.getElementById("field-periodEnd")?.value || "";
    p.trl = parseInt(document.getElementById("field-trl")?.value || "5", 10);
    p.abstract = document.getElementById("field-abstract")?.value || "";
    p.methodology = document.getElementById("field-methodology")?.value || "";

    p.contributions = [
      document.getElementById("field-contribution-1")?.value || "",
      document.getElementById("field-contribution-2")?.value || "",
      document.getElementById("field-contribution-3")?.value || ""
    ];

    p.expectedImpact = document.getElementById("field-expectedImpact")?.value || "";
    
    const rawTags = document.getElementById("field-tags")?.value || "";
    p.tags = rawTags.split(",").map((t) => t.trim()).filter(Boolean);

    p.doi = document.getElementById("field-doi")?.value || "";
    p.projectUrl = document.getElementById("field-projectUrl")?.value || "";
    p.imageUrl = document.getElementById("field-imageUrl")?.value || "";
    p.imageCaption = document.getElementById("field-imageCaption")?.value || "";
    p.aspectRatio = document.getElementById("field-aspectRatio")?.value || "16:9";
    p.bgPattern = document.getElementById("field-bgPattern")?.value || "grid";
    p.fontStyle = document.getElementById("field-fontStyle")?.value || "sans";

    this.renderCard();
  },

  // 현재 상태를 폼 입력 요소들에 채우기
  populateFormFromState() {
    const p = this.state.project;
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val || "";
    };

    setVal("field-title", p.title);
    setVal("field-titleEn", p.titleEn);
    setVal("field-field", p.field);
    setVal("field-status", p.status || "진행 중");
    setVal("field-pi", p.pi);
    setVal("field-piRole", p.piRole);
    setVal("field-organization", p.organization);
    setVal("field-lab", p.lab);
    setVal("field-coResearchers", p.coResearchers);
    setVal("field-grantOrg", p.grantOrg);
    setVal("field-grantNumber", p.grantNumber);
    setVal("field-budget", p.budget);
    setVal("field-periodStart", p.periodStart);
    setVal("field-periodEnd", p.periodEnd);
    setVal("field-trl", p.trl || 5);
    setVal("field-abstract", p.abstract);
    setVal("field-methodology", p.methodology);

    if (p.contributions) {
      setVal("field-contribution-1", p.contributions[0]);
      setVal("field-contribution-2", p.contributions[1]);
      setVal("field-contribution-3", p.contributions[2]);
    }

    setVal("field-expectedImpact", p.expectedImpact);
    setVal("field-tags", (p.tags || []).join(", "));
    setVal("field-doi", p.doi);
    setVal("field-projectUrl", p.projectUrl);
    setVal("field-imageUrl", p.imageUrl);
    setVal("field-imageCaption", p.imageCaption);
    setVal("field-aspectRatio", p.aspectRatio || "16:9");
    setVal("field-bgPattern", p.bgPattern || "grid");
    setVal("field-fontStyle", p.fontStyle || "sans");

    // TRL 설명 박스 갱신
    this.updateTRLDisplay(p.trl || 5);

    // 템플릿 및 컬러 버튼 상태 업데이트
    this.updateActiveTemplateButton(p.template || "paper");
    this.updateActiveColorButton(p.colorTheme || "navy");

    // 이미지 제거 버튼 표시 여부
    const btnRemoveImg = document.getElementById("btn-remove-image");
    if (btnRemoveImg) {
      btnRemoveImg.classList.toggle("hidden", !p.imageUrl);
    }
  },

  // TRL 슬라이더 텍스트 갱신
  updateTRLDisplay(level) {
    const trlBadge = document.getElementById("trl-badge-value");
    const trlTitle = document.getElementById("trl-stage-title");
    const trlDesc = document.getElementById("trl-stage-desc");

    const def = TRL_DEFINITIONS[level] || TRL_DEFINITIONS[1];
    if (trlBadge) trlBadge.textContent = `TRL ${level}단계`;
    if (trlTitle) trlTitle.textContent = `TRL ${level}: ${def.name} (${def.stage})`;
    if (trlDesc) trlDesc.textContent = def.desc;
  },

  // 템플릿 버튼 활성화 스타일 갱신
  updateActiveTemplateButton(templateKey) {
    document.querySelectorAll(".tpl-btn").forEach((btn) => {
      const isMatch = btn.getAttribute("data-template") === templateKey;
      btn.classList.toggle("active", isMatch);
      btn.classList.toggle("border-blue-500", isMatch);
      btn.classList.toggle("bg-blue-500/10", isMatch);
      btn.classList.toggle("border-slate-800", !isMatch);
      btn.classList.toggle("bg-slate-950/60", !isMatch);
    });
  },

  // 컬러 버튼 활성화 스타일 갱신
  updateActiveColorButton(colorKey) {
    document.querySelectorAll(".color-btn").forEach((btn) => {
      const isMatch = btn.getAttribute("data-color") === colorKey;
      btn.classList.toggle("active", isMatch);
      btn.classList.toggle("border-blue-500", isMatch);
      btn.classList.toggle("border-slate-800", !isMatch);
    });
  },

  // 메인 카드 렌더링
  renderCard() {
    const p = this.state.project;
    const cardTarget = document.getElementById("research-card-export-target");
    if (!cardTarget) return;

    // 1. 카드 클래스 동적 설정 (비율, 테마, 패턴, 폰트)
    const ratioClass = `card-ratio-${(p.aspectRatio || "16:9").replace(":", "-")}`;
    const themeClass = `theme-${p.colorTheme || "navy"}`;
    const patternClass = `pattern-${p.bgPattern || "grid"}`;
    const fontClass = `font-style-${p.fontStyle || "sans"}`;

    cardTarget.className = `${themeClass} ${patternClass} ${fontClass} ${ratioClass} shadow-2xl rounded-2xl transition-all select-none`;

    // 2. 템플릿 HTML 주입
    cardTarget.innerHTML = TemplateEngine.render(p);

    // 3. QR 코드 생성 렌더링
    const qrContainers = cardTarget.querySelectorAll(".qr-container");
    qrContainers.forEach((container) => {
      const qrData = container.getAttribute("data-qr");
      if (qrData && typeof QRCode !== "undefined") {
        container.innerHTML = "";
        try {
          new QRCode(container, {
            text: qrData,
            width: 56,
            height: 56,
            colorDark: "#0f172a",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.M
          });
        } catch (qrErr) {
          console.warn("QR 생성 실패:", qrErr);
        }
      }
    });

    // 4. Lucide 아이콘 활성화
    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }

    // 5. 상단 비율 라벨 업데이트
    const ratioLabel = document.getElementById("current-ratio-label");
    if (ratioLabel) ratioLabel.textContent = p.aspectRatio || "16:9";
  },

  // 화면 크기에 맞게 카드 프리뷰 배율 자동 조절
  fitCardToScreen() {
    const container = document.getElementById("preview-outer-container");
    const viewport = document.getElementById("preview-viewport");
    const card = document.getElementById("research-card-export-target");
    if (!container || !viewport || !card) return;

    const availableWidth = container.clientWidth - 40;
    const availableHeight = container.clientHeight - 40;
    const cardWidth = card.offsetWidth || 1000;
    const cardHeight = card.offsetHeight || 562.5;

    const scaleW = availableWidth / cardWidth;
    const scaleH = availableHeight / cardHeight;
    const bestScale = Math.min(scaleW, scaleH, 1.0);

    this.state.zoom = Math.max(0.3, Math.min(bestScale, 1.2));
    this.applyZoom();
  },

  // 줌 적용
  applyZoom() {
    const viewport = document.getElementById("preview-viewport");
    const zoomText = document.getElementById("zoom-level-text");
    if (viewport) {
      viewport.style.transform = `scale(${this.state.zoom})`;
    }
    if (zoomText) {
      zoomText.textContent = `${Math.round(this.state.zoom * 100)}%`;
    }
  },

  // TRL 가이드 모달 내용 채우기
  renderTRLGuideModal() {
    const container = document.getElementById("trl-guide-content");
    if (!container) return;

    container.innerHTML = Object.entries(TRL_DEFINITIONS)
      .map(([level, item]) => `
        <div class="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start gap-3 hover:border-slate-700 transition">
          <div class="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 font-black text-sm flex items-center justify-center flex-shrink-0 border border-blue-500/30">
            ${level}
          </div>
          <div class="flex-1">
            <div class="flex items-center gap-2 mb-0.5">
              <span class="text-xs font-bold text-white">${item.name}</span>
              <span class="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 font-semibold">${item.stage}</span>
            </div>
            <p class="text-xs text-slate-400 leading-relaxed">${item.desc}</p>
          </div>
        </div>
      `)
      .join("");
  },

  // 프리셋 모달 내용 채우기
  renderPresetsModal() {
    const container = document.getElementById("presets-list-container");
    if (!container) return;

    container.innerHTML = RESEARCH_PRESETS.map((preset) => `
      <div class="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-blue-500/60 transition-all flex flex-col justify-between group">
        <div>
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
              ${preset.category}
            </span>
            <span class="text-[10px] font-mono text-slate-400">TRL ${preset.trl}단계</span>
          </div>
          <h4 class="text-sm font-bold text-white leading-snug group-hover:text-blue-400 transition-colors mb-1">
            ${preset.name}
          </h4>
          <p class="text-xs text-slate-400 line-clamp-2 mb-3">${preset.title}</p>
          <div class="text-[11px] text-slate-400">
            <span class="text-slate-300 font-semibold">${preset.pi}</span> (${preset.organization})
          </div>
        </div>
        <button data-preset-id="${preset.id}" class="btn-load-preset mt-3 w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md">
          <i data-lucide="download" class="w-3.5 h-3.5"></i> 이 연구 불러오기
        </button>
      </div>
    `).join("");

    // 프리셋 로드 버튼 이벤트 연결
    container.querySelectorAll(".btn-load-preset").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = btn.getAttribute("data-preset-id");
        const found = RESEARCH_PRESETS.find((p) => p.id === id);
        if (found) {
          this.state.project = JSON.parse(JSON.stringify(found));
          this.state.project.id = "project-" + Date.now();
          this.populateFormFromState();
          this.renderCard();
          this.fitCardToScreen();
          this.closeModal("modal-presets");
          Exporter.triggerConfetti();
          Exporter.showToast(`✨ '${found.name}' 프리셋을 불러왔습니다!`, "success");
        }
      });
    });

    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }
  },

  // 보관함 모달 렌더링
  renderLibraryModal(searchTerm = "") {
    const container = document.getElementById("library-list-container");
    const emptyMsg = document.getElementById("library-empty-msg");
    if (!container) return;

    const filtered = this.state.savedProjects.filter((p) => {
      if (!searchTerm) return true;
      const q = searchTerm.toLowerCase();
      return (
        (p.title && p.title.toLowerCase().includes(q)) ||
        (p.pi && p.pi.toLowerCase().includes(q)) ||
        (p.field && p.field.toLowerCase().includes(q)) ||
        (p.organization && p.organization.toLowerCase().includes(q))
      );
    });

    if (filtered.length === 0) {
      container.innerHTML = "";
      emptyMsg?.classList.remove("hidden");
      return;
    }

    emptyMsg?.classList.add("hidden");
    container.innerHTML = filtered.map((item) => `
      <div class="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between space-y-3">
        <div>
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300">
              ${item.field || "연구"}
            </span>
            <span class="text-[10px] text-slate-400">
              ${item.updatedAt ? new Date(item.updatedAt).toLocaleDateString() : ""}
            </span>
          </div>
          <h4 class="text-sm font-bold text-white line-clamp-2 mb-1 leading-snug">
            ${item.title || "제목 없음"}
          </h4>
          <p class="text-xs text-slate-400">${item.pi || "연구원"} · ${item.organization || "소속 미정"}</p>
        </div>

        <div class="flex items-center gap-1.5 pt-2 border-t border-slate-800/80">
          <button data-load-id="${item.id}" class="btn-lib-load flex-1 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition flex items-center justify-center gap-1">
            <i data-lucide="folder-open" class="w-3.5 h-3.5"></i> 열기
          </button>
          <button data-duplicate-id="${item.id}" class="btn-lib-dup p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition" title="복제">
            <i data-lucide="copy" class="w-3.5 h-3.5"></i>
          </button>
          <button data-delete-id="${item.id}" class="btn-lib-del p-1.5 rounded-lg bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-800/40 text-xs transition" title="삭제">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>
    `).join("");

    // 보관함 아이템 버튼들 이벤트 연결
    container.querySelectorAll(".btn-lib-load").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-load-id");
        const found = this.state.savedProjects.find((p) => p.id === id);
        if (found) {
          this.state.project = JSON.parse(JSON.stringify(found));
          this.populateFormFromState();
          this.renderCard();
          this.fitCardToScreen();
          this.closeModal("modal-library");
          Exporter.showToast("📂 프로젝트 카드를 불러왔습니다.", "success");
        }
      });
    });

    container.querySelectorAll(".btn-lib-dup").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-duplicate-id");
        const found = this.state.savedProjects.find((p) => p.id === id);
        if (found) {
          const duplicated = JSON.parse(JSON.stringify(found));
          duplicated.id = "project-" + Date.now();
          duplicated.title = `${duplicated.title} (사본)`;
          duplicated.updatedAt = new Date().toISOString();
          this.state.savedProjects.unshift(duplicated);
          localStorage.setItem("scicard_saved_projects", JSON.stringify(this.state.savedProjects));
          this.updateSavedCountBadge();
          this.renderLibraryModal(searchTerm);
          Exporter.showToast("📋 프로젝트 카드가 복제되었습니다.", "success");
        }
      });
    });

    container.querySelectorAll(".btn-lib-del").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-delete-id");
        if (confirm("정말로 이 연구 카드를 보관함에서 삭제하시겠습니까?")) {
          this.state.savedProjects = this.state.savedProjects.filter((p) => p.id !== id);
          localStorage.setItem("scicard_saved_projects", JSON.stringify(this.state.savedProjects));
          this.updateSavedCountBadge();
          this.renderLibraryModal(searchTerm);
          Exporter.showToast("🗑️ 카드가 삭제되었습니다.", "success");
        }
      });
    });

    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }
  },

  // 모달 열기/닫기 헬퍼
  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    }
  },

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }
  },

  // 이벤트 바인딩
  bindEvents() {
    // 1. 폼 탭 전환
    const tabButtons = document.querySelectorAll(".tab-btn");
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabButtons.forEach((b) => {
          b.classList.remove("active", "bg-blue-600", "text-white", "shadow-md");
          b.classList.add("text-slate-400");
        });
        btn.classList.add("active", "bg-blue-600", "text-white", "shadow-md");
        btn.classList.remove("text-slate-400");

        const targetTabId = btn.getAttribute("data-tab");
        document.querySelectorAll(".tab-content").forEach((content) => {
          content.classList.add("hidden");
        });
        document.getElementById(targetTabId)?.classList.remove("hidden");
      });
    });

    // 2. 폼 입력 실시간 반영 이벤트 (Debounced)
    let syncTimeout = null;
    const formInputIds = [
      "field-title", "field-titleEn", "field-field", "field-status", "field-pi", "field-piRole",
      "field-organization", "field-lab", "field-coResearchers", "field-grantOrg", "field-grantNumber",
      "field-budget", "field-periodStart", "field-periodEnd", "field-abstract", "field-methodology",
      "field-contribution-1", "field-contribution-2", "field-contribution-3", "field-expectedImpact",
      "field-tags", "field-doi", "field-projectUrl", "field-imageUrl", "field-imageCaption",
      "field-aspectRatio", "field-bgPattern", "field-fontStyle"
    ];

    formInputIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", () => {
          clearTimeout(syncTimeout);
          syncTimeout = setTimeout(() => this.syncFormToState(), 80);
        });
        el.addEventListener("change", () => this.syncFormToState());
      }
    });

    // 3. TRL 슬라이더 조절 이벤트
    const trlSlider = document.getElementById("field-trl");
    if (trlSlider) {
      trlSlider.addEventListener("input", (e) => {
        const val = parseInt(e.target.value, 10) || 1;
        this.updateTRLDisplay(val);
        this.state.project.trl = val;
        this.renderCard();
      });
    }

    // 4. 로컬 이미지 파일 업로드
    const imageUploadInput = document.getElementById("field-image-upload");
    if (imageUploadInput) {
      imageUploadInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (uploadEvt) => {
            const dataUrl = uploadEvt.target.result;
            this.state.project.imageUrl = dataUrl;
            const imgInput = document.getElementById("field-imageUrl");
            if (imgInput) imgInput.value = dataUrl;
            
            const btnRemove = document.getElementById("btn-remove-image");
            if (btnRemove) btnRemove.classList.remove("hidden");

            this.renderCard();
            Exporter.showToast("📷 이미지가 카드에 업로드되었습니다.", "success");
          };
          reader.readAsDataURL(file);
        }
      });
    }

    // 이미지 제거 버튼
    const btnRemoveImage = document.getElementById("btn-remove-image");
    if (btnRemoveImage) {
      btnRemoveImage.addEventListener("click", () => {
        this.state.project.imageUrl = "";
        const imgInput = document.getElementById("field-imageUrl");
        if (imgInput) imgInput.value = "";
        btnRemoveImage.classList.add("hidden");
        this.renderCard();
      });
    }

    // 5. 템플릿 선택 버튼 이벤트
    document.querySelectorAll(".tpl-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tpl = btn.getAttribute("data-template");
        this.state.project.template = tpl;
        this.updateActiveTemplateButton(tpl);
        this.renderCard();
      });
    });

    // 6. 컬러 테마 선택 버튼 이벤트
    document.querySelectorAll(".color-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const color = btn.getAttribute("data-color");
        this.state.project.colorTheme = color;
        this.updateActiveColorButton(color);
        this.renderCard();
      });
    });

    // 7. 상단 줌 컨트롤
    document.getElementById("btn-zoom-in")?.addEventListener("click", () => {
      this.state.zoom = Math.min(this.state.zoom + 0.1, 1.5);
      this.applyZoom();
    });

    document.getElementById("btn-zoom-out")?.addEventListener("click", () => {
      this.state.zoom = Math.max(this.state.zoom - 0.1, 0.3);
      this.applyZoom();
    });

    document.getElementById("btn-zoom-fit")?.addEventListener("click", () => {
      this.fitCardToScreen();
    });

    // 8. 내보내기 & 공유 버튼들
    document.getElementById("btn-copy-clipboard")?.addEventListener("click", () => {
      Exporter.copyImageToClipboard();
    });

    document.getElementById("btn-download-png")?.addEventListener("click", () => {
      const title = (this.state.project.title || "연구프로젝트").slice(0, 20);
      Exporter.downloadPNG(title, 2);
    });

    // PNG 해상도 옵션 드롭다운 토글
    const btnPngOptions = document.getElementById("btn-png-options");
    const pngMenu = document.getElementById("png-options-menu");
    if (btnPngOptions && pngMenu) {
      btnPngOptions.addEventListener("click", (e) => {
        e.stopPropagation();
        pngMenu.classList.toggle("hidden");
      });
      document.addEventListener("click", () => pngMenu.classList.add("hidden"));
    }

    document.querySelectorAll(".png-scale-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const scale = parseInt(btn.getAttribute("data-scale") || "2", 10);
        const title = (this.state.project.title || "연구프로젝트").slice(0, 20);
        Exporter.downloadPNG(title, scale);
        pngMenu?.classList.add("hidden");
      });
    });

    document.getElementById("btn-download-pdf")?.addEventListener("click", () => {
      const title = (this.state.project.title || "연구프로젝트").slice(0, 20);
      Exporter.downloadPDF(title);
    });

    document.getElementById("btn-save-project")?.addEventListener("click", () => {
      this.saveCurrentProject();
    });

    // 9. 모달 오픈 버튼들
    document.getElementById("btn-open-presets")?.addEventListener("click", () => {
      this.openModal("modal-presets");
    });

    document.getElementById("btn-open-library")?.addEventListener("click", () => {
      this.renderLibraryModal();
      this.openModal("modal-library");
    });

    document.getElementById("btn-open-trl-guide")?.addEventListener("click", () => {
      this.openModal("modal-trl-guide");
    });

    // 새 프로젝트 빈 카드 만들기
    document.getElementById("btn-new-card")?.addEventListener("click", () => {
      if (confirm("새로운 빈 연구 카드를 작성하시겠습니까? 현재 작성 중인 카드는 '저장' 버튼을 눌러 보관할 수 있습니다.")) {
        this.state.project = {
          id: "project-" + Date.now(),
          title: "",
          titleEn: "",
          field: "연구 분야",
          status: "진행 중",
          pi: "",
          piRole: "연구책임자 (PI)",
          coResearchers: "",
          organization: "",
          lab: "",
          grantOrg: "",
          grantNumber: "",
          budget: "",
          periodStart: "",
          periodEnd: "",
          trl: 3,
          abstract: "",
          methodology: "",
          contributions: ["", "", ""],
          expectedImpact: "",
          tags: [],
          projectUrl: "",
          doi: "",
          imageUrl: "",
          imageCaption: "",
          template: "paper",
          colorTheme: "navy",
          aspectRatio: "16:9",
          fontStyle: "sans",
          bgPattern: "grid"
        };
        this.populateFormFromState();
        this.renderCard();
        Exporter.showToast("✨ 새로운 빈 연구 카드가 생성되었습니다.", "success");
      }
    });

    // 모달 닫기 버튼들
    document.querySelectorAll(".modal-close").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[id^='modal-']").forEach((modal) => {
          modal.classList.add("hidden");
          modal.classList.remove("flex");
        });
      });
    });

    // 모달 바깥 배경 클릭 시 닫기
    document.querySelectorAll("[id^='modal-']").forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          modal.classList.add("hidden");
          modal.classList.remove("flex");
        }
      });
    });

    // 보관함 검색 인풋
    const libSearchInput = document.getElementById("library-search-input");
    if (libSearchInput) {
      libSearchInput.addEventListener("input", (e) => {
        this.renderLibraryModal(e.target.value);
      });
    }

    // JSON 내보내기 및 가져오기
    document.getElementById("btn-export-all-json")?.addEventListener("click", () => {
      Exporter.exportJSON(this.state.project);
    });

    const jsonImportInput = document.getElementById("input-import-json");
    if (jsonImportInput) {
      jsonImportInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
          Exporter.importJSON(file, (importedData) => {
            this.state.project = importedData;
            if (!this.state.project.id) {
              this.state.project.id = "project-" + Date.now();
            }
            this.populateFormFromState();
            this.renderCard();
            this.fitCardToScreen();
            this.closeModal("modal-library");
          });
        }
      });
    }
  }
};

// DOM 로드 완료 시 애플리케이션 시작
document.addEventListener("DOMContentLoaded", () => {
  App.init();
});
