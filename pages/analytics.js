/* ==========================================
   Analytics Helper Functions
========================================== */








function renderAnalytics() {
  return `

<div class="analytics-page">

    <div class="analytics-header">

        <div class="analytics-title">
            <i data-lucide="chart-no-axes-combined"></i>
            <h1>Planner Analytics</h1>
        </div>

        <p>Explore your activity, trends, and planning habits.</p>
        

    </div>


    <div class="analytics-grid">

        <div class="analytics-card analytics-planner-card">

    <div class="planner-main">

        <div class="planner-left">

            <div class="planner-top">
                <span class="analytics-label">Planner</span>

                <button class="planner-edit">
                    <i data-lucide="pencil"></i>
                </button>
            </div>

            <div class="planner-name">
                Pocket Planner
            </div>

            <div class="planner-created">
                <i data-lucide="calendar"></i>
                Created on Dec 12, 2024
            </div>

        </div>


        <div class="planner-divider"></div>


        <div class="planner-right">

            <div class="planner-last">
                <i data-lucide="calendar-sync"></i>

                <div>
                    <div class="analytics-label">
                        Last Updated
                    </div>

                    <div class="planner-date">
                        20 July 2026
                    </div>

                    <div class="planner-time">
                        08:45 PM
                    </div>
                </div>

            </div>

        </div>

    </div>

</div>



  <div class="analytics-card">

    <div class="analytics-label">
        Day Streak
    </div>

    <div class="analytics-streak streak-fire">
        <i data-lucide="flame"></i>
        <span>18</span>
    </div>

    <div class="analytics-subtitle">
        Keep going! 2 more days to beat your best.
    </div>

    <div class="analytics-divider"></div>

    <div class="streak-insights">

        <div class="streak-item">

            <i data-lucide="calendar-days"></i>

            <div>

                <div class="streak-title">
                    Current streak
                </div>

                <div class="streak-value">
                    18 days
                </div>

            </div>

        </div>

        <div class="streak-item">

            <i data-lucide="flame"></i>

            <div>

                <div class="streak-title">
                    Longest streak
                </div>

                <div class="streak-value">
                    25 days
                </div>

            </div>

        </div>

    </div>

</div>



<div class="analytics-card">

    <div class="analytics-section-title">
        <span>Entertainment Log</span>
    </div>

    <div class="entertainment-card">

        <div class="ent-chart">

            <div class="ent-donut">

                <div class="ent-center">

                    <div class="ent-total">
                        248
                    </div>

                    <div class="ent-label">
                        Total Entries
                    </div>

                </div>

            </div>

        </div>

        <div class="ent-legend">

            <div class="legend-item">
                <div class="legend-left">
                    <span class="legend-dot movies"></span>
                    <span>Movies</span>
                </div>

                <div class="legend-right">
                    <strong>82</strong>
                    <span class="movies-percent">33%</span>
                </div>
            </div>

            <div class="legend-item">
                <div class="legend-left">
                    <span class="legend-dot tv"></span>
                    <span>TV Series</span>
                </div>

                <div class="legend-right">
                    <strong>54</strong>
                    <span class="tv-percent">22%</span>
                </div>
            </div>

            <div class="legend-item">
                <div class="legend-left">
                    <span class="legend-dot books"></span>
                    <span>Books</span>
                </div>

                <div class="legend-right">
                    <strong>44</strong>
                    <span class="books-percent">18%</span>
                </div>
            </div>

            <div class="legend-item">
                <div class="legend-left">
                    <span class="legend-dot anime"></span>
                    <span>Anime</span>
                </div>

                <div class="legend-right">
                    <strong>37</strong>
                    <span class="anime-percent">15%</span>
                </div>
            </div>

            <div class="legend-item">
                <div class="legend-left">
                    <span class="legend-dot reads"></span>
                    <span>Reads</span>
                </div>

                <div class="legend-right">
                    <strong>31</strong>
                    <span class="reads-percent">12%</span>
                </div>
            </div>

        </div>

    </div>

</div>



   <div class="analytics-card analytics-wide">

    <div class="year-header">

        <div>

            <div class="analytics-label">
                Year Overview
            </div>

            <div class="year-subtitle">
                Total characters written each month
            </div>

        </div>

        <select class="year-select">
            <option>2026</option>
            <option>2025</option>
        </select>

    </div>

    <div class="year-summary">

        <div class="year-total">
            1.24M
        </div>

        <div class="year-total-label">
            Total characters this year
        </div>

    </div>

    <div class="analytics-chart">
        <canvas id="yearChart"></canvas>
    </div>

    <div class="year-stats">

        <div class="year-stat">
            <span>Best Month</span>
            <strong>July</strong>
        </div>

        <div class="year-stat">
            <span>Average</span>
            <strong>103K</strong>
        </div>

        <div class="year-stat">
            <span>Total Pages</span>
            <strong>845</strong>
        </div>

    </div>

</div>



        <div class="analytics-card">

           <div class="analytics-label">
                Most Used Planner
            </div>

            <div class="analytics-streak planner-purple">

                <i data-lucide="book-open-check"></i>

                <span>Study Log</span>

            </div>

            <div class="analytics-subtitle">
                Used 22 days this month
            </div>

        </div>



        <div class="analytics-card">

           <div class="analytics-label">
            Planner Age
            </div>

            <div class="analytics-streak planner-green">

                <i data-lucide="calendar-heart"></i>

                <span>124</span>

            </div>

            <div class="analytics-subtitle">
                Days since first use
            </div>

        </div>



        <div class="analytics-card analytics-wide">

            <div class="analytics-section-title">
                Planner Activity
            </div>

            <div class="analytics-placeholder heatmap">
               Unlock Heatmap Here
            </div>

        </div>

    </div>

</div>

`;
}



