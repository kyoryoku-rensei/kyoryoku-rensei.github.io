(function () {
  var LANG = document.documentElement.getAttribute("data-lang");
  var CHECK_LANG = LANG === "ja" || LANG === "en"; // 確認用ページ（募集中の求人をすべて表示）

  var CONTACT = {
    vn: "https://m.me/kyoryoku.vietnam",
    mm: "https://m.me/kyoryoku.myanmar"
  };
  var PAGES = {
    contact: CONTACT,
    fb: { vn: "https://www.facebook.com/kyoryoku.vietnam/", mm: "https://www.facebook.com/kyoryoku.myanmar" },
    tt: { vn: "https://www.tiktok.com/@kyoryoku_vietnam", mm: "https://www.tiktok.com/@kyoryoku_myanma" }
  };

  var T = {
    ja: {
      code: "求人番号", detail: "詳しく見る",
      noJobs: "現在、募集中の求人はありません。あなたに合う仕事について、メッセージでご相談ください。",
      company: "求人企業", companyHidden: "求人企業の名前は、Facebookでお問い合わせいただければお答えします。",
      updated: "最終更新日", askJob: "この求人について聞く", askHint: "メッセージで求人番号を送るだけ",
      back: "← 求人一覧に戻る", notFound: "この求人は見つかりませんでした。募集が終了した可能性があります。",
      published: "掲載言語", langNames: { vn: "ベトナム語", mm: "ミャンマー語" }
    },
    en: {
      code: "Job No.", detail: "See details",
      noJobs: "There are no job openings right now. Please message us about a job that suits you.",
      company: "Hiring company", companyHidden: "We will tell you the name of the hiring company when you contact us on Facebook.",
      updated: "Last updated", askJob: "Ask about this job", askHint: "Just send the job number in a message",
      back: "← Back to job list", notFound: "This job could not be found. The opening may have ended.",
      published: "Published in", langNames: { vn: "Vietnamese", mm: "Myanmar" }
    },
    vn: {
      code: "Mã tin", detail: "Xem chi tiết",
      noJobs: "Hiện chưa có tin tuyển dụng nào. Hãy nhắn tin để chúng tôi tư vấn công việc phù hợp với bạn.",
      company: "Công ty tuyển dụng", companyHidden: "Vui lòng liên hệ qua Facebook, chúng tôi sẽ cho bạn biết tên công ty tuyển dụng.",
      updated: "Cập nhật lần cuối", askJob: "Hỏi về tin này", askHint: "Chỉ cần gửi mã tin qua tin nhắn",
      back: "← Quay lại danh sách việc làm", notFound: "Không tìm thấy tin tuyển dụng này. Có thể tin đã ngừng tuyển."
    },
    mm: {
      code: "အလုပ်ခေါ်စာ အမှတ်", detail: "အသေးစိတ် ကြည့်ရန်",
      noJobs: "လက်ရှိ ခေါ်ယူနေတဲ့ အလုပ် မရှိသေးပါ။ သင်နဲ့ကိုက်ညီတဲ့ အလုပ်အကြောင်း Message ပို့ပြီး တိုင်ပင်လိုက်ပါ။",
      company: "အလုပ်ရှင် ကုမ္ပဏီ", companyHidden: "Facebook မှာ မေးမြန်းရင် အလုပ်ရှင် ကုမ္ပဏီအမည်ကို ပြောပြပေးပါမယ်။",
      updated: "နောက်ဆုံး ပြင်ဆင်သည့်ရက်", askJob: "ဒီအလုပ်အကြောင်း မေးမြန်းရန်", askHint: "အလုပ်ခေါ်စာ အမှတ်ကို Message ပို့ရုံပါပဲ",
      back: "← အလုပ်စာရင်းသို့ ပြန်သွားရန်", notFound: "ဒီအလုပ်ကို ရှာမတွေ့ပါ။ ခေါ်ယူမှု ပြီးဆုံးသွားတာ ဖြစ်နိုင်ပါတယ်။"
    }
  };
  var t = T[LANG];

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  var ICONS = {
    kitchen:
      '<svg viewBox="0 0 120 90" class="chalk-ill" aria-hidden="true"><g filter="url(#chalk)" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M22 62 h76 M28 62 q0 -24 32 -24 q32 0 32 24" stroke="#fff" stroke-width="3"/>' +
      '<path d="M60 38 v-6 M54 32 h12" stroke="#fff" stroke-width="3"/>' +
      '<path d="M40 26 q-4 -8 2 -14 M60 22 q-4 -8 2 -14 M80 26 q-4 -8 2 -14" stroke="#8fd3ff" stroke-width="2.5"/>' +
      '<path d="M18 74 h84" stroke="#ffb347" stroke-width="3"/></g></svg>',
    building:
      '<svg viewBox="0 0 120 90" class="chalk-ill" aria-hidden="true"><g filter="url(#chalk)" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M30 78 V30 h34 v48 M64 78 V44 h26 v34" stroke="#fff" stroke-width="3"/>' +
      '<path d="M38 38 h6 M52 38 h6 M38 50 h6 M52 50 h6 M38 62 h6 M52 62 h6 M71 54 h12 M71 66 h12" stroke="#fff" stroke-width="2.5"/>' +
      '<path d="M84 16 v28 M84 16 h-26 M64 16 v6" stroke="#ffb347" stroke-width="3"/>' +
      '<path d="M20 78 h84" stroke="#8fd3ff" stroke-width="3"/></g></svg>'
  };

  // どの言語でも表示内容は同じ（言語だけが違う）
  function jaSub(job) { return ""; }
  function publishedNote(job) { return ""; }

  function card(job) {
    var d = job[LANG];
    return (
      '<a class="job-card" href="job.html?id=' + esc(job.id) + '">' +
      '<div class="job-card__board">' + (ICONS[job.icon] || "") +
      '<span class="job-card__code">' + t.code + "-" + esc(job.id) + "</span></div>" +
      '<div class="job-card__body">' + publishedNote(job) +
      '<h3 class="job-card__title">' + esc(d.title) + "</h3>" + jaSub(job) +
      '<ul class="job-card__meta">' +
      '<li><span class="ico">📍</span>' + esc(d.location) + "</li>" +
      '<li><span class="ico">📄</span>' + esc(d.employment) + "</li></ul>" +
      '<div class="job-card__wage"><strong>' + esc(d.wageMain) + "</strong><small>" + esc(d.wageSub) + "</small></div>" +
      '<ul class="job-card__points">' + d.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" +
      '<span class="job-card__more">' + t.detail + " →</span>" +
      "</div></a>"
    );
  }

  function openJobs() {
    return (window.JOBS || []).filter(function (j) {
      return j.status === "open" && (CHECK_LANG || j.langs.indexOf(LANG) !== -1) && j[LANG];
    });
  }

  // 日本語・英語ページ：相談ボタンを押すと、ベトナム向け／ミャンマー向けのどちらに相談するか選べる
  var PICK = {
    ja: { q: "どちらのページを開きますか？", vn: "ベトナム向けページ", mm: "ミャンマー向けページ", close: "閉じる" },
    en: { q: "Which page would you like to open?", vn: "Vietnam page", mm: "Myanmar page", close: "Close" }
  };
  var picker = null;
  function openPicker(kind) {
    var p = PICK[LANG], urls = PAGES[kind] || CONTACT;
    if (!picker) {
      picker = document.createElement("div");
      picker.className = "picker";
      picker.addEventListener("click", function (e) {
        if (e.target === picker || e.target.classList.contains("picker__close") || e.target.tagName === "A") picker.classList.remove("is-open");
      });
      document.body.appendChild(picker);
    }
    picker.innerHTML =
      '<div class="picker__box board board-frame" role="dialog" aria-modal="true">' +
      '<p class="chalk-title picker__q">' + p.q + "</p>" +
      '<a class="btn btn--orange" target="_blank" rel="noopener" href="' + urls.vn + '">' + p.vn + "</a>" +
      '<a class="btn btn--orange" target="_blank" rel="noopener" href="' + urls.mm + '">' + p.mm + "</a>" +
      '<button type="button" class="btn btn--ghost picker__close">' + p.close + "</button></div>";
    picker.classList.add("is-open");
  }

  function bindLink(a, kind) {
    if (CHECK_LANG) {
      a.href = "#";
      a.addEventListener("click", function (e) { e.preventDefault(); openPicker(kind); });
      return;
    }
    a.href = PAGES[kind][LANG];
    a.target = "_blank";
    a.rel = "noopener";
  }
  function setContact(a) { bindLink(a, "contact"); }
  document.querySelectorAll("[data-pick]").forEach(function (a) { bindLink(a, a.getAttribute("data-pick")); });
  document.querySelectorAll("[data-contact]").forEach(setContact);

  // list page
  var list = document.getElementById("job-list");
  if (list) {
    var jobs = openJobs();
    list.innerHTML = jobs.length ? jobs.map(card).join("") : '<p class="empty">' + t.noJobs + "</p>";
  }

  // detail page
  var detail = document.getElementById("job-detail");
  if (detail) {
    var id = new URLSearchParams(location.search).get("id");
    var job = openJobs().filter(function (j) { return j.id === id; })[0];
    if (!job) {
      detail.innerHTML = '<p class="empty">' + t.notFound + '</p><p><a class="link" href="./">' + t.back + "</a></p>";
    } else {
      var d = job[LANG];
      document.title = d.title + " | Kyoryoku";
      var html =
        '<a class="link back" href="./">' + t.back + "</a>" +
        '<header class="detail-head board">' +
        '<div class="detail-head__ill">' + (ICONS[job.icon] || "") + "</div>" +
        '<div><span class="chip">' + t.code + "-" + esc(job.id) + "</span>" +
        '<h1 class="chalk-title chalk-write">' + esc(d.title) + "</h1>" +
        
        "</div></header>" + publishedNote(job) +
        '<div class="wage-box"><strong>' + esc(d.wageMain) + "</strong><span>" + esc(d.wageSub) + "</span></div>" +
        '<ul class="job-card__points detail-points">' + d.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>";

      d.sections.forEach(function (s) {
        html += '<section class="cond"><h2>' + esc(s.h) + "</h2><dl>" +
          s.rows.map(function (r) { return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("") +
          "</dl></section>";
      });

      html += '<section class="cond"><h2>' + t.company + "</h2><dl><dt>" + t.company + "</dt><dd>" +
        (job.companyName ? esc(job.companyName) : t.companyHidden) + "</dd></dl></section>";

      html += '<p class="updated">' + t.updated + ": " + esc(job.updated) + "</p>" +
        '<div class="ask board"><p class="chalk-title small chalk-write">' + t.askHint + ' → <span class="chalk-orange">' + t.code + "-" + esc(job.id) + "</span></p>" +
        '<a class="btn btn--orange" data-job-contact href="#">' + t.askJob + "</a></div>";

      detail.innerHTML = html;
      setContact(detail.querySelector("[data-job-contact]"));
    }
  }

  /* ---------- チョークで書くアニメーション ---------- */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js-anim");

  // 見出し：<br> ごとに1行ずつ、左から書いていく
  document.querySelectorAll(".chalk-write").forEach(function (el) {
    var lines = el.innerHTML.split(/<br\s*\/?>/i);
    el.innerHTML = lines.map(function (l, i) {
      return '<span class="write-line" style="--d:' + (i * 0.75) + 's">' + l + "</span>";
    }).join("");
  });

  // イラスト：線をなぞって描いていく
  document.querySelectorAll("svg.chalk-ill").forEach(function (svg) {
    svg.querySelectorAll("path, circle").forEach(function (p, i) {
      var len = 0;
      try { len = Math.ceil(p.getTotalLength()); } catch (e) {}
      if (!len) return;
      p.classList.add("draw");
      p.style.setProperty("--len", len);
      p.style.setProperty("--d", (i * 0.12) + "s");
    });
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add("is-written");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.35 });
  document.querySelectorAll(".chalk-write, svg.chalk-ill").forEach(function (el) { io.observe(el); });
})();
