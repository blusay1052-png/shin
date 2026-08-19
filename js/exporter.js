// SciCard Studio - 고화질 내보내기 & 공유 모듈 (PNG, PDF, 클립보드, JSON)

const Exporter = {
  // 알림 토스트 표시
  showToast(message, type = "success") {
    let toastContainer = document.getElementById("toast-container");
    if (!toastContainer) {
      toastContainer = document.createElement("div");
      toastContainer.id = "toast-container";
      toastContainer.className = "fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none";
      document.body.appendChild(toastContainer);
    }

    const toast = document.createElement("div");
    toast.className = `px-4 py-3 rounded-xl shadow-2xl text-sm font-medium flex items-center gap-2 transform transition-all duration-300 translate-y-3 opacity-0 pointer-events-auto ${
      type === "success"
        ? "bg-slate-900/95 text-white border border-emerald-500/50 shadow-emerald-950/40"
        : "bg-slate-900/95 text-white border border-rose-500/50 shadow-rose-950/40"
    }`;

    const iconHtml =
      type === "success"
        ? `<svg class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>`
        : `<svg class="w-4 h-4 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>`;

    toast.innerHTML = `${iconHtml}<span>${message}</span>`;
    toastContainer.appendChild(toast);

    // 애니메이션 실행
    requestAnimationFrame(() => {
      toast.classList.remove("translate-y-3", "opacity-0");
    });

    setTimeout(() => {
      toast.classList.add("translate-y-3", "opacity-0");
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  },

  // 팡파레 효과 (Confetti)
  triggerConfetti() {
    if (typeof confetti === "function") {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.8 },
        colors: ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b"]
      });
    }
  },

  // 카드 캡처를 위한 타겟 노드 렌더링 헬퍼
  async captureCardCanvas(scale = 2) {
    const cardElement = document.getElementById("research-card-export-target");
    if (!cardElement) {
      throw new Error("카드 요소를 찾을 수 없습니다.");
    }

    // html2canvas 옵션 설정 (초고화질 렌더링 지원)
    return await html2canvas(cardElement, {
      scale: scale,
      useCORS: true,
      allowTaint: true,
      backgroundColor: null,
      logging: false,
      onclone: (clonedDoc) => {
        // 복제된 DOM에서 여백 및 스케일 리셋
        const target = clonedDoc.getElementById("research-card-export-target");
        if (target) {
          target.style.transform = "none";
          target.style.margin = "0";
        }
      }
    });
  },

  // 1. 고해상도 PNG 이미지 다운로드
  async downloadPNG(filename = "연구프로젝트_카드", scale = 2) {
    try {
      this.showToast("고해상도 PNG 이미지를 생성 중입니다...", "success");
      const canvas = await this.captureCardCanvas(scale);
      
      const link = document.createElement("a");
      link.download = `${filename}_${new Date().toISOString().slice(0, 10)}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();

      this.triggerConfetti();
      this.showToast(`✨ PNG 다운로드 완료 (${scale}x 해상도)`, "success");
    } catch (err) {
      console.error("PNG 생성 오류:", err);
      this.showToast("이미지 생성에 실패했습니다: " + err.message, "error");
    }
  },

  // 2. 클립보드에 이미지 복사 (PPT 등에 바로 붙여넣기)
  async copyImageToClipboard() {
    try {
      this.showToast("클립보드용 이미지를 렌더링하고 있습니다...", "success");
      const canvas = await this.captureCardCanvas(2);

      canvas.toBlob(async (blob) => {
        if (!blob) {
          throw new Error("이미지 블롭 변환에 실패했습니다.");
        }
        try {
          await navigator.clipboard.write([
            new ClipboardItem({ "image/png": blob })
          ]);
          this.triggerConfetti();
          this.showToast("📋 카드가 클립보드에 복사되었습니다! PPT나 문서에 Ctrl+V로 붙여넣으세요.", "success");
        } catch (clipErr) {
          console.warn("Clipboard API 에러, 다운로드로 대체:", clipErr);
          this.showToast("클립보드 권한 제한으로 인해 파일로 다운로드합니다.", "error");
          const link = document.createElement("a");
          link.download = "연구프로젝트_카드.png";
          link.href = canvas.toDataURL("image/png");
          link.click();
        }
      }, "image/png");
    } catch (err) {
      console.error("클립보드 복사 실패:", err);
      this.showToast("클립보드 복사에 실패했습니다.", "error");
    }
  },

  // 3. PDF 문서 내보내기
  async downloadPDF(filename = "연구프로젝트_카드") {
    try {
      this.showToast("PDF 문서를 생성하고 있습니다...", "success");
      const canvas = await this.captureCardCanvas(2);
      const imgData = canvas.toDataURL("image/png");

      const { jsPDF } = window.jspdf;
      // 가로형 또는 카드 비율에 맞춤 PDF 생성
      const orientation = canvas.width >= canvas.height ? "landscape" : "portrait";
      const pdf = new jsPDF({
        orientation: orientation,
        unit: "px",
        format: [canvas.width / 2, canvas.height / 2]
      });

      pdf.addImage(imgData, "PNG", 0, 0, canvas.width / 2, canvas.height / 2);
      pdf.save(`${filename}_${new Date().toISOString().slice(0, 10)}.pdf`);

      this.triggerConfetti();
      this.showToast("📄 PDF 다운로드가 완료되었습니다!", "success");
    } catch (err) {
      console.error("PDF 생성 오류:", err);
      this.showToast("PDF 생성에 실패했습니다.", "error");
    }
  },

  // 4. JSON 파일 백업 다운로드
  exportJSON(projectData) {
    try {
      const dataStr = JSON.stringify(projectData, null, 2);
      const blob = new Blob([dataStr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const safeTitle = (projectData.title || "연구프로젝트").replace(/[/\\?%*:|"<>]/g, "_").slice(0, 25);

      const link = document.createElement("a");
      link.href = url;
      link.download = `${safeTitle}.scicard.json`;
      link.click();
      URL.revokeObjectURL(url);

      this.showToast("💾 프로젝트 데이터(JSON)가 내보내졌습니다.", "success");
    } catch (err) {
      console.error("JSON 내보내기 실패:", err);
      this.showToast("JSON 내보내기 오류가 발생했습니다.", "error");
    }
  },

  // 5. JSON 파일 불러오기
  importJSON(file, callback) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (!parsed.title && !parsed.name) {
          throw new Error("올바른 연구프로젝트 카드 데이터가 아닙니다.");
        }
        callback(parsed);
        this.showToast("📂 프로젝트 데이터를 성공적으로 불러왔습니다!", "success");
      } catch (err) {
        console.error("JSON 파싱 에러:", err);
        this.showToast("유효하지 않은 JSON 파일입니다: " + err.message, "error");
      }
    };
    reader.readAsText(file);
  }
};
