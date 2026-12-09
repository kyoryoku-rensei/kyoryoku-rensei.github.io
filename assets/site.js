(function () {
  var LANG = document.documentElement.getAttribute("data-lang");

  var CONTACT = {
    vn: "https://m.me/kyoryoku.vietnam",
    mm: "https://lit.link/kyoryokumm"
  };

  var T = {
    vn: {
      code: "Mã tin",
      detail: "Xem chi tiết",
      noJobs: "Hiện chưa có tin tuyển dụng. Hãy nhắn tin để được tư vấn công việc phù hợp.",
      company: "Tên doanh nghiệp",
      companyHidden: "Tên doanh nghiệp tuyển dụng sẽ được cho biết khi bạn liên hệ với chúng tôi qua Facebook.",
      updated: "Cập nhật",
      askJob: "Hỏi về tin tuyển dụng này",
      askHint: "Chỉ cần gửi mã tin qua tin nhắn",
      back: "← Quay lại danh sách",
      notFound: "Không tìm thấy tin tuyển dụng này. Tin có thể đã kết thúc.",
      employment: "Hình thức"
    },
    mm: {
      code: "ကြော်ငြာအမှတ်",
      detail: "အသေးစိတ် ကြည့်ရန်",
      noJobs: "လက်ရှိ ခေါ်ယူနေသော အလုပ် မရှိသေးပါ။ သင့်တော်တဲ့ အလုပ်အတွက် message ပို့ပြီး မေးမြန်းပါ။",
      company: "အလုပ်ရှင် ကုမ္ပဏီ",
      companyHidden: "Facebook မှ ဆက်သွယ်မေးမြန်းပါက အလုပ်ရှင် ကုမ္ပဏီအမည်ကို ပြောပြပေးပါမည်။",
      updated: "နောက်ဆုံး ပြင်ဆင်ရက်",
      askJob: "ဒီအလုပ်အကြောင်း မေးမြန်းရန်",
      askHint: "ကြော်ငြာအမှတ်ကို message ပို့ရုံပါပဲ",
      back: "← အလုပ်စာရင်းသို့ ပြန်သွားရန်",
      notFound: "ဤအလုပ်ကို ရှာမတွေ့ပါ။ ခေါ်ယူမှု ပြီးဆုံးသွားနိုင်ပါသည်။",
      employment: "အလုပ်အမျိုးအစား"
    }
  };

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

  function card(job) {
    var d = job[LANG];
    return (
      '<a class="job-card" href="job.html?id=' + esc(job.id) + '">' +
      '<div class="job-card__board">' + (ICONS[job.icon] || "") +
      '<span class="job-card__code">' + T[LANG].code + "-" + esc(job.id) + "</span></div>" +
      '<div class="job-card__body">' +
      '<h3 class="job-card__title">' + esc(d.title) + "</h3>" +
      '<p class="job-card__ja" lang="ja">' + esc(job.ja.title) + "</p>" +
      '<ul class="job-card__meta">' +
      '<li><span class="ico">📍</span>' + esc(d.location) + "</li>" +
      '<li><span class="ico">📄</span>' + esc(d.employment) + "</li></ul>" +
      '<div class="job-card__wage"><strong>' + esc(d.wageMain) + "</strong><small>" + esc(d.wageSub) + "</small></div>" +
      '<ul class="job-card__points">' + d.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" +
      '<span class="job-card__more">' + T[LANG].detail + " →</span>" +
      "</div></a>"
    );
  }

  function openJobs() {
    return (window.JOBS || []).filter(function (j) {
      return j.status === "open" && j.langs.indexOf(LANG) !== -1;
    });
  }

  // contact links
  document.querySelectorAll("[data-contact]").forEach(function (a) {
    a.href = CONTACT[LANG];
    a.target = "_blank";
    a.rel = "noopener";
  });

  // list page
  var list = document.getElementById("job-list");
  if (list) {
    var jobs = openJobs();
    list.innerHTML = jobs.length ? jobs.map(card).join("") : '<p class="empty">' + T[LANG].noJobs + "</p>";
  }

  // detail page
  var detail = document.getElementById("job-detail");
  if (detail) {
    var id = new URLSearchParams(location.search).get("id");
    var job = openJobs().filter(function (j) { return j.id === id; })[0];
    if (!job) {
      detail.innerHTML = '<p class="empty">' + T[LANG].notFound + '</p><p><a class="link" href="./">' + T[LANG].back + "</a></p>";
      return;
    }
    var d = job[LANG];
    document.title = d.title + " | Kyoryoku";
    var html =
      '<a class="link back" href="./">' + T[LANG].back + "</a>" +
      '<header class="detail-head board">' +
      '<div class="detail-head__ill">' + (ICONS[job.icon] || "") + "</div>" +
      '<div><span class="chip">' + T[LANG].code + "-" + esc(job.id) + "</span>" +
      '<h1 class="chalk-title">' + esc(d.title) + "</h1>" +
      '<p class="detail-head__ja" lang="ja">' + esc(job.ja.title) + "</p></div></header>" +
      '<div class="wage-box"><strong>' + esc(d.wageMain) + "</strong><span>" + esc(d.wageSub) + "</span></div>" +
      '<ul class="job-card__points detail-points">' + d.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>";

    d.sections.forEach(function (s) {
      html += '<section class="cond"><h2>' + esc(s.h) + "</h2><dl>" +
        s.rows.map(function (r) { return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("") +
        "</dl></section>";
    });

    html += '<section class="cond"><h2>' + T[LANG].company + "</h2><dl><dt>" + T[LANG].company + "</dt><dd>" +
      (job.companyName ? esc(job.companyName) : T[LANG].companyHidden) + "</dd></dl></section>";

    html += '<p class="updated">' + T[LANG].updated + ": " + esc(job.updated) + "</p>" +
      '<div class="ask board"><p class="chalk-title small">' + T[LANG].askHint + ': <span class="chalk-orange">' + T[LANG].code + "-" + esc(job.id) + "</span></p>" +
      '<a class="btn btn--orange" data-job-contact href="#">' + T[LANG].askJob + "</a></div>";

    detail.innerHTML = html;
    var a = detail.querySelector("[data-job-contact]");
    a.href = CONTACT[LANG];
    a.target = "_blank";
    a.rel = "noopener";
  }
})();