/* ==========================================
   Anaytics Page render
========================================== */
let yearChart = null;

function drawYearChart() {

  const isMobile = window.innerWidth <= 768;
  const isSmall = window.innerWidth <= 380;
  const canvas = document.getElementById("yearChart");

  if (!canvas) return;

  if (yearChart) {
    yearChart.destroy();
  }

  const monthLabels = isSmall
    ? ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"]
    : [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];

  const values = [12, 18, 26, 21, 34, 42, 48, 37, 29, 35, 44, 46];

  const highest = Math.max(...values);

  // Round to nearest 10
  const maxY = Math.ceil(highest / 10) * 10;

  // Five major divisions
  const step = maxY / 5;

  yearChart = new Chart(canvas, {
    type: "line",

    data: {
      labels: monthLabels,

      datasets: [
        {
          data: values,

          borderColor: "#b66dff",

          pointRadius: isSmall ? 2 : isMobile ? 3 : 5,
          pointHoverRadius: isSmall ? 3 : isMobile ? 4 : 7,
          borderWidth: isSmall ? 2 : 3,
          pointBorderWidth: isSmall ? 2 : isMobile ? 2 : 3,

          tension: 0.4,

          pointBackgroundColor: "#ffffff",

          pointBorderColor: "#b66dff",

          fill: true,

          backgroundColor(context) {
            const chart = context.chart;
            const { ctx, chartArea } = chart;

            if (!chartArea) return;

            const gradient = ctx.createLinearGradient(
              0,
              chartArea.top,
              0,
              chartArea.bottom,
            );

            gradient.addColorStop(0, "rgba(182,109,255,.35)");
            gradient.addColorStop(0.55, "rgba(182,109,255,.12)");
            gradient.addColorStop(1, "rgba(182,109,255,0)");

            return gradient;
          },
        },
      ],
    },

    options: {
      responsive: true,

      maintainAspectRatio: false,

      animation: false,

      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: "#181818",
          borderColor: "#333",
          borderWidth: 1,
          titleFont: {
            size: isMobile ? 10 : 13,
          },
          bodyFont: {
            size: isMobile ? 10 : 12,
          },
        },
      },

      layout: {
        padding: {
          left: isSmall ? 0 : 8,
          right: isSmall ? 0 : 8,
          top: 8,
          bottom: 0,
        },
      },

      scales: {
        x: {
          grid: {
            display: false,
          },

          ticks: {
            color: "#888",
            autoSkip: false,
            maxRotation: 0,
            minRotation: 0,

            font: {
              size: isSmall ? 8 : isMobile ? 9 : 11,
            },
          },
        },

        y: {
          beginAtZero: true,

          min: 0,

          max: maxY,

          ticks: {
            color: "#888",
            autoSkip: false,
            maxRotation: 0,
            minRotation: 0,

            font: {
              size: isSmall ? 8 : isMobile ? 9 : 11,
            },
          },

          grid: {
            color: "rgba(255,255,255,.06)",
          },

          border: {
            display: false,
          },
        },
      },
    },
  });

  setTimeout(() => {
    yearChart.resize();
  }, 100);
}