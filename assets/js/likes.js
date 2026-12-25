(function () {
  var btn = document.getElementById("like-button");
  if (!btn) return;

  var countEl = document.getElementById("like-count");
  var slug = btn.getAttribute("data-slug");
  var endpoint = (btn.getAttribute("data-endpoint") || "").replace(/\/+$/, "");
  if (!slug) return;

  var storageKey = "liked:" + slug;
  var persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

  function toPersian(n) {
    return String(Math.max(0, n)).replace(/\d/g, function (d) {
      return persianDigits[Number(d)];
    });
  }

  function readLiked() {
    try {
      return localStorage.getItem(storageKey) === "1";
    } catch (e) {
      return false;
    }
  }

  function writeLiked(val) {
    try {
      if (val) {
        localStorage.setItem(storageKey, "1");
      } else {
        localStorage.removeItem(storageKey);
      }
    } catch (e) {}
  }

  var liked = readLiked();
  var count = null;
  var inflight = false;

  function render() {
    btn.classList.toggle("is-liked", liked);
    btn.setAttribute("aria-pressed", liked ? "true" : "false");
    btn.setAttribute("aria-label", liked ? "برداشتن پسند" : "پسندیدن این نوشته");
    if (countEl) {
      countEl.textContent = count === null ? "" : toPersian(count);
    }
  }

  render();

  if (endpoint) {
    fetch(endpoint + "/likes?slug=" + encodeURIComponent(slug), {
      method: "GET",
      mode: "cors",
    })
      .then(function (res) {
        return res.ok ? res.json() : null;
      })
      .then(function (data) {
        if (data && typeof data.count === "number") {
          count = data.count;
          render();
        }
      })
      .catch(function () {});
  } else {
    // Local dev preview mode (no Worker endpoint configured yet)
    count = liked ? 1 : 0;
    render();
  }

  btn.addEventListener("click", function () {
    if (inflight) return;

    var nextLiked = !liked;
    var delta = nextLiked ? 1 : -1;
    var prevLiked = liked;
    var prevCount = count;

    liked = nextLiked;
    if (count !== null) {
      count = Math.max(0, count + delta);
    }
    writeLiked(liked);
    render();

    if (nextLiked) {
      btn.classList.remove("is-popping");
      void btn.offsetWidth;
      btn.classList.add("is-popping");
    }

    if (!endpoint) return;

    inflight = true;
    fetch(endpoint + "/likes", {
      method: "POST",
      mode: "cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: slug, delta: delta }),
    })
      .then(function (res) {
        if (!res.ok) throw new Error("request failed");
        return res.json();
      })
      .then(function (data) {
        if (data && typeof data.count === "number") {
          count = data.count;
          render();
        }
      })
      .catch(function () {
        liked = prevLiked;
        count = prevCount;
        writeLiked(liked);
        render();
      })
      .finally(function () {
        inflight = false;
      });
  });
})();
