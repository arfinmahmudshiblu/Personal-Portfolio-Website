/**
 * ============================================================================
 * StatNova Portfolio — Interactive Statistical Visualization Showcase
 * ============================================================================
 * All datasets in this showcase are clearly labeled illustrative demonstration
 * datasets used to demonstrate Chart.js & HTML5 Canvas statistical plotting.
 */

(function () {
  const chartInstances = {};

  function getThemeColors() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    return {
      text: isLight ? "#0F172A" : "#F8FAFC",
      muted: isLight ? "#475569" : "#A7B4C8",
      grid: isLight ? "rgba(15, 23, 42, 0.08)" : "rgba(255, 255, 255, 0.08)",
      primary: isLight ? "#2563EB" : "#3B82F6",
      secondary: isLight ? "#0284C7" : "#38BDF8",
      purple: isLight ? "#7C3AED" : "#8B5CF6",
      success: "#10B981",
      warning: "#F59E0B",
      cardBg: isLight ? "#FFFFFF" : "#14213A"
    };
  }

  function destroyChart(id) {
    if (chartInstances[id]) {
      chartInstances[id].destroy();
      delete chartInstances[id];
    }
  }

  // Deterministic illustrative sample (N = 120) around mean ~72.4, sd ~9.8
  const illustrativeScores = [
    52, 55, 57, 58, 59, 60, 61, 61, 62, 62, 63, 63, 64, 64, 65, 65, 65, 66, 66, 66,
    67, 67, 67, 68, 68, 68, 68, 69, 69, 69, 69, 70, 70, 70, 70, 70, 71, 71, 71, 71,
    71, 72, 72, 72, 72, 72, 72, 73, 73, 73, 73, 73, 73, 74, 74, 74, 74, 74, 75, 75,
    75, 75, 75, 76, 76, 76, 76, 77, 77, 77, 77, 78, 78, 78, 78, 79, 79, 79, 80, 80,
    80, 81, 81, 82, 82, 83, 83, 84, 84, 85, 86, 87, 88, 89, 91, 93, 54, 63, 66, 68,
    71, 72, 73, 74, 75, 76, 77, 78, 79, 81, 83, 85, 64, 67, 70, 72, 74, 76, 79, 82
  ];

  function renderHistogram(binCount = 12) {
    const canvas = document.getElementById("chart-histogram");
    if (!canvas || typeof Chart === "undefined") return;
    destroyChart("histogram");

    const c = getThemeColors();
    const min = 45;
    const max = 95;
    const step = (max - min) / binCount;
    const labels = [];
    const counts = new Array(binCount).fill(0);

    for (let i = 0; i < binCount; i++) {
      const low = min + i * step;
      const high = low + step;
      labels.push(`${low.toFixed(0)}–${high.toFixed(0)}`);
    }

    illustrativeScores.forEach((val) => {
      const idx = Math.min(binCount - 1, Math.max(0, Math.floor((val - min) / step)));
      counts[idx]++;
    });

    const mean = 72.4;
    const sd = 9.8;
    const n = illustrativeScores.length;
    const normalCurve = labels.map((_, i) => {
      const mid = min + (i + 0.5) * step;
      const pdf =
        (1 / (sd * Math.sqrt(2 * Math.PI))) *
        Math.exp(-0.5 * Math.pow((mid - mean) / sd, 2));
      return Number((pdf * n * step).toFixed(2));
    });

    chartInstances.histogram = new Chart(canvas, {
      data: {
        labels,
        datasets: [
          {
            type: "bar",
            label: "Observed Frequency",
            data: counts,
            backgroundColor: "rgba(59, 130, 246, 0.55)",
            borderColor: c.primary,
            borderWidth: 1,
            borderRadius: 4
          },
          {
            type: "line",
            label: "Normal Density Fit",
            data: normalCurve,
            borderColor: c.secondary,
            backgroundColor: c.secondary,
            tension: 0.4,
            borderWidth: 2.5,
            pointRadius: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: c.muted } }
        },
        scales: {
          x: {
            ticks: { color: c.muted, maxRotation: 45 },
            grid: { color: c.grid },
            title: { display: true, text: "Score Interval", color: c.muted }
          },
          y: {
            beginAtZero: true,
            ticks: { color: c.muted },
            grid: { color: c.grid },
            title: { display: true, text: "Frequency", color: c.muted }
          }
        }
      }
    });
  }

  function renderRegression() {
    const canvas = document.getElementById("chart-regression");
    if (!canvas || typeof Chart === "undefined") return;
    destroyChart("regression");

    const c = getThemeColors();
    const scatterPoints = [
      { x: 1.5, y: 45 }, { x: 2.0, y: 49 }, { x: 2.5, y: 50 }, { x: 3.0, y: 54 },
      { x: 3.5, y: 53 }, { x: 4.0, y: 59 }, { x: 4.5, y: 61 }, { x: 5.0, y: 60 },
      { x: 5.5, y: 67 }, { x: 6.0, y: 69 }, { x: 6.5, y: 68 }, { x: 7.0, y: 74 },
      { x: 7.5, y: 76 }, { x: 8.0, y: 75 }, { x: 8.5, y: 81 }, { x: 9.0, y: 83 }
    ];
    const linePoints = [
      { x: 1, y: 4.82 * 1 + 38.5 },
      { x: 9.5, y: 4.82 * 9.5 + 38.5 }
    ];

    chartInstances.regression = new Chart(canvas, {
      data: {
        datasets: [
          {
            type: "scatter",
            label: "Observations (Illustrative)",
            data: scatterPoints,
            backgroundColor: c.secondary,
            pointRadius: 5
          },
          {
            type: "line",
            label: "OLS Fit (y = 4.82x + 38.5)",
            data: linePoints,
            borderColor: c.purple,
            borderWidth: 2.5,
            pointRadius: 0,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: c.muted } } },
        scales: {
          x: {
            type: "linear",
            ticks: { color: c.muted },
            grid: { color: c.grid },
            title: { display: true, text: "Predictor X (Study Hours)", color: c.muted }
          },
          y: {
            ticks: { color: c.muted },
            grid: { color: c.grid },
            title: { display: true, text: "Response Y (Score)", color: c.muted }
          }
        }
      }
    });
  }

  function renderBoxPlot() {
    const canvas = document.getElementById("chart-boxplot");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const c = getThemeColors();

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = rect.width;
    const h = rect.height;
    ctx.clearRect(0, 0, w, h);

    const pad = { top: 24, right: 24, bottom: 38, left: 46 };
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;

    const groups = [
      { label: "Group A", min: 48, q1: 60, med: 68, q3: 75, max: 86, outliers: [38, 95] },
      { label: "Group B", min: 55, q1: 66, med: 74, q3: 82, max: 92, outliers: [44] },
      { label: "Group C", min: 52, q1: 62, med: 71, q3: 79, max: 89, outliers: [97] }
    ];

    const yMin = 30;
    const yMax = 100;
    const toY = (val) => pad.top + ((yMax - val) / (yMax - yMin)) * plotH;

    ctx.font = "12px Inter, sans-serif";
    ctx.strokeStyle = c.grid;
    ctx.fillStyle = c.muted;

    [40, 60, 80, 100].forEach((tick) => {
      const y = toY(tick);
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();
      ctx.fillText(String(tick), 10, y + 4);
    });

    const stepX = plotW / groups.length;
    groups.forEach((g, idx) => {
      const cx = pad.left + stepX * (idx + 0.5);
      const boxW = Math.min(48, stepX * 0.44);

      const yMinPx = toY(g.min);
      const yMaxPx = toY(g.max);
      const yQ1 = toY(g.q1);
      const yMed = toY(g.med);
      const yQ3 = toY(g.q3);

      // Whiskers
      ctx.strokeStyle = c.muted;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx, yMaxPx);
      ctx.lineTo(cx, yQ3);
      ctx.moveTo(cx, yQ1);
      ctx.lineTo(cx, yMinPx);
      ctx.moveTo(cx - boxW * 0.35, yMaxPx);
      ctx.lineTo(cx + boxW * 0.35, yMaxPx);
      ctx.moveTo(cx - boxW * 0.35, yMinPx);
      ctx.lineTo(cx + boxW * 0.35, yMinPx);
      ctx.stroke();

      // Box
      ctx.fillStyle = "rgba(59, 130, 246, 0.28)";
      ctx.strokeStyle = c.primary;
      ctx.lineWidth = 2;
      ctx.fillRect(cx - boxW / 2, yQ3, boxW, yQ1 - yQ3);
      ctx.strokeRect(cx - boxW / 2, yQ3, boxW, yQ1 - yQ3);

      // Median line
      ctx.strokeStyle = c.secondary;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(cx - boxW / 2, yMed);
      ctx.lineTo(cx + boxW / 2, yMed);
      ctx.stroke();

      // Outliers
      ctx.fillStyle = c.warning;
      g.outliers.forEach((out) => {
        ctx.beginPath();
        ctx.arc(cx, toY(out), 4, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = c.muted;
      ctx.textAlign = "center";
      ctx.fillText(g.label, cx, h - 12);
      ctx.textAlign = "left";
    });
  }

  function renderHeatmap() {
    const canvas = document.getElementById("chart-heatmap");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const c = getThemeColors();

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = rect.width;
    const h = rect.height;
    ctx.clearRect(0, 0, w, h);

    const vars = ["Hours", "Attend", "Quiz", "Midterm", "Final"];
    const matrix = [
      [1.0, 0.42, 0.68, 0.74, 0.84],
      [0.42, 1.0, 0.35, 0.49, 0.52],
      [0.68, 0.35, 1.0, 0.71, 0.76],
      [0.74, 0.49, 0.71, 1.0, 0.88],
      [0.84, 0.52, 0.76, 0.88, 1.0]
    ];

    const padLeft = 58;
    const padTop = 26;
    const gridW = w - padLeft - 16;
    const gridH = h - padTop - 20;
    const cellW = gridW / vars.length;
    const cellH = gridH / vars.length;

    ctx.font = "11px Inter, sans-serif";
    for (let r = 0; r < vars.length; r++) {
      ctx.fillStyle = c.muted;
      ctx.textAlign = "right";
      ctx.fillText(vars[r], padLeft - 8, padTop + r * cellH + cellH / 2 + 4);

      ctx.textAlign = "center";
      ctx.fillText(vars[r], padLeft + r * cellW + cellW / 2, 16);

      for (let col = 0; col < vars.length; col++) {
        const val = matrix[r][col];
        const alpha = Math.max(0.14, Math.abs(val) * 0.85);
        ctx.fillStyle = `rgba(59, 130, 246, ${alpha.toFixed(2)})`;
        ctx.fillRect(padLeft + col * cellW + 2, padTop + r * cellH + 2, cellW - 4, cellH - 4);

        ctx.fillStyle = val > 0.55 ? "#FFFFFF" : c.text;
        ctx.fillText(
          val.toFixed(2),
          padLeft + col * cellW + cellW / 2,
          padTop + r * cellH + cellH / 2 + 4
        );
      }
    }
    ctx.textAlign = "left";
  }

  function renderTimeSeries() {
    const canvas = document.getElementById("chart-timeseries");
    if (!canvas || typeof Chart === "undefined") return;
    destroyChart("timeseries");

    const c = getThemeColors();
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const series = [102, 108, 105, 114, 119, 117, 126, 131, 128, 137, 142, 148];
    const ma3 = series.map((_, i) =>
      i < 2 ? null : Number(((series[i] + series[i - 1] + series[i - 2]) / 3).toFixed(1))
    );

    chartInstances.timeseries = new Chart(canvas, {
      type: "line",
      data: {
        labels: months,
        datasets: [
          {
            label: "Monthly Index",
            data: series,
            borderColor: c.primary,
            backgroundColor: "rgba(59, 130, 246, 0.12)",
            fill: true,
            tension: 0.3
          },
          {
            label: "3-Period Moving Average",
            data: ma3,
            borderColor: c.secondary,
            borderDash: [6, 4],
            tension: 0.35,
            pointRadius: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: c.muted } } },
        scales: {
          x: { ticks: { color: c.muted }, grid: { color: c.grid } },
          y: { ticks: { color: c.muted }, grid: { color: c.grid } }
        }
      }
    });
  }

  function renderROC() {
    const canvas = document.getElementById("chart-roc");
    if (!canvas || typeof Chart === "undefined") return;
    destroyChart("roc");

    const c = getThemeColors();
    const modelA = [
      { x: 0, y: 0 }, { x: 0.08, y: 0.48 }, { x: 0.16, y: 0.72 },
      { x: 0.28, y: 0.85 }, { x: 0.45, y: 0.93 }, { x: 0.7, y: 0.97 }, { x: 1, y: 1 }
    ];
    const modelB = [
      { x: 0, y: 0 }, { x: 0.15, y: 0.38 }, { x: 0.32, y: 0.62 },
      { x: 0.52, y: 0.78 }, { x: 0.75, y: 0.89 }, { x: 1, y: 1 }
    ];
    const baseline = [{ x: 0, y: 0 }, { x: 1, y: 1 }];

    chartInstances.roc = new Chart(canvas, {
      type: "line",
      data: {
        datasets: [
          { label: "Model A (AUC = 0.89)", data: modelA, borderColor: c.secondary, tension: 0.25, borderWidth: 2.5 },
          { label: "Model B (AUC = 0.78)", data: modelB, borderColor: c.purple, tension: 0.25, borderWidth: 2 },
          { label: "Random Baseline (0.50)", data: baseline, borderColor: c.muted, borderDash: [5, 5], pointRadius: 0 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: c.muted } } },
        scales: {
          x: {
            type: "linear", min: 0, max: 1,
            ticks: { color: c.muted }, grid: { color: c.grid },
            title: { display: true, text: "False Positive Rate", color: c.muted }
          },
          y: {
            type: "linear", min: 0, max: 1,
            ticks: { color: c.muted }, grid: { color: c.grid },
            title: { display: true, text: "True Positive Rate", color: c.muted }
          }
        }
      }
    });
  }

  function renderMetrics() {
    const canvas = document.getElementById("chart-metrics");
    if (!canvas || typeof Chart === "undefined") return;
    destroyChart("metrics");

    const c = getThemeColors();
    chartInstances.metrics = new Chart(canvas, {
      type: "bar",
      data: {
        labels: ["Logistic Reg.", "Random Forest", "Gradient Boost"],
        datasets: [
          { label: "Precision", data: [0.79, 0.86, 0.89], backgroundColor: c.primary },
          { label: "Recall", data: [0.75, 0.83, 0.87], backgroundColor: c.secondary },
          { label: "F1-Score", data: [0.77, 0.84, 0.88], backgroundColor: c.purple }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: c.muted } } },
        scales: {
          x: { ticks: { color: c.muted }, grid: { color: c.grid } },
          y: { min: 0, max: 1, ticks: { color: c.muted }, grid: { color: c.grid } }
        }
      }
    });
  }

  function renderConfusionMatrix() {
    const el = document.getElementById("confusion-matrix-container");
    if (!el) return;
    el.innerHTML = `
      <div class="cm-grid">
        <div></div>
        <div class="cm-axis-label">Predicted: Positive</div>
        <div class="cm-axis-label">Predicted: Negative</div>

        <div class="cm-axis-label">Actual: Positive</div>
        <div class="cm-cell cm-tp"><span class="cm-val">84</span><span class="cm-lbl">True Positive</span></div>
        <div class="cm-cell cm-fn"><span class="cm-val">12</span><span class="cm-lbl">False Negative</span></div>

        <div class="cm-axis-label">Actual: Negative</div>
        <div class="cm-cell cm-fp"><span class="cm-val">10</span><span class="cm-lbl">False Positive</span></div>
        <div class="cm-cell cm-tn"><span class="cm-val">94</span><span class="cm-lbl">True Negative</span></div>
      </div>
    `;
  }

  function renderAll() {
    const binSelect = document.getElementById("hist-bins-select");
    const bins = binSelect ? Number(binSelect.value) : 12;
    renderHistogram(bins);
    renderRegression();
    renderBoxPlot();
    renderHeatmap();
    renderTimeSeries();
    renderROC();
    renderMetrics();
    renderConfusionMatrix();
  }

  document.getElementById("hist-bins-select")?.addEventListener("change", (e) => {
    renderHistogram(Number(e.target.value));
  });

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      renderBoxPlot();
      renderHeatmap();
    }, 180);
  });

  window.StatNovaCharts = {
    refresh: renderAll
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderAll);
  } else {
    renderAll();
  }
})();
