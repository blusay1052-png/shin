// SciCard Studio - 연구프로젝트 카드 템플릿 렌더링 엔진

const TemplateEngine = {
  // 상태별 뱃지 컬러 클래스 반환
  getStatusBadgeClass(status) {
    switch (status) {
      case "진행 중":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "완료":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
      case "논문 투고":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      case "특허 출원":
        return "bg-amber-500/20 text-amber-400 border-amber-500/30";
      case "계획":
        return "bg-slate-500/20 text-slate-300 border-slate-500/30";
      default:
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
    }
  },

  // TRL 게이지 HTML 렌더링
  renderTRLGauge(trlLevel, compact = false) {
    const level = parseInt(trlLevel, 10) || 1;
    const def = TRL_DEFINITIONS[level] || TRL_DEFINITIONS[1];

    if (compact) {
      return `
        <div class="flex items-center gap-2 p-2 rounded-lg bg-black/20 border border-white/10">
          <div class="text-xs font-bold text-slate-300 flex items-center gap-1">
            <span class="w-2 h-2 rounded-full" style="background-color: var(--theme-primary)"></span>
            TRL ${level}단계
          </div>
          <div class="flex-1 flex gap-1 h-1.5">
            ${Array.from({ length: 9 }, (_, i) => i + 1)
              .map(
                (step) => `
                <div class="flex-1 rounded-full ${
                  step <= level
                    ? "shadow-sm"
                    : "bg-slate-700/50"
                }" style="${step <= level ? 'background-color: var(--theme-primary)' : ''}"></div>
              `
              )
              .join("")}
          </div>
          <span class="text-[10px] text-slate-400 font-medium">${def.stage}</span>
        </div>
      `;
    }

    return `
      <div class="p-3 rounded-xl bg-black/25 border border-white/10 backdrop-blur-sm">
        <div class="flex justify-between items-center mb-2">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-white/10 text-slate-200">
              기술성숙도
            </span>
            <span class="text-sm font-bold text-white flex items-center gap-1.5">
              <span class="inline-block w-2.5 h-2.5 rounded-full" style="background-color: var(--theme-primary)"></span>
              TRL ${level}단계 : ${def.name}
            </span>
          </div>
          <span class="text-xs px-2 py-0.5 rounded font-semibold" style="background-color: var(--theme-badge-bg); color: var(--theme-badge-text)">
            ${def.stage}
          </span>
        </div>
        
        <div class="flex items-center gap-1.5 h-2.5 mb-1.5">
          ${Array.from({ length: 9 }, (_, i) => i + 1)
            .map(
              (step) => `
              <div class="flex-1 h-full rounded-sm transition-all ${
                step <= level
                  ? "shadow-md"
                  : "bg-slate-800 border border-slate-700/40"
              }" style="${step <= level ? 'background-color: var(--theme-primary)' : ''}" title="TRL ${step}단계: ${TRL_DEFINITIONS[step].name}"></div>
            `
            )
            .join("")}
        </div>
        <p class="text-[11px] text-slate-300 line-clamp-1">${def.desc}</p>
      </div>
    `;
  },

  // 태그 리스트 HTML 렌더링
  renderTags(tags = []) {
    if (!tags || tags.length === 0) return "";
    return tags
      .map(
        (tag) => `
        <span class="tag-badge text-xs">
          #${tag.trim()}
        </span>
      `
      )
      .join(" ");
  },

  // 1. 학술 논문 & 연구 성과 카드 (Academic Paper Template)
  renderPaperTemplate(data) {
    const statusClass = this.getStatusBadgeClass(data.status);
    const tagsHtml = this.renderTags(data.tags);
    const trlHtml = this.renderTRLGauge(data.trl, true);

    const contributionsList = (data.contributions || [])
      .filter((c) => c && c.trim() !== "")
      .map(
        (c, idx) => `
        <li class="flex items-start gap-2.5 text-xs text-slate-200 leading-relaxed">
          <span class="flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5" style="background-color: var(--theme-badge-bg); color: var(--theme-badge-text)">
            ${idx + 1}
          </span>
          <span class="flex-1">${c}</span>
        </li>
      `
      )
      .join("");

    return `
      <div class="w-full h-full p-7 flex flex-col justify-between relative overflow-hidden rounded-2xl border" style="background: linear-gradient(135deg, var(--theme-bg-start), var(--theme-bg-end)); border-color: var(--theme-border);">
        <!-- 상단 헤더: 분야, 상태, 제목, 저자 -->
        <div>
          <div class="flex items-center justify-between gap-3 mb-3">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider" style="background-color: var(--theme-badge-bg); color: var(--theme-badge-text); border: 1px solid var(--theme-border)">
                ${data.field || "학술 연구"}
              </span>
              <span class="px-2.5 py-1 rounded-md text-xs font-semibold border ${statusClass}">
                ${data.status || "진행 중"}
              </span>
              ${data.grantOrg ? `
                <span class="text-xs text-slate-400 flex items-center gap-1">
                  <i data-lucide="award" class="w-3.5 h-3.5 inline text-amber-400"></i> ${data.grantOrg}
                </span>
              ` : ""}
            </div>
            ${data.doi ? `
              <div class="text-[11px] text-slate-400 font-mono flex items-center gap-1 bg-black/30 px-2.5 py-1 rounded-md border border-white/10">
                <span class="text-slate-400 font-bold">DOI:</span> ${data.doi}
              </div>
            ` : ""}
          </div>

          <h1 class="text-xl md:text-2xl font-extrabold text-white leading-snug tracking-tight mb-1.5">
            ${data.title || "연구 프로젝트 제목을 입력하세요"}
          </h1>
          ${data.titleEn ? `
            <h2 class="text-xs md:text-sm text-slate-300 font-medium mb-3 line-clamp-1 italic">
              ${data.titleEn}
            </h2>
          ` : ""}

          <!-- 연구진 및 소속 정보 -->
          <div class="flex items-center gap-4 text-xs text-slate-200 pb-3 border-b border-white/10 flex-wrap">
            <div class="flex items-center gap-1.5 font-bold text-white">
              <i data-lucide="user-check" class="w-3.5 h-3.5" style="color: var(--theme-accent)"></i>
              <span>${data.pi || "연구책임자"}</span>
              <span class="text-[11px] font-normal text-slate-400">(${data.piRole || "PI"})</span>
            </div>
            ${data.organization ? `
              <div class="flex items-center gap-1.5 text-slate-300">
                <i data-lucide="building" class="w-3.5 h-3.5 text-slate-400"></i>
                <span>${data.organization}</span>
                ${data.lab ? `<span class="text-slate-400">/ ${data.lab}</span>` : ""}
              </div>
            ` : ""}
            ${data.coResearchers ? `
              <div class="flex items-center gap-1 text-slate-400 text-[11px]">
                <i data-lucide="users" class="w-3 h-3 text-slate-400"></i>
                <span class="line-clamp-1">공동연구: ${data.coResearchers}</span>
              </div>
            ` : ""}
          </div>
        </div>

        <!-- 본문 그리드: 2컬럼 레이아웃 (연구 개요/방법론 vs 대표 이미지/핵심성과) -->
        <div class="grid grid-cols-12 gap-5 my-3 flex-1 items-stretch">
          <!-- 좌측: 연구 초록 및 방법론 (7 cols) -->
          <div class="col-span-7 flex flex-col justify-between space-y-3">
            <div class="p-3.5 rounded-xl bg-black/25 border border-white/10 flex-1">
              <div class="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider mb-1.5" style="color: var(--theme-accent)">
                <i data-lucide="file-text" class="w-3.5 h-3.5"></i> 연구 초록 및 배경 (Abstract)
              </div>
              <p class="text-xs text-slate-200 leading-relaxed line-clamp-4">
                ${data.abstract || "연구 배경 및 해결하고자 하는 문제, 핵심 기술적 접근법을 요약합니다."}
              </p>
            </div>

            <div class="p-3.5 rounded-xl bg-black/25 border border-white/10 flex-1">
              <div class="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider mb-1.5" style="color: var(--theme-accent)">
                <i data-lucide="cpu" class="w-3.5 h-3.5"></i> 핵심 연구 방법론 (Methodology)
              </div>
              <div class="text-xs text-slate-200 whitespace-pre-line leading-relaxed line-clamp-3">
                ${data.methodology || "• 계층적 분석 파이프라인\n• 핵심 알고리즘 설계 및 최적화"}
              </div>
            </div>
          </div>

          <!-- 우측: 대표 피규어/이미지 & 주요 성과 (5 cols) -->
          <div class="col-span-5 flex flex-col justify-between space-y-3">
            ${data.imageUrl ? `
              <div class="rounded-xl overflow-hidden border border-white/15 bg-black/40 flex-1 relative group flex flex-col">
                <img src="${data.imageUrl}" alt="연구 대표 이미지" class="w-full h-28 object-cover flex-1" />
                ${data.imageCaption ? `
                  <div class="p-1.5 bg-black/70 text-[10px] text-slate-300 text-center border-t border-white/10 line-clamp-1">
                    ${data.imageCaption}
                  </div>
                ` : ""}
              </div>
            ` : ""}

            <div class="p-3.5 rounded-xl bg-black/30 border border-white/10 flex-1 flex flex-col justify-center">
              <div class="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider mb-2" style="color: var(--theme-accent)">
                <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> 주요 핵심 성과 (Key Findings)
              </div>
              <ul class="space-y-2">
                ${contributionsList || "<li class='text-xs text-slate-400'>주요 연구 성과 3가지를 입력하세요.</li>"}
              </ul>
            </div>
          </div>
        </div>

        <!-- 하단 푸터: TRL 게이지, 키워드 태그, QR 코드 -->
        <div class="pt-3 border-t border-white/10 flex items-center justify-between gap-4">
          <div class="flex-1 space-y-1.5">
            ${trlHtml}
            <div class="flex items-center gap-1.5 flex-wrap pt-0.5">
              ${tagsHtml}
            </div>
          </div>

          <!-- QR 코드 영역 -->
          ${data.projectUrl || data.doi ? `
            <div class="flex items-center gap-3 bg-black/40 p-2 rounded-xl border border-white/15 flex-shrink-0">
              <div class="w-14 h-14 bg-white p-1 rounded-lg flex items-center justify-center qr-container" data-qr="${data.projectUrl || 'https://doi.org/' + data.doi}">
              </div>
              <div class="text-left pr-1">
                <div class="text-[10px] font-bold text-slate-300 uppercase">논문/자료 바로가기</div>
                <div class="text-[9px] text-slate-400 font-mono">Scan QR Code</div>
              </div>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  },

  // 2. 국가/기업 R&D 과제 요약 카드 (R&D Grant Template)
  renderGrantTemplate(data) {
    const statusClass = this.getStatusBadgeClass(data.status);
    const tagsHtml = this.renderTags(data.tags);
    const trlHtml = this.renderTRLGauge(data.trl, false);

    const contributionsList = (data.contributions || [])
      .filter((c) => c && c.trim() !== "")
      .map(
        (c, idx) => `
        <div class="flex items-start gap-2 text-xs text-slate-200">
          <span class="flex-shrink-0 w-4 h-4 rounded-md flex items-center justify-center text-[10px] font-bold" style="background-color: var(--theme-primary); color: white">
            ${idx + 1}
          </span>
          <span class="flex-1 leading-snug">${c}</span>
        </div>
      `
      )
      .join("");

    return `
      <div class="w-full h-full p-7 flex flex-col justify-between relative overflow-hidden rounded-2xl border" style="background: linear-gradient(135deg, var(--theme-bg-start), var(--theme-bg-end)); border-color: var(--theme-border);">
        <!-- 상단 헤더: 과제 번호, 지원기관, 총 연구비, 기간 -->
        <div>
          <div class="flex items-center justify-between gap-3 mb-2.5 pb-2.5 border-b border-white/10">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded text-xs font-black tracking-wider uppercase" style="background-color: var(--theme-primary); color: white">
                R&D 과제 리포트
              </span>
              <span class="px-2.5 py-0.5 rounded text-xs font-semibold border ${statusClass}">
                ${data.status || "진행 중"}
              </span>
              ${data.grantNumber ? `
                <span class="text-xs font-mono text-slate-400 bg-black/30 px-2 py-0.5 rounded border border-white/10">
                  과제번호: ${data.grantNumber}
                </span>
              ` : ""}
            </div>
            
            <div class="flex items-center gap-3 text-xs text-slate-300">
              ${data.budget ? `
                <div class="flex items-center gap-1 font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/30">
                  <i data-lucide="coins" class="w-3.5 h-3.5"></i>
                  <span>총 연구비: ${data.budget}</span>
                </div>
              ` : ""}
              ${data.periodStart && data.periodEnd ? `
                <div class="flex items-center gap-1 text-slate-400 bg-black/20 px-2 py-1 rounded border border-white/10">
                  <i data-lucide="calendar" class="w-3.5 h-3.5"></i>
                  <span>${data.periodStart} ~ ${data.periodEnd}</span>
                </div>
              ` : ""}
            </div>
          </div>

          <h1 class="text-xl md:text-2xl font-extrabold text-white leading-snug tracking-tight mb-2">
            ${data.title || "과제명을 입력하세요"}
          </h1>

          <!-- 주관기관 / 책임자 정보 바 -->
          <div class="grid grid-cols-4 gap-2 text-xs text-slate-300 p-2.5 rounded-xl bg-black/30 border border-white/10 mb-3">
            <div>
              <span class="text-slate-400 block text-[10px]">지원 부처/기관</span>
              <span class="font-bold text-white truncate block">${data.grantOrg || "과기정통부 / NRF"}</span>
            </div>
            <div>
              <span class="text-slate-400 block text-[10px]">주관 연구기관</span>
              <span class="font-bold text-white truncate block">${data.organization || "연구기관명"}</span>
            </div>
            <div>
              <span class="text-slate-400 block text-[10px]">연구책임자 (PI)</span>
              <span class="font-bold text-white truncate block" style="color: var(--theme-accent)">${data.pi || "책임연구자"}</span>
            </div>
            <div>
              <span class="text-slate-400 block text-[10px]">연구실 / 참여진</span>
              <span class="font-medium text-slate-300 truncate block">${data.lab || data.coResearchers || "-"}</span>
            </div>
          </div>
        </div>

        <!-- 본문 그리드: TRL 및 목표 vs 주요 성과 및 기대효과 -->
        <div class="grid grid-cols-12 gap-5 my-2 flex-1 items-stretch">
          <!-- 좌측: TRL 시각화 + 연구 배경 및 목표 (6 cols) -->
          <div class="col-span-6 flex flex-col justify-between space-y-2.5">
            ${trlHtml}

            <div class="p-3 rounded-xl bg-black/25 border border-white/10 flex-1">
              <div class="text-xs font-bold text-slate-200 mb-1 flex items-center gap-1.5">
                <i data-lucide="target" class="w-3.5 h-3.5 text-blue-400"></i> 연구 목적 및 해결 과제
              </div>
              <p class="text-xs text-slate-300 leading-relaxed line-clamp-3">
                ${data.abstract || "과제의 핵심 연구 목표 및 추진 배경을 기술합니다."}
              </p>
            </div>
          </div>

          <!-- 우측: 핵심 마일스톤 성과 + 기대효과 (6 cols) -->
          <div class="col-span-6 flex flex-col justify-between space-y-2.5">
            <div class="p-3 rounded-xl bg-black/30 border border-white/10 flex-1">
              <div class="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5" style="color: var(--theme-accent)">
                <i data-lucide="check-circle" class="w-3.5 h-3.5"></i> 핵심 연구 성과 (Key Milestones)
              </div>
              <div class="space-y-1.5">
                ${contributionsList || "<p class='text-xs text-slate-400'>주요 성과가 표시됩니다.</p>"}
              </div>
            </div>

            ${data.expectedImpact ? `
              <div class="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/20">
                <div class="text-[11px] font-bold text-emerald-400 mb-0.5 flex items-center gap-1">
                  <i data-lucide="trending-up" class="w-3 h-3"></i> 기대 효과 및 파급력
                </div>
                <p class="text-xs text-emerald-200 line-clamp-2">${data.expectedImpact}</p>
              </div>
            ` : ""}
          </div>
        </div>

        <!-- 하단: 태그 및 QR -->
        <div class="pt-2.5 border-t border-white/10 flex items-center justify-between gap-4">
          <div class="flex items-center gap-1.5 flex-wrap">
            ${tagsHtml}
          </div>
          ${data.projectUrl ? `
            <div class="flex items-center gap-2 bg-black/40 px-2 py-1 rounded-lg border border-white/10 flex-shrink-0">
              <div class="w-8 h-8 bg-white p-0.5 rounded flex items-center justify-center qr-container" data-qr="${data.projectUrl}"></div>
              <span class="text-[10px] text-slate-300 font-mono">과제 상세정보</span>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  },

  // 3. 기술 소개 & 산학협력/스타트업 카드 (Tech Innovation Template)
  renderTechTemplate(data) {
    const statusClass = this.getStatusBadgeClass(data.status);
    const tagsHtml = this.renderTags(data.tags);
    const trlHtml = this.renderTRLGauge(data.trl, true);

    const contributionsList = (data.contributions || [])
      .filter((c) => c && c.trim() !== "")
      .map(
        (c) => `
        <div class="p-2.5 rounded-lg bg-black/40 border border-white/10 flex items-start gap-2">
          <i data-lucide="zap" class="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5"></i>
          <span class="text-xs text-slate-200 leading-snug">${c}</span>
        </div>
      `
      )
      .join("");

    return `
      <div class="w-full h-full p-7 flex flex-col justify-between relative overflow-hidden rounded-2xl border" style="background: linear-gradient(135deg, var(--theme-bg-start), var(--theme-bg-end)); border-color: var(--theme-border);">
        <!-- 상단 헤더 -->
        <div>
          <div class="flex items-center justify-between gap-3 mb-2">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-1 rounded-md text-xs font-black uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                TECH SHOWCASE
              </span>
              <span class="px-2 py-0.5 rounded text-xs font-semibold border ${statusClass}">
                ${data.status || "기술 검증 완료"}
              </span>
            </div>
            <div class="text-xs text-slate-400 flex items-center gap-1 font-mono">
              <i data-lucide="layers" class="w-3.5 h-3.5 text-cyan-400"></i> ${data.field || "Deep Tech"}
            </div>
          </div>

          <h1 class="text-xl md:text-2xl font-extrabold text-white leading-tight mb-2 tracking-tight">
            ${data.title || "혁신 기술 솔루션명을 입력하세요"}
          </h1>

          <div class="flex items-center gap-4 text-xs text-slate-300 pb-2.5 border-b border-white/10 flex-wrap">
            <span class="font-bold text-white flex items-center gap-1">
              <i data-lucide="user" class="w-3.5 h-3.5 text-cyan-400"></i> ${data.pi || "Lead Developer / PI"}
            </span>
            <span>${data.organization}</span>
            ${data.lab ? `<span class="text-slate-400">${data.lab}</span>` : ""}
          </div>
        </div>

        <!-- 본문 그리드: 피규어/아키텍처 vs 핵심 지표 & 성능 -->
        <div class="grid grid-cols-12 gap-5 my-2 flex-1 items-stretch">
          <!-- 좌측: 다이어그램/대표 이미지 + 가치 제안 (6 cols) -->
          <div class="col-span-6 flex flex-col justify-between space-y-2.5">
            ${data.imageUrl ? `
              <div class="rounded-xl overflow-hidden border border-white/20 bg-black/40 flex-1 relative flex flex-col">
                <img src="${data.imageUrl}" alt="시스템 아키텍처" class="w-full h-32 object-cover flex-1" />
                <div class="p-1.5 bg-black/80 text-[10px] text-cyan-300 text-center font-mono border-t border-white/10">
                  ${data.imageCaption || "SYSTEM ARCHITECTURE & BENCHMARK"}
                </div>
              </div>
            ` : `
              <div class="p-4 rounded-xl bg-black/30 border border-white/10 flex-1">
                <div class="text-xs font-bold text-cyan-400 mb-1">Value Proposition</div>
                <p class="text-xs text-slate-200 leading-relaxed">${data.abstract}</p>
              </div>
            `}

            <div class="p-3 rounded-xl bg-black/30 border border-white/10">
              <div class="text-xs font-bold text-cyan-300 mb-1 flex items-center gap-1">
                <i data-lucide="code-2" class="w-3.5 h-3.5"></i> 기술 스택 & 핵심 파이프라인
              </div>
              <div class="text-xs text-slate-300 whitespace-pre-line leading-relaxed line-clamp-2">
                ${data.methodology || "최신 딥러닝 아키텍처 및 하드웨어 최적화 파이프라인"}
              </div>
            </div>
          </div>

          <!-- 우측: 핵심 성능 지표 & 기대효과 (6 cols) -->
          <div class="col-span-6 flex flex-col justify-between space-y-2">
            <div class="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1">
              <i data-lucide="bar-chart-2" class="w-3.5 h-3.5 text-cyan-400"></i> 핵심 성능 달성도 (KPI Highlights)
            </div>
            
            <div class="space-y-2">
              ${contributionsList || "<div class='text-xs text-slate-400'>성능 지표를 입력하세요.</div>"}
            </div>

            ${data.expectedImpact ? `
              <div class="p-2.5 rounded-xl bg-cyan-950/30 border border-cyan-500/30">
                <span class="text-[10px] font-bold text-cyan-400 uppercase block mb-0.5">상용화 및 비즈니스 파급력</span>
                <p class="text-xs text-cyan-100 line-clamp-2">${data.expectedImpact}</p>
              </div>
            ` : ""}
          </div>
        </div>

        <!-- 하단: TRL + 태그 + QR -->
        <div class="pt-2 border-t border-white/10 flex items-center justify-between gap-3">
          <div class="flex-1 space-y-1">
            ${trlHtml}
            <div class="flex items-center gap-1.5 flex-wrap">
              ${tagsHtml}
            </div>
          </div>

          ${data.projectUrl ? `
            <div class="flex items-center gap-2 bg-black/40 p-2 rounded-xl border border-white/15 flex-shrink-0">
              <div class="w-12 h-12 bg-white p-1 rounded-lg flex items-center justify-center qr-container" data-qr="${data.projectUrl}"></div>
              <div>
                <span class="text-[10px] font-bold text-cyan-300 block">DEMO & CODE</span>
                <span class="text-[9px] text-slate-400 font-mono">Live Repository</span>
              </div>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  },

  // 4. 프레젠테이션 & 소셜 배지 카드 (Compact Badge Template)
  renderBadgeTemplate(data) {
    const statusClass = this.getStatusBadgeClass(data.status);
    const tagsHtml = this.renderTags(data.tags);
    const trlDef = TRL_DEFINITIONS[data.trl] || TRL_DEFINITIONS[1];

    const contributions = (data.contributions || [])
      .filter((c) => c && c.trim() !== "")
      .slice(0, 3);

    return `
      <div class="w-full h-full p-8 flex flex-col justify-between relative overflow-hidden rounded-2xl border" style="background: linear-gradient(135deg, var(--theme-bg-start), var(--theme-bg-end)); border-color: var(--theme-border);">
        <!-- 상단 헤더 -->
        <div>
          <div class="flex items-center justify-between mb-3">
            <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider" style="background-color: var(--theme-badge-bg); color: var(--theme-badge-text); border: 1px solid var(--theme-border)">
              ${data.field || "연구 브리프"}
            </span>
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusClass}">
                ${data.status || "진행 중"}
              </span>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/10 text-white">
                TRL ${data.trl || 5}단계
              </span>
            </div>
          </div>

          <h1 class="text-2xl md:text-3xl font-black text-white leading-tight tracking-tight mb-2">
            ${data.title || "연구 프로젝트 요약"}
          </h1>
          
          <div class="text-xs text-slate-300 font-medium flex items-center gap-2 pb-3 border-b border-white/10">
            <span class="font-bold text-white">${data.pi} (${data.organization})</span>
            ${data.grantOrg ? `<span class="text-slate-400">· ${data.grantOrg} 지원</span>` : ""}
          </div>
        </div>

        <!-- 본문 3대 핵심 펀치라인 -->
        <div class="my-4 space-y-2.5">
          ${contributions.map((c, i) => `
            <div class="p-3 rounded-xl bg-black/35 border border-white/10 flex items-center gap-3">
              <span class="w-7 h-7 rounded-lg flex items-center justify-center text-sm font-black flex-shrink-0" style="background-color: var(--theme-primary); color: white">
                0${i + 1}
              </span>
              <p class="text-xs md:text-sm text-slate-100 font-medium leading-snug flex-1">${c}</p>
            </div>
          `).join("")}
        </div>

        <!-- 하단 정보 & QR -->
        <div class="pt-3 border-t border-white/10 flex items-center justify-between gap-4">
          <div class="space-y-1.5 flex-1">
            <p class="text-xs text-slate-300 line-clamp-1 italic">${data.abstract}</p>
            <div class="flex items-center gap-1.5 flex-wrap">
              ${tagsHtml}
            </div>
          </div>

          ${data.projectUrl || data.doi ? `
            <div class="flex items-center gap-2.5 bg-black/50 p-2 rounded-xl border border-white/15 flex-shrink-0">
              <div class="w-12 h-12 bg-white p-1 rounded-lg flex items-center justify-center qr-container" data-qr="${data.projectUrl || 'https://doi.org/' + data.doi}"></div>
              <div class="pr-1 text-left">
                <span class="text-[10px] font-bold text-white block">연구 상세</span>
                <span class="text-[8px] text-slate-400 font-mono">SCAN ME</span>
              </div>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  },

  // 5. 연구실(Lab) 포트폴리오 카드 (Lab Portfolio Template)
  renderLabTemplate(data) {
    const statusClass = this.getStatusBadgeClass(data.status);
    const tagsHtml = this.renderTags(data.tags);
    const trlHtml = this.renderTRLGauge(data.trl, true);

    return `
      <div class="w-full h-full p-7 flex flex-col justify-between relative overflow-hidden rounded-2xl border" style="background: linear-gradient(135deg, var(--theme-bg-start), var(--theme-bg-end)); border-color: var(--theme-border);">
        <!-- 연구실 브랜딩 헤더 -->
        <div>
          <div class="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
            <div class="flex items-center gap-2.5">
              <div class="w-9 h-9 rounded-xl flex items-center justify-center text-lg font-black" style="background-color: var(--theme-primary); color: white">
                <i data-lucide="flask-conical" class="w-5 h-5"></i>
              </div>
              <div>
                <div class="text-sm font-extrabold text-white">${data.lab || "연구실명"}</div>
                <div class="text-[11px] text-slate-300">${data.organization || "소속 기관"} · PI ${data.pi}</div>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-1 rounded-md text-xs font-semibold border ${statusClass}">
                ${data.status || "진행 중"}
              </span>
              <span class="px-2.5 py-1 rounded-md text-xs font-bold bg-white/10 text-white">
                ${data.field || "연구 과제"}
              </span>
            </div>
          </div>

          <h1 class="text-xl md:text-2xl font-extrabold text-white leading-snug tracking-tight mb-2">
            ${data.title || "대표 연구 프로젝트 제목"}
          </h1>
        </div>

        <!-- 본문 그리드 -->
        <div class="grid grid-cols-12 gap-5 my-2 flex-1 items-stretch">
          <div class="col-span-7 flex flex-col justify-between space-y-2.5">
            <div class="p-3.5 rounded-xl bg-black/25 border border-white/10 flex-1">
              <div class="text-xs font-bold text-slate-200 mb-1 flex items-center gap-1.5">
                <i data-lucide="compass" class="w-3.5 h-3.5" style="color: var(--theme-accent)"></i> 연구 비전 및 개요
              </div>
              <p class="text-xs text-slate-300 leading-relaxed line-clamp-4">${data.abstract}</p>
            </div>

            <div class="p-3 rounded-xl bg-black/25 border border-white/10">
              <div class="text-xs font-bold text-slate-200 mb-1 flex items-center gap-1.5">
                <i data-lucide="users-2" class="w-3.5 h-3.5" style="color: var(--theme-accent)"></i> 연구 참여진
              </div>
              <div class="text-xs text-slate-300">${data.coResearchers || "참여 연구원 목록"}</div>
            </div>
          </div>

          <div class="col-span-5 flex flex-col justify-between space-y-2.5">
            ${data.imageUrl ? `
              <div class="rounded-xl overflow-hidden border border-white/15 bg-black/40 flex-1 relative flex flex-col">
                <img src="${data.imageUrl}" alt="연구실 대표 성과" class="w-full h-28 object-cover flex-1" />
                <div class="p-1 bg-black/80 text-[10px] text-slate-300 text-center font-mono border-t border-white/10">
                  ${data.imageCaption || "Key Result"}
                </div>
              </div>
            ` : ""}

            <div class="p-3 rounded-xl bg-black/30 border border-white/10 flex-1">
              <div class="text-xs font-bold text-slate-200 mb-1.5 flex items-center gap-1" style="color: var(--theme-accent)">
                <i data-lucide="award" class="w-3.5 h-3.5"></i> 대표 성과 지표
              </div>
              <ul class="space-y-1.5 text-xs text-slate-300">
                ${(data.contributions || []).slice(0, 2).map(c => `
                  <li class="flex items-start gap-1.5 leading-snug">
                    <span class="text-emerald-400 font-bold">✓</span>
                    <span>${c}</span>
                  </li>
                `).join("")}
              </ul>
            </div>
          </div>
        </div>

        <!-- 하단 정보 및 링크 -->
        <div class="pt-2.5 border-t border-white/10 flex items-center justify-between gap-4">
          <div class="flex-1 space-y-1">
            ${trlHtml}
            <div class="flex items-center gap-1.5 flex-wrap">
              ${tagsHtml}
            </div>
          </div>

          ${data.projectUrl ? `
            <div class="flex items-center gap-2.5 bg-black/40 p-2 rounded-xl border border-white/15 flex-shrink-0">
              <div class="w-12 h-12 bg-white p-1 rounded-lg flex items-center justify-center qr-container" data-qr="${data.projectUrl}"></div>
              <div class="text-left pr-1">
                <span class="text-[10px] font-bold text-white block">연구실 홈페이지</span>
                <span class="text-[8px] text-slate-400 font-mono">LAB DIRECTORY</span>
              </div>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  },

  // 메인 렌더 함수
  render(data) {
    const template = data.template || "paper";
    switch (template) {
      case "grant":
        return this.renderGrantTemplate(data);
      case "tech":
        return this.renderTechTemplate(data);
      case "badge":
        return this.renderBadgeTemplate(data);
      case "lab":
        return this.renderLabTemplate(data);
      case "paper":
      default:
        return this.renderPaperTemplate(data);
    }
  }
};
