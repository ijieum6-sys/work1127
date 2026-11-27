(() => {
  "use strict";

  document.documentElement.classList.add("js-ready");

  // -------------------------------------------------------
  // Data grounded in 대학 AI 활용 윤리 가이드라인_학습자용.pdf
  // -------------------------------------------------------
  const PRINCIPLES = [
    {
      title: "1. 학문적 진실성",
      summary: "교육 목적과 원칙에 따라 AI를 활용하며, 학습의 전 과정에서 윤리적 기준을 준수한다.",
      subs: [
        {
          name: "학문적 윤리 준수",
          desc: "소속 기관의 학문 윤리 및 AI 활용 지침을 준수하고, 교육 목적과 원칙에 따라 사용하며, AI 활용으로 인한 윤리적 문제와 잠재적 위험성을 인지하고 준수한다."
        },
        {
          name: "인용 및 출처 표기",
          desc: "정해진 기준에 따라 AI 활용 방식과 범위, 인용 및 출처를 명확히 표기해야 하며, 교수자가 제시한 허용 기준과 출처 표기 요건을 준수한다."
        }
      ]
    },
    {
      title: "2. 인간 중심성과 책임성",
      summary: "AI는 인간의 가치를 존중하는 범위 내에서 활용되어야 하며, 모든 최종 의사결정 권한과 그에 따른 책임은 사용자에게 있다.",
      subs: [
        {
          name: "결과에 대한 책임",
          desc: "AI 활용 과정에서 의사결정권에 대한 통제권을 유지하고, 신중하게 활용하며, 결과에 대한 책임을 다하도록 한다."
        },
        {
          name: "상호합의적 활용",
          desc: "AI 활용은 교수자와 학습자가 참여하여 상호 합의를 바탕으로 한다. 교수자는 지도하고, 학습자는 제시된 지침을 숙지하고 수용한다."
        },
        {
          name: "인간 중심 결정",
          desc: "AI 도구는 인간의 자율성, 존엄, 시민권 및 인권 등 인간 가치의 원칙을 존중하는 방식으로 활용되며, 최종 판단과 결정은 인간의 존엄성을 고려하여 결정한다."
        }
      ]
    },
    {
      title: "3. 투명성과 신뢰성",
      summary: "AI 사용 사실과 과정을 투명하게 공개하고, 결과에 대한 사실을 검증하여 정보의 정확성을 유지한다.",
      subs: [
        {
          name: "사용 사실 공개",
          desc: "작업 산출물에 AI를 활용한 경우에는 사용 사실과 범위, 내용을 투명하게 공개한다."
        },
        {
          name: "사용 과정 공개",
          desc: "AI 활용 시 활용 범위와 목적, 판단 근거 및 의사결정 과정에 대해 제시하고, 중요한 판단과 결정에 대해서는 그 근거와 절차를 명확히 설명할 수 있어야 한다."
        },
        {
          name: "정보 검증 의무",
          desc: "AI가 제공하는 정보에는 최신성 결여를 포함한 오류, 편향, 환각(hallucination) 등이 존재할 수 있으므로, 신뢰할 수 있는 1차 문헌이나 데이터를 통해 검증한다."
        }
      ]
    },
    {
      title: "4. 공정성",
      summary: "개인과 집단의 특성과 배경에 따른 차별 없이 모든 사용자가 AI를 공정하게 사용할 수 있어야 한다.",
      subs: [
        {
          name: "형평성과 비차별 원칙",
          desc: "AI 도구 활용으로 인해 성별, 인종, 사회적 배경에 따른 차별이 초래되지 않아야 하며, 모든 개인과 집단에 대해 공정성이 확보되도록 사용되어야 한다."
        },
        {
          name: "포용성",
          desc: "AI는 장애를 가진 학습자를 포함해 모든 사용자가 접근 가능하며, 포용적으로 활용될 수 있어야 한다."
        }
      ]
    },
    {
      title: "5. 정보 보호 및 보안",
      summary: "AI 활용 과정에서 입력되는 모든 정보에 대한 보안 원칙을 이해하고, 개인 및 집단의 정보 보호와 안전성을 고려하여 활용한다.",
      subs: [
        {
          name: "개인정보 및 보안",
          desc: "AI 도구에 입력되는 정보는 공개 정보로 처리되어 제3자에 의해 수집·활용될 수 있으므로, 개인정보·기밀 정보·민감 정보 및 지식재산권이 오남용되지 않도록 한다."
        },
        {
          name: "안전성",
          desc: "기술적 안전성이 검증된 AI 도구를 활용하며, 활용 과정에서 발생 가능한 잠재적 위험을 예방하고 안전이 확보·보장되는 범위 내에서 사용한다."
        }
      ]
    }
  ];

  const SCOPES = {
    prohibit: {
      heading: "① 사용 금지 — 전면 금지 원칙",
      bullets: [
        "학습의 전 과정(수업 활동, 과제 및 시험 등)에서 AI 사용을 전면 금지합니다.",
        "금지된 과목 또는 평가에서 AI를 사용할 경우 학업 부정행위로 간주됩니다.",
        "강의계획서 상 AI 허용 여부가 불분명하다면 사용 전에 반드시 교수자에게 확인해야 합니다."
      ]
    },
    limited: {
      heading: "② 제한적 사용 — 사전 승인 범위 내 활용",
      bullets: [
        "교수자는 강의에서 사용 가능한 AI 도구의 종류, 활용 가능 범위, 주의 사항 등을 제시합니다.",
        "학습자는 교수자가 사전 승인한 수업 활동이나 과제 등에서만 AI를 사용할 수 있습니다.",
        "AI 도구를 사용한 경우 AI의 사용 목적 및 이유, 사용 부분에 대하여 명시하고 출처를 표기해야 합니다."
      ]
    },
    allowed: {
      heading: "③ 사용 허용 — 자유롭게 사용하되 검토·출처 필수",
      bullets: [
        "수업 활동이나 과제 수행 시 제약 없이 AI 사용이 가능합니다.",
        "단, AI의 생성물을 검토 및 수정 없이 그대로 제출할 경우 부정행위에 해당할 수 있습니다.",
        "AI를 활용한 부분에 대하여 사용 사실을 명시하고 지정된 방식에 따라 출처를 표기해야 합니다."
      ]
    }
  };

  const PILLARS = {
    transparency: [
      {
        title: "사용 사실 공개",
        desc: "과제, 발표, 시험 등에 AI를 사용한 경우 교수자가 안내한 방식에 따라 명시해야 합니다. 미공개 제출 시 출처 미인용과 동일한 문제로 판단될 수 있습니다."
      },
      {
        title: "사용 과정 공개 (요구 시)",
        desc: "교수자의 지침에 따라 사용 도구, 사용 단계, 프롬프트, 생성물 재구성 방법, 학습 소감, AI 출력 화면 캡처 등을 제출합니다."
      },
      {
        title: "정확성 및 출처 검증 의무",
        desc: "AI 생성물은 2차 자료로 간주하고 오류·왜곡·환각(Hallucination) 여부를 1차 문헌 및 신뢰할 수 있는 데이터와 대조해 직접 검증해야 합니다."
      }
    ],
    fairness: [
      {
        title: "차별·편향 표현 검토",
        desc: "AI 생성물이 성별, 인종, 사회적 배경 등에 따른 특정 개인이나 집단을 일반화하거나 차별적으로 표현하지 않는지 검토하고 필요 시 수정·재구성합니다."
      },
      {
        title: "반복 학습 편향성 인지",
        desc: "AI는 편향적 데이터 학습 시 편향된 답변이 도출될 수 있으며 반복 학습이 편향성을 강화할 수 있음을 인지하고 비판적으로 평가합니다."
      },
      {
        title: "포용적 보조 기술로 활용",
        desc: "AI 도구는 기회를 확대하는 방식으로 사용하며, 장애 학생을 포함해 다양한 배경의 학습자에게 공평하고 접근 가능하게 활용합니다."
      }
    ],
    security: [
      {
        title: "개인·수업·기밀 정보 입력 금지",
        desc: "이름·연락처·주소·학번·카드정보 등 개인정보, 과제·시험·교수자 피드백 등 비공개 수업 자료, 학생 기록·미발표 연구 등 기밀 자료는 절대 입력하지 않습니다."
      },
      {
        title: "보안 정책 및 코드 취약점 확인",
        desc: "대학 승인·교수자 허용 도구를 우선 사용하고, 외부 AI 이용 시 약관 및 데이터 보관 정책과 AI가 생성한 코드의 보안 취약점을 확인합니다."
      },
      {
        title: "과도한 의존 및 오남용 주의",
        desc: "AI에 대한 과도한 의존은 학습과 성장을 저해할 수 있습니다. 보조 학습 도구로만 활용하고 사용 후 자신의 학습 목표 달성 여부를 스스로 점검합니다."
      }
    ]
  };

  const QUIZZES = [
    {
      q: "Q1. 강의계획서에 AI 허용 여부가 명시되어 있지 않다면 자유롭게 써도 된다.",
      answer: false,
      explain: "아닙니다. AI 활용 가능 여부가 불분명하거나 명확하지 않은 경우, 반드시 사전에 교수자에게 확인하고 동의를 받아야 합니다."
    },
    {
      q: "Q2. AI 사용이 허용된 과목에서도 AI 생성물을 수정·검증 없이 그대로 붙여 제출하면 부정행위가 될 수 있다.",
      answer: true,
      explain: "맞습니다. 자유롭게 사용이 허용된 수업에서도 생성물을 검토·수정 없이 그대로 제출하거나 출처를 누락하면 부정행위(표절)에 해당할 수 있습니다."
    },
    {
      q: "Q3. 교수자의 피드백이나 시험 문제를 AI 도구에 입력해 요약·정리하는 것은 무방하다.",
      answer: false,
      explain: "아닙니다. 과제, 시험 문제, 교수자의 피드백 등 비공개 학습자료와 개인정보·기밀 자료는 외부 수집·활용 위험 때문에 AI 도구에 입력하면 안 됩니다."
    },
    {
      q: "Q4. AI 탐지 도구 판정 결과만으로 학술적 부정행위 징계가 즉시 확정된다.",
      answer: false,
      explain: "아닙니다. AI 탐지 도구는 정확도·신뢰도 한계로 참고자료로만 활용되며, 징계 전 면담·소명 절차를 통해 학습자에게 충분한 소명 기회가 보장됩니다."
    }
  ];

  const CHECKLIST_GROUPS = [
    {
      stage: "준비",
      items: [
        "강의계획서 및 공지 사항 등에 명시된 AI 활용 방침을 확인했는가?"
      ]
    },
    {
      stage: "활동",
      items: [
        "학문의 목적과 진실성을 위해 교수자의 지침에 따라 AI 도구를 윤리적으로 활용했는가?",
        "AI를 학습 목표 달성을 위한 보조도구로, 학습 목적에 부합하는 범위 내에서 신중하게 활용했는가?",
        "AI를 활용한 산출물에 대하여, 교수자가 지정한 인용 및 출처 표기 방법에 따라 출처를 표기했는가?",
        "AI 생성물을 가공하지 않고 그대로 사용하는 경우 표절에 해당할 수 있음을 인지했는가?",
        "AI 생성물의 출처를 밝히지 않고 사용하는 경우 표절에 해당할 수 있음을 인지했는가?",
        "AI 생성물에 대해 사실 여부를 검증하는 절차를 거쳤는가?",
        "AI를 활용함으로써 발생하는 모든 문제에 대한 책임은 사용자 본인에게 있음을 인지했는가?",
        "AI 생성물이 성별, 인종, 사회적 배경 등에 따른 차별적인 표현을 사용하지 않는지 검토했는가?",
        "개인정보 및 민감·기밀 정보 입력에 관한 유의사항을 인지했는가?",
        "대학에서 공식적으로 사용을 승인하고 교수자가 허용한 AI 도구를 활용했는가?",
        "AI에 대한 과도한 의존 및 오남용에 유의했는가?",
        "AI를 학습에 활용했을 때의 장점 및 한계에 대해 인지했는가?"
      ]
    },
    {
      stage: "평가",
      items: [
        "평가에서 AI 활용이 허용된 경우, AI 활용 관련 부정행위 기준을 확인하였는가?"
      ]
    }
  ];

  // -------------------------------------------------------
  // Helpers
  // -------------------------------------------------------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch {
      showToast("복사에 실패했습니다. 직접 선택해 복사해 주세요.");
    }
    document.body.removeChild(ta);
  }

  // -------------------------------------------------------
  // 1. Navigation, Progress & Scroll Reveal
  // -------------------------------------------------------
  const progressBar = document.getElementById("readingProgressBar");
  const navLinks = document.getElementById("navLinks");
  const navToggle = document.getElementById("navToggle");

  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  const navItems = Array.from(navLinks.querySelectorAll("a"));
  const sections = navItems.map((a) => document.getElementById(a.dataset.nav)).filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    progressBar.style.width = `${pct.toFixed(1)}%`;

    let activeId = "";
    const offset = window.scrollY + 140;
    for (const sec of sections) {
      if (sec.offsetTop <= offset) activeId = sec.id;
    }
    navItems.forEach((a) => a.classList.toggle("is-current", a.dataset.nav === activeId));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  // -------------------------------------------------------
  // 1b. Motion Graphic Video & Chapter Sync
  // -------------------------------------------------------
  const guideVideo = document.getElementById("guideVideo");
  const videoTimeBadge = document.getElementById("videoTimeBadge");
  const chapterBtns = Array.from(document.querySelectorAll("#chapterList .chapter-btn"));

  function fmtSec(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function syncVideoChapter() {
    if (!guideVideo) return;
    const cur = guideVideo.currentTime || 0;
    const dur = Number.isFinite(guideVideo.duration) && guideVideo.duration > 0 ? guideVideo.duration : 48;
    videoTimeBadge.textContent = `${fmtSec(cur)} / ${fmtSec(dur)}`;
    chapterBtns.forEach((btn) => {
      const t0 = Number(btn.dataset.time);
      const t1 = Number(btn.dataset.end);
      btn.classList.toggle("is-active", cur >= t0 && cur < t1);
    });
  }

  if (guideVideo) {
    guideVideo.addEventListener("timeupdate", syncVideoChapter);
    guideVideo.addEventListener("loadedmetadata", syncVideoChapter);
    chapterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        guideVideo.currentTime = Number(btn.dataset.time);
        guideVideo.play().catch(() => {});
        syncVideoChapter();
      });
    });
  }

  // -------------------------------------------------------
  // 2. Principles Interactive Explorer
  // -------------------------------------------------------
  const principleCards = Array.from(document.querySelectorAll(".principle-card"));
  const principleDetail = document.getElementById("principleDetail");

  function renderPrinciple(idx) {
    const p = PRINCIPLES[idx];
    principleCards.forEach((card, i) => {
      const active = i === idx;
      card.classList.toggle("is-active", active);
      card.setAttribute("aria-selected", String(active));
    });
    principleDetail.innerHTML = `
      <div class="principle-detail__head">
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
      </div>
      <div class="subprinciples-list">
        ${p.subs
          .map(
            (s) => `
          <div class="subprinciple-item">
            <strong>${s.name}</strong>
            <p>${s.desc}</p>
          </div>`
          )
          .join("")}
      </div>
    `;
  }

  principleCards.forEach((card) => {
    card.addEventListener("click", () => renderPrinciple(Number(card.dataset.principle)));
  });
  renderPrinciple(0);

  // -------------------------------------------------------
  // 3. Scope Tabs & APA/MLA Citation Generator
  // -------------------------------------------------------
  const scopeCards = Array.from(document.querySelectorAll(".scope-card"));
  const scopeDetailBox = document.getElementById("scopeDetailBox");

  function renderScope(key) {
    const data = SCOPES[key];
    scopeCards.forEach((c) => {
      const active = c.dataset.scope === key;
      c.classList.toggle("is-active", active);
      c.setAttribute("aria-selected", String(active));
    });
    scopeDetailBox.innerHTML = `
      <h3>${data.heading}</h3>
      <ul>${data.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
    `;
  }

  scopeCards.forEach((c) => c.addEventListener("click", () => renderScope(c.dataset.scope)));
  renderScope("prohibit");

  const citeStyle = document.getElementById("citeStyle");
  const citeCompany = document.getElementById("citeCompany");
  const citeTool = document.getElementById("citeTool");
  const citeYear = document.getElementById("citeYear");
  const citeUrl = document.getElementById("citeUrl");
  const citeResult = document.getElementById("citeResult");
  const copyCiteBtn = document.getElementById("copyCiteBtn");

  function updateCitation() {
    const style = citeStyle.value;
    const company = citeCompany.value.trim() || "OpenAI";
    const tool = citeTool.value.trim() || "ChatGPT";
    const year = citeYear.value.trim() || "2026";
    const url = citeUrl.value.trim() || "https://chat.openai.com/";

    if (style === "apa") {
      citeResult.textContent =
        `[참고문헌]\n${company}. (${year}). ${tool} [Large language model]. ${url}\n\n` +
        `[본문 인용]\n- 괄호 표기: (${company}, ${year})\n- 서술 표기: ${company} (${year})`;
    } else {
      citeResult.textContent =
        `[Works Cited (MLA 예시)]\n"사용자 프롬프트 또는 활용 주제" prompt. ${tool}, ${company}, ${year}, ${url}.`;
    }
  }

  [citeStyle, citeCompany, citeTool, citeYear, citeUrl].forEach((el) =>
    el.addEventListener("input", updateCitation)
  );
  updateCitation();

  copyCiteBtn.addEventListener("click", () => copyText(citeResult.textContent, "인용 표기 문구를 복사했습니다."));

  // -------------------------------------------------------
  // 4. Pillar Tabs & Mini Quiz
  // -------------------------------------------------------
  const pillarTabs = Array.from(document.querySelectorAll(".pillar-tab"));
  const pillarPanel = document.getElementById("pillarPanel");

  function renderPillar(key) {
    pillarTabs.forEach((t) => {
      const active = t.dataset.pillar === key;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    const items = PILLARS[key];
    pillarPanel.innerHTML = `
      <div class="pillar-panel__grid">
        ${items
          .map(
            (it) => `
          <div class="pillar-item">
            <h4>${it.title}</h4>
            <p>${it.desc}</p>
          </div>`
          )
          .join("")}
      </div>
    `;
  }

  pillarTabs.forEach((t) => t.addEventListener("click", () => renderPillar(t.dataset.pillar)));
  renderPillar("transparency");

  const quizGrid = document.getElementById("quizGrid");
  const quizScore = document.getElementById("quizScore");
  const quizState = new Map();

  function renderQuizzes() {
    quizGrid.innerHTML = QUIZZES.map(
      (item, idx) => `
      <div class="quiz-card" data-qidx="${idx}">
        <p class="quiz-card__q">${item.q}</p>
        <div class="quiz-card__btns">
          <button type="button" class="quiz-btn" data-choice="true">O (맞다)</button>
          <button type="button" class="quiz-btn" data-choice="false">X (아니다)</button>
        </div>
        <p class="quiz-feedback" hidden></p>
      </div>`
    ).join("");

    quizGrid.querySelectorAll(".quiz-card").forEach((card) => {
      const qIdx = Number(card.dataset.qidx);
      const qData = QUIZZES[qIdx];
      const btns = Array.from(card.querySelectorAll(".quiz-btn"));
      const fb = card.querySelector(".quiz-feedback");

      btns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const choice = btn.dataset.choice === "true";
          const correct = choice === qData.answer;
          btns.forEach((b) => b.classList.remove("is-correct", "is-wrong"));
          btn.classList.add(correct ? "is-correct" : "is-wrong");
          fb.hidden = false;
          fb.textContent = (correct ? "정답입니다! " : "다시 확인해 보세요. ") + qData.explain;
          quizState.set(qIdx, correct);
          const doneCount = quizState.size;
          const correctCount = Array.from(quizState.values()).filter(Boolean).length;
          quizScore.textContent = `${doneCount} / ${QUIZZES.length} 완료 (${correctCount}개 정답)`;
        });
      });
    });
  }
  renderQuizzes();

  // -------------------------------------------------------
  // 5. Assessment Tier Filter
  // -------------------------------------------------------
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const tableRows = Array.from(document.querySelectorAll("#sanctionTable tbody tr"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tier = btn.dataset.tier;
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      tableRows.forEach((row) => {
        const show = tier === "all" || row.dataset.tier === tier;
        row.classList.toggle("is-hidden", !show);
      });
    });
  });

  // -------------------------------------------------------
  // 6. Submission Record Form & 14-Item Checklist
  // -------------------------------------------------------
  const aiUsedRadios = Array.from(document.querySelectorAll('input[name="aiUsed"]'));
  const aiDetailsFields = document.getElementById("aiDetailsFields");
  const stageChips = Array.from(document.querySelectorAll("#stageChips .chip"));
  const aiShareRange = document.getElementById("aiShareRange");
  const aiPctLabel = document.getElementById("aiPctLabel");
  const selfPctLabel = document.getElementById("selfPctLabel");

  aiUsedRadios.forEach((r) => {
    r.addEventListener("change", () => {
      const none = r.value === "none" && r.checked;
      aiDetailsFields.classList.toggle("is-disabled", none);
    });
  });

  stageChips.forEach((chip) => {
    chip.addEventListener("click", () => chip.classList.toggle("is-active"));
  });

  aiShareRange.addEventListener("input", () => {
    const aiVal = Number(aiShareRange.value);
    aiPctLabel.textContent = `${aiVal}%`;
    selfPctLabel.textContent = `${100 - aiVal}%`;
  });

  document.getElementById("copyRecordBtn").addEventListener("click", () => {
    const course = document.getElementById("recCourse").value.trim() || "-";
    const student = document.getElementById("recStudent").value.trim() || "-";
    const assign = document.getElementById("recAssign").value.trim() || "-";
    const used = document.querySelector('input[name="aiUsed"]:checked')?.value === "none" ? "활용하지 않음" : "일부 활용함";

    let summary = `[과제 제출용 AI 활용 기록표]\n- 과목명: ${course}\n- 학번/성명: ${student}\n- 과제명: ${assign}\n- AI 활용 여부: ${used}`;
    if (used === "일부 활용함") {
      const tool = document.getElementById("recTool").value.trim() || "-";
      const stages = stageChips.filter((c) => c.classList.contains("is-active")).map((c) => c.dataset.stage).join(", ") || "-";
      const aiPct = aiShareRange.value;
      const desc = document.getElementById("recDesc").value.trim() || "-";
      summary += `\n- 사용한 AI 도구: ${tool}\n- 주로 활용한 단계: ${stages}\n- 기여도 평가: AI ${aiPct}% / 본인 ${100 - Number(aiPct)}%\n- 활용 내용: ${desc}`;
    }
    copyText(summary, "AI 활용 기록표를 클립보드에 복사했습니다.");
  });

  document.getElementById("printBtn").addEventListener("click", () => window.print());

  // 14-item Checklist
  const checklistGroupsEl = document.getElementById("checklistGroups");
  const checklistCountEl = document.getElementById("checklistCount");
  const checklistFillEl = document.getElementById("checklistFill");
  const resetChecklistBtn = document.getElementById("resetChecklistBtn");
  const TOTAL_ITEMS = 14;
  const checkStates = new Array(TOTAL_ITEMS).fill(""); // "", "checked", "na"

  function updateChecklistMeter() {
    const done = checkStates.filter((s) => s !== "").length;
    const pct = (done / TOTAL_ITEMS) * 100;
    checklistCountEl.textContent = `${done} / ${TOTAL_ITEMS} 점검 완료`;
    checklistFillEl.style.width = `${pct}%`;
  }

  function renderChecklist() {
    let globalIdx = 0;
    checklistGroupsEl.innerHTML = CHECKLIST_GROUPS.map((grp) => {
      const itemsHtml = grp.items
        .map((txt) => {
          const id = globalIdx++;
          const st = checkStates[id];
          return `
            <div class="chk-item" data-cid="${id}">
              <span class="chk-item__text">${txt}</span>
              <div class="chk-item__actions">
                <button type="button" class="chk-toggle ${st === "checked" ? "is-checked" : ""}" data-act="checked">확인</button>
                <button type="button" class="chk-toggle ${st === "na" ? "is-na" : ""}" data-act="na">해당 없음</button>
              </div>
            </div>`;
        })
        .join("");
      return `
        <div class="chk-group">
          <span class="chk-group__head">${grp.stage}</span>
          ${itemsHtml}
        </div>`;
    }).join("");

    checklistGroupsEl.querySelectorAll(".chk-item").forEach((row) => {
      const id = Number(row.dataset.cid);
      const btns = row.querySelectorAll(".chk-toggle");
      btns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const act = btn.dataset.act;
          checkStates[id] = checkStates[id] === act ? "" : act;
          renderChecklist();
          updateChecklistMeter();
        });
      });
    });
    updateChecklistMeter();
  }

  resetChecklistBtn.addEventListener("click", () => {
    checkStates.fill("");
    renderChecklist();
    showToast("체크리스트를 초기화했습니다.");
  });
  renderChecklist();
})();
