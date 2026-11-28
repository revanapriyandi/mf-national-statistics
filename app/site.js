// Charts and the prefecture lookup. Loaded only on the pages that use it,
// so the home page's first load is HTML and CSS.
(function () {
  const page = document.body.getAttribute("data-page");
  const ns = ["http", "://www.w3.org/2000/svg"].join("");

  function el(name, attrs, text) {
    const node = document.createElementNS(ns, name);
    for (const key in attrs) node.setAttribute(key, attrs[key]);
    if (text != null) node.textContent = text;
    return node;
  }

  function drawLine(svg, values, labels, opts) {
    const min = opts.min;
    const max = opts.max;
    const width = 720;
    const height = 250;
    const left = 46;
    const right = 12;
    const top = 14;
    const bottom = 32;
    const innerW = width - left - right;
    const innerH = height - top - bottom;
    svg.setAttribute("viewBox", "0 0 " + width + " " + height);
    svg.replaceChildren();
    svg.appendChild(el("title", {}, opts.title));

    function xAt(i) {
      return left + (innerW * i) / (values.length - 1);
    }
    function yAt(v) {
      return top + ((max - v) / (max - min)) * innerH;
    }

    for (let i = 0; i <= opts.ticks; i++) {
      const value = min + ((max - min) * i) / opts.ticks;
      const y = yAt(value);
      svg.appendChild(el("line", {
        x1: String(left),
        x2: String(width - right),
        y1: y.toFixed(1),
        y2: y.toFixed(1),
        class: "grid",
      }));
      svg.appendChild(el("text", {
        x: String(left - 6),
        y: y.toFixed(1),
        class: "axis ylab",
      }, opts.tick(value)));
    }

    let d = "";
    values.forEach(function (value, i) {
      d += (i ? "L" : "M") + xAt(i).toFixed(1) + " " + yAt(value).toFixed(1);
    });
    svg.appendChild(el("path", { d: d, class: "series" }));

    values.forEach(function (value, i) {
      const last = i === values.length - 1;
      svg.appendChild(el("circle", {
        cx: xAt(i).toFixed(1),
        cy: yAt(value).toFixed(1),
        r: last ? "4.5" : "3",
        class: last ? "dot last" : "dot",
      }));
      const show = i === 0 || last || i % 2 === 0;
      if (show) {
        svg.appendChild(el("text", {
          x: xAt(i).toFixed(1),
          y: String(height - 10),
          class: "axis year",
        }, labels[i]));
      }
    });
  }

  function bindSwitch(root, onPick) {
    const buttons = Array.prototype.slice.call(root.querySelectorAll("button"));
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        buttons.forEach(function (other) {
          other.setAttribute("aria-pressed", other === button ? "true" : "false");
        });
        onPick(button.getAttribute("data-series"));
      });
    });
  }

  if (page === "people") {
    const labels = ["2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024"];
    const series = {
      total: {
        values: [127095, 127042, 126919, 126749, 126555, 126146, 125502, 124947, 124352, 123802],
        min: 123000,
        max: 128000,
        ticks: 5,
        title: "Total population, thousands, 1 October 2015 to 2024",
        tick: function (v) { return String(Math.round(v / 1000)); },
        readout: "Total population on 1 October 2024: 123,802 thousand, down 550 thousand (0.44%) from 2023. That is the 14th straight yearly fall. The scale starts at 123 million, not at zero. Statistics Bureau, Population Estimates.",
      },
      japanese: {
        values: [125319, 125071, 124745, 124349, 123886, 123399, 122780, 122031, 121193, 120296],
        min: 120000,
        max: 126000,
        ticks: 6,
        title: "Japanese population, thousands, 1 October 2015 to 2024",
        tick: function (v) { return String(Math.round(v / 1000)); },
        readout: "Japanese nationals on 1 October 2024: 120,296 thousand, down 898 thousand (0.74%). The fall has widened for 13 years. The scale starts at 120 million. Statistics Bureau, Population Estimates.",
      },
      older: {
        values: [33868, 34560, 35087, 35479, 35754, 36027, 36214, 36236, 36227, 36243],
        min: 33000,
        max: 37000,
        ticks: 4,
        title: "Population aged 65 and over, thousands, 1 October 2015 to 2024",
        tick: function (v) { return String(Math.round(v / 1000)); },
        readout: "People aged 65 and over: 36,243 thousand on 1 October 2024, 29.3% of the population, up from 33,868 thousand in 2015. The scale is 33 to 37 million. Statistics Bureau, Population Estimates.",
      },
    };
    const svg = document.getElementById("people-chart");
    const readout = document.getElementById("people-readout");
    bindSwitch(document.getElementById("people-switch"), function (id) {
      const item = series[id];
      drawLine(svg, item.values, labels, item);
      readout.textContent = item.readout;
    });
    drawLine(svg, series.total.values, labels, series.total);
  }

  if (page === "work") {
    const labels = ["2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024"];
    const series = {
      prices: {
        values: [0.8, -0.1, 0.5, 1.0, 0.5, 0.0, -0.2, 2.5, 3.2, 2.7],
        min: -1,
        max: 4,
        ticks: 5,
        title: "Consumer price change from the previous year, percent, 2015 to 2024",
        tick: function (v) { return String(v); },
        readout: "All items in 2024: index 108.5 (2020 = 100), up 2.7% from 2023. Less fresh food was up 2.5%. Less fresh food and energy was up 2.4%. Statistics Bureau, Annual Report on the Consumer Price Index, 2024.",
      },
      jobs: {
        values: [3.4, 3.1, 2.8, 2.4, 2.4, 2.8, 2.8, 2.6, 2.6, 2.5],
        min: 2,
        max: 4,
        ticks: 4,
        title: "Unemployment rate, annual average, percent, 2015 to 2024",
        tick: function (v) { return v.toFixed(1); },
        readout: "Unemployment in 2024 averaged 2.5%: 1.76 million people, down 20 thousand from 2023. Men 2.7%, women 2.4%. Statistics Bureau, Labour Force Survey, 2024 annual average. The 2015–2023 points are that survey’s annual averages.",
      },
    };
    const svg = document.getElementById("work-chart");
    const readout = document.getElementById("work-readout");
    bindSwitch(document.getElementById("work-switch"), function (id) {
      const item = series[id];
      drawLine(svg, item.values, labels, item);
      readout.textContent = item.readout;
    });
    drawLine(svg, series.prices.values, labels, series.prices);
  }

  if (page === "places") {
    const form = document.getElementById("place-find");
    const field = document.getElementById("q");
    const body = document.querySelector("#prefectures tbody");
    const rows = Array.prototype.slice.call(body.querySelectorAll("tr"));
    const empty = document.getElementById("place-empty");
    const detail = document.getElementById("place-detail");
    const count = document.getElementById("place-count");
    let sortKey = "rank";
    let sortDir = 1;

    function thousands(n) {
      return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }

    function applyFilter() {
      const needle = field.value.trim().toLowerCase();
      let shown = 0;
      rows.forEach(function (row) {
        const name = row.getAttribute("data-name").toLowerCase();
        const on = needle === "" || name.indexOf(needle) !== -1;
        row.hidden = !on;
        if (on) shown += 1;
      });
      empty.hidden = shown !== 0;
      count.textContent = shown + " of 47 prefectures";
    }

    function showDetail(row) {
      const name = row.getAttribute("data-name");
      const now = Number(row.getAttribute("data-y2024"));
      const then = Number(row.getAttribute("data-y2023"));
      const diff = now - then;
      const sign = diff > 0 ? "+" : "";
      detail.textContent = name + ": " + thousands(now) + " thousand on 1 October 2024 (" + row.getAttribute("data-share") + "% of Japan), " + thousands(then) + " thousand in 2023, a difference of " + sign + thousands(diff) + " thousand. Statistics Bureau, Population Estimates.";
      rows.forEach(function (other) {
        other.classList.toggle("is-on", other === row);
      });
    }

    function sortBy(key) {
      if (sortKey === key) sortDir = -sortDir;
      else {
        sortKey = key;
        sortDir = key === "name" || key === "rank" ? 1 : -1;
      }
      const sorted = rows.slice().sort(function (a, b) {
        const av = key === "name" ? a.getAttribute("data-name") : Number(a.getAttribute("data-" + key));
        const bv = key === "name" ? b.getAttribute("data-name") : Number(b.getAttribute("data-" + key));
        if (av < bv) return -sortDir;
        if (av > bv) return sortDir;
        return 0;
      });
      sorted.forEach(function (row) { body.appendChild(row); });
      const heads = document.querySelectorAll("#prefectures th");
      Array.prototype.forEach.call(heads, function (th) { th.removeAttribute("aria-sort"); });
      const active = document.querySelector('#prefectures th[data-key="' + key + '"]');
      if (active) active.setAttribute("aria-sort", sortDir === 1 ? "ascending" : "descending");
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      applyFilter();
    });
    field.addEventListener("input", applyFilter);
    Array.prototype.forEach.call(document.querySelectorAll("#prefectures button[data-sort]"), function (button) {
      button.addEventListener("click", function () {
        sortBy(button.getAttribute("data-sort"));
      });
    });
    body.addEventListener("click", function (event) {
      const row = event.target.closest("tr");
      if (row) showDetail(row);
    });
  }
})();
