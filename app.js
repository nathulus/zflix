(function () {
  "use strict";

  var STORAGE_KEY = "zflix-tracker";
  var EXPORT_FILENAME = "zflix-data.json";
  var UQLOAD_S1E1_URL = "https://uqload.is/embed-yoke7ilgvg2l.html";
  var LEGACY_S1E1_TITLE = "Exemple — lien uqload";

  /** Ordre : S01E01 … S01E22 — URLs page ou embed normalisées vers embed-….html */
  var DEFAULT_S1_RAW_URLS = [
    "https://uqload.is/embed-yoke7ilgvg2l.html",
    "https://uqload.is/embed-jfeu2r1cqyn7.html",
    "https://uqload.is/5ny3epdciay9.html",
    "https://uqload.is/embed-voot9s1nq6yd.html",
    "https://uqload.is/jr32og9oklhc.html",
    "https://uqload.is/embed-x06im046a9gr.html",
    "https://uqload.is/h28cyhdkg79u.html",
    "https://uqload.is/metpuq4qthr3.html",
    "https://uqload.is/qgtessawi018.html",
    "https://uqload.is/nex4qj0ce21s.html",
    "https://uqload.is/ey1ypmum3rr5.html",
    "https://uqload.is/lee75ulih5gl.html",
    "https://uqload.is/wafa7plb86o5.html",
    "https://uqload.is/s5sibny6vvqu.html",
    "https://uqload.is/nra4c5brd3fq.html",
    "https://uqload.is/ilyh90ukzsld.html",
    "https://uqload.is/gwjhr95q1p6w.html",
    "https://uqload.is/8oimogz3i507.html",
    "https://uqload.is/joydpj2u3qu4.html",
    "https://uqload.is/o6zm3kt683zr.html",
    "https://uqload.is/4l4q9r3pmdyq.html",
    "https://uqload.is/i9d5z4roct5k.html",
  ];

  function uqloadToEmbedUrl(url) {
    var s = String(url || "").trim();
    if (!s) return "";
    var embedPath = /\/(embed-[^/?#]+\.html)$/i.exec(s);
    if (embedPath) {
      return "https://uqload.is/" + embedPath[1];
    }
    var m = /uqload\.(?:is|ws)\/([^/?#]+\.html)/i.exec(s);
    if (!m) return s;
    var file = m[1];
    var id = file.replace(/\.html$/i, "");
    if (!id) return s;
    return "https://uqload.is/embed-" + id + ".html";
  }

  /** Ordre : S02E01 … S02E22 — pages uqload.is → embed */
  var DEFAULT_S2_RAW_URLS = [
    "https://uqload.is/xqbjxmeg722b.html",
    "https://uqload.is/lp0s97h7pkgl.html",
    "https://uqload.is/g0su1v780w2j.html",
    "https://uqload.is/lahr7pk3tljf.html",
    "https://uqload.is/2nmjh46k0m4w.html",
    "https://uqload.is/nxxqo52b70yq.html",
    "https://uqload.is/d7fq97ar2392.html",
    "https://uqload.is/x4d7zayk3y1v.html",
    "https://uqload.is/offqklhvo7hw.html",
    "https://uqload.is/l49qxl81oqwy.html",
    "https://uqload.is/m7ifmhrgf9ik.html",
    "https://uqload.is/qfuefw81u8a5.html",
    "https://uqload.is/4ykv5a4g3306.html",
    "https://uqload.is/yp5436mvjeif.html",
    "https://uqload.is/rkm4zsk64wdm.html",
    "https://uqload.is/lo8l8qlr58jo.html",
    "https://uqload.is/275qtlr1dd1p.html",
    "https://uqload.is/slx4qbn68evb.html",
    "https://uqload.is/ivtmqc2wnsha.html",
    "https://uqload.is/9eln8v6vmsvn.html",
    "https://uqload.is/0fwsl0axxv82.html",
    "https://uqload.is/m6rysiupqa74.html",
  ];

  /** Ordre : S03E01 … S03E14 — pages uqload.is */
  var DEFAULT_S3_RAW_URLS = [
    "https://uqload.is/j854dlmv262w.html",
    "https://uqload.is/ic0lkcrnbi07.html",
    "https://uqload.is/8q8j2uyljyyf.html",
    "https://uqload.is/nai2vfwi6jhu.html",
    "https://uqload.is/l08pqs4ku2ld.html",
    "https://uqload.is/kzlwfcx0y67c.html",
    "https://uqload.is/t5dewhi1e3rw.html",
    "https://uqload.is/x4d7zayk3y1v.html",
    "https://uqload.is/6lred1umccyq.html",
    "https://uqload.is/jmouurp7yzgn.html",
    "https://uqload.is/xxdpvhd5hjef.html",
    "https://uqload.is/pofk9quja9xv.html",
    "https://uqload.is/h2twsjvo9nb2.html",
    "https://uqload.is/yp5436mvjeif.html",
  ];

  /** Ordre : S04E01 … S04E24 — pages uqload.is */
  var DEFAULT_S4_RAW_URLS = [
    "https://uqload.is/l842dycfd8vq.html",
    "https://uqload.is/82l137hyb4h6.html",
    "https://uqload.is/thcv7t5fzhk5.html",
    "https://uqload.is/zzctxggx7ohe.html",
    "https://uqload.is/7wqb71er5jdb.html",
    "https://uqload.is/3eu99cgvtrqz.html",
    "https://uqload.is/27b7mszluywx.html",
    "https://uqload.is/0r06pe36xeoz.html",
    "https://uqload.is/5x54cbqt1iuq.html",
    "https://uqload.is/erfgzogjkrl6.html",
    "https://uqload.is/e4ijiwox1e0b.html",
    "https://uqload.is/9fz99y3svhtf.html",
    "https://uqload.is/olz9e6zshudt.html",
    "https://uqload.is/sgckr70k4ifk.html",
    "https://uqload.is/tm3ndxjv0zkb.html",
    "https://uqload.is/r60ue5gssc0o.html",
    "https://uqload.is/3zycb8no7v7f.html",
    "https://uqload.is/mn9ccrs2ldgv.html",
    "https://uqload.is/d1fn8r2ci0wp.html",
    "https://uqload.is/uprwqxsmy8db.html",
    "https://uqload.is/aobyu08syv2h.html",
    "https://uqload.is/w9c75jn9q73w.html",
    "https://uqload.is/05wuinscnbhn.html",
    "https://uqload.is/41ukz1slcq7t.html",
  ];

  /** Ordre : S05E01 … S05E09 — pages uqload.is */
  var DEFAULT_S5_RAW_URLS = [
    "https://uqload.is/c3hpywpsghmr.html",
    "https://uqload.is/2b50fdd86y9c.html",
    "https://uqload.is/9e4qa8lmfh16.html",
    "https://uqload.is/yogudmdxzlir.html",
    "https://uqload.is/zw71solq1rtp.html",
    "https://uqload.is/6ql31m9aimqt.html",
    "https://uqload.is/nbu081q9y5q2.html",
    "https://uqload.is/p354pkzatzhc.html",
    "https://uqload.is/ms1kqj0ja0zv.html",
  ];

  function buildDefaultSeasonS1() {
    var s1 = {};
    for (var i = 0; i < DEFAULT_S1_RAW_URLS.length; i++) {
      var n = i + 1;
      var label = n < 10 ? "0" + n : String(n);
      s1["e" + n] = {
        title: "Prison Break — S01E" + label,
        embedUrl: uqloadToEmbedUrl(DEFAULT_S1_RAW_URLS[i]),
        watched: false,
      };
    }
    return s1;
  }

  function buildDefaultSeasonS2() {
    var s2 = {};
    for (var i = 0; i < DEFAULT_S2_RAW_URLS.length; i++) {
      var n = i + 1;
      var label = n < 10 ? "0" + n : String(n);
      s2["e" + n] = {
        title: "Prison Break — S02E" + label,
        embedUrl: uqloadToEmbedUrl(DEFAULT_S2_RAW_URLS[i]),
        watched: false,
      };
    }
    return s2;
  }

  function buildDefaultSeasonS3() {
    var s3 = {};
    for (var i = 0; i < DEFAULT_S3_RAW_URLS.length; i++) {
      var n = i + 1;
      var label = n < 10 ? "0" + n : String(n);
      s3["e" + n] = {
        title: "Prison Break — S03E" + label,
        embedUrl: uqloadToEmbedUrl(DEFAULT_S3_RAW_URLS[i]),
        watched: false,
      };
    }
    return s3;
  }

  function buildDefaultSeasonS4() {
    var s4 = {};
    for (var i = 0; i < DEFAULT_S4_RAW_URLS.length; i++) {
      var n = i + 1;
      var label = n < 10 ? "0" + n : String(n);
      s4["e" + n] = {
        title: "Prison Break — S04E" + label,
        embedUrl: uqloadToEmbedUrl(DEFAULT_S4_RAW_URLS[i]),
        watched: false,
      };
    }
    return s4;
  }

  function buildDefaultSeasonS5() {
    var s5 = {};
    for (var i = 0; i < DEFAULT_S5_RAW_URLS.length; i++) {
      var n = i + 1;
      var label = n < 10 ? "0" + n : String(n);
      s5["e" + n] = {
        title: "Prison Break — S05E" + label,
        embedUrl: uqloadToEmbedUrl(DEFAULT_S5_RAW_URLS[i]),
        watched: false,
      };
    }
    return s5;
  }

  function parseNumKey(prefix, key) {
    var m = new RegExp("^" + prefix + "(\\d+)$", "i").exec(String(key || "").trim());
    return m ? parseInt(m[1], 10) : 0;
  }

  function sortSeasonKeys(keys) {
    return keys.slice().sort(function (a, b) {
      return parseNumKey("s", a) - parseNumKey("s", b);
    });
  }

  function sortEpisodeKeys(keys) {
    return keys.slice().sort(function (a, b) {
      return parseNumKey("e", a) - parseNumKey("e", b);
    });
  }

  function seasonKeyFromNumber(n) {
    var v = Math.max(1, parseInt(n, 10) || 1);
    return "s" + v;
  }

  function episodeKeyFromNumber(n) {
    var v = Math.max(1, parseInt(n, 10) || 1);
    return "e" + v;
  }

  function refEquals(a, b) {
    return a && b && a.s === b.s && a.e === b.e;
  }

  function defaultStateV2() {
    return {
      version: 2,
      lastPlayed: { s: "s1", e: "e1" },
      seasons: {
        s1: buildDefaultSeasonS1(),
        s2: buildDefaultSeasonS2(),
        s3: buildDefaultSeasonS3(),
        s4: buildDefaultSeasonS4(),
        s5: buildDefaultSeasonS5(),
      },
    };
  }

  function migrateFlatEpisodesToV2(episodes) {
    var seasons = {};
    var list = Array.isArray(episodes) ? episodes : [];
    list.forEach(function (ep, idx) {
      var sk = "s1";
      var ek = "e" + (idx + 1);
      if (!seasons[sk]) seasons[sk] = {};
      seasons[sk][ek] = {
        title: String(ep.title || "Sans titre"),
        embedUrl: String(ep.embedUrl || "").trim(),
        watched: !!ep.watched,
      };
    });
    return seasons;
  }

  function migrateLegacyTitlesInSeasons(seasons) {
    var changed = false;
    Object.keys(seasons || {}).forEach(function (sk) {
      Object.keys(seasons[sk] || {}).forEach(function (ek) {
        var cell = seasons[sk][ek];
        if (
          cell &&
          cell.embedUrl === UQLOAD_S1E1_URL &&
          cell.title === LEGACY_S1E1_TITLE
        ) {
          cell.title = "Saison 1 — Épisode 1";
          changed = true;
        }
      });
    });
    return changed;
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultStateV2();

      var data = JSON.parse(raw);

      if (data && data.version === 2 && data.seasons && typeof data.seasons === "object") {
        if (migrateLegacyTitlesInSeasons(data.seasons)) {
          saveStateRaw(data);
        }
        return normalizeStateV2(data);
      }

      if (data && Array.isArray(data.episodes)) {
        var migrated = {
          version: 2,
          lastPlayed: null,
          seasons: migrateFlatEpisodesToV2(data.episodes),
        };
        if (!Object.keys(migrated.seasons).length) {
          migrated.seasons = defaultStateV2().seasons;
        }
        normalizeStateV2(migrated);
        migrated.lastPlayed = lastRef(migrated);
        saveStateRaw(migrated);
        return migrated;
      }

      return defaultStateV2();
    } catch (err) {
      return defaultStateV2();
    }
  }

  function normalizeStateV2(state) {
    if (!state.lastPlayed || typeof state.lastPlayed !== "object") {
      state.lastPlayed = null;
    } else if (!getEpisode(state, state.lastPlayed)) {
      state.lastPlayed = null;
    }
    return state;
  }

  function saveStateRaw(obj) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
  }

  function saveState(state) {
    saveStateRaw(state);
  }

  function allRefs(state) {
    var out = [];
    var seasons = state.seasons || {};
    sortSeasonKeys(Object.keys(seasons)).forEach(function (s) {
      sortEpisodeKeys(Object.keys(seasons[s] || {})).forEach(function (e) {
        var cell = seasons[s][e];
        if (cell && String(cell.embedUrl || "").trim()) {
          out.push({ s: s, e: e });
        }
      });
    });
    return out;
  }

  function lastRef(state) {
    var refs = allRefs(state);
    return refs.length ? refs[refs.length - 1] : null;
  }

  function anyEpisodeWatched(state) {
    var refs = allRefs(state);
    for (var i = 0; i < refs.length; i++) {
      var cell = getEpisode(state, refs[i]);
      if (cell && cell.watched) return true;
    }
    return false;
  }

  function firstUnwatchedRef(state) {
    var refs = allRefs(state);
    for (var j = 0; j < refs.length; j++) {
      var c = getEpisode(state, refs[j]);
      if (c && !c.watched) return refs[j];
    }
    return null;
  }

  function getEpisode(state, ref) {
    if (!ref || !state.seasons || !state.seasons[ref.s]) return null;
    var cell = state.seasons[ref.s][ref.e];
    return cell || null;
  }

  /** Rien de coché → S01E01 ; sinon premier épisode encore non vu ; tout vu → dernier. */
  function pickStartRef(state) {
    var refs = allRefs(state);
    if (!refs.length) return null;

    if (!anyEpisodeWatched(state)) {
      return refs[0];
    }

    var unwatched = firstUnwatchedRef(state);
    if (unwatched) return unwatched;

    return refs[refs.length - 1];
  }

  var state = loadState();
  var activeRef = null;

  var elPlayer = document.getElementById("player");
  var elPlaceholder = document.getElementById("player-placeholder");
  var elOpenTab = document.getElementById("open-tab");
  var elEmbedWarning = document.getElementById("embed-warning");
  var elList = document.getElementById("episode-list");
  var elForm = document.getElementById("form-episode");
  var elBtnAdd = document.getElementById("btn-add-episode");
  var elBtnCancel = document.getElementById("btn-cancel-form");
  var elBtnReset = document.getElementById("btn-reset");
  var elBtnExport = document.getElementById("btn-export-json");
  var elBtnImport = document.getElementById("btn-import-json");
  var elFileImport = document.getElementById("file-import-json");

  function setPlayer(ref) {
    var ep = ref ? getEpisode(state, ref) : null;
    var url = ep && String(ep.embedUrl || "").trim();
    if (!url) {
      elPlayer.src = "about:blank";
      elPlaceholder.classList.remove("is-hidden");
      elOpenTab.hidden = true;
      elEmbedWarning.hidden = true;
      activeRef = null;
      renderList();
      return;
    }
    activeRef = { s: ref.s, e: ref.e };
    state.lastPlayed = { s: ref.s, e: ref.e };
    saveState(state);
    elPlaceholder.classList.add("is-hidden");
    elPlayer.src = url;
    elOpenTab.href = url;
    elOpenTab.hidden = false;
    elEmbedWarning.hidden = false;
    renderList();
  }

  function renderList() {
    elList.innerHTML = "";
    var seasons = state.seasons || {};
    sortSeasonKeys(Object.keys(seasons)).forEach(function (sk) {
      sortEpisodeKeys(Object.keys(seasons[sk] || {})).forEach(function (ek) {
        var ep = seasons[sk][ek];
        if (!ep) return;

        var ref = { s: sk, e: ek };
        var li = document.createElement("li");
        li.className = "episode-item";
        if (activeRef && refEquals(activeRef, ref)) li.classList.add("is-active");

        var cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = !!ep.watched;
        cb.title = "Marquer comme vu";
        cb.addEventListener("click", function (ev) {
          ev.stopPropagation();
        });
        cb.addEventListener("change", function () {
          ep.watched = cb.checked;
          saveState(state);
          if (cb.checked) {
            var order = allRefs(state);
            var idx = -1;
            for (var ri = 0; ri < order.length; ri++) {
              if (refEquals(order[ri], ref)) {
                idx = ri;
                break;
              }
            }
            if (idx >= 0 && idx + 1 < order.length) {
              setPlayer(order[idx + 1]);
              return;
            }
          }
          renderList();
        });

        var title = document.createElement("p");
        title.className = "episode-title" + (ep.watched ? " is-watched" : "");
        title.textContent = ep.title || sk.toUpperCase() + " " + ek.toUpperCase();

        var del = document.createElement("button");
        del.type = "button";
        del.className = "episode-delete";
        del.setAttribute("aria-label", "Supprimer");
        del.textContent = "×";
        del.addEventListener("click", function (ev) {
          ev.stopPropagation();
          var wasActive = activeRef && refEquals(activeRef, ref);
          if (state.lastPlayed && refEquals(state.lastPlayed, ref)) {
            state.lastPlayed = null;
          }
          delete state.seasons[sk][ek];
          if (!Object.keys(state.seasons[sk]).length) {
            delete state.seasons[sk];
          }
          var refsAfter = allRefs(state);
          if (!refsAfter.length) {
            activeRef = null;
            state.lastPlayed = null;
            saveState(state);
            elPlayer.src = "about:blank";
            elPlaceholder.classList.remove("is-hidden");
            elOpenTab.hidden = true;
            elEmbedWarning.hidden = true;
            renderList();
            return;
          }
          if (wasActive) {
            setPlayer(refsAfter[refsAfter.length - 1]);
            return;
          }
          saveState(state);
          renderList();
        });

        li.appendChild(cb);
        li.appendChild(title);
        li.appendChild(del);

        li.addEventListener("click", function () {
          setPlayer(ref);
        });

        elList.appendChild(li);
      });
    });
  }

  elBtnAdd.addEventListener("click", function () {
    elForm.classList.toggle("is-open");
    if (elForm.classList.contains("is-open")) {
      elForm.querySelector('[name="title"]').focus();
    }
  });

  elBtnCancel.addEventListener("click", function () {
    elForm.classList.remove("is-open");
    elForm.reset();
  });

  elForm.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var fd = new FormData(elForm);
    var title = (fd.get("title") || "").toString().trim();
    var embedUrl = (fd.get("embedUrl") || "").toString().trim();
    var seasonNum = fd.get("season");
    var episodeNum = fd.get("episode");
    if (!title || !embedUrl) return;

    var sk = seasonKeyFromNumber(seasonNum);
    var ek = episodeKeyFromNumber(episodeNum);

    if (!state.seasons[sk]) state.seasons[sk] = {};
    state.seasons[sk][ek] = {
      title: title,
      embedUrl: embedUrl,
      watched: false,
    };
    saveState(state);
    elForm.reset();
    elForm.classList.remove("is-open");
    setPlayer({ s: sk, e: ek });
    renderList();
  });

  elBtnReset.addEventListener("click", function () {
    if (
      !confirm(
        "Supprimer toutes les saisons / épisodes et l’historique sur cet appareil ?"
      )
    ) {
      return;
    }
    localStorage.removeItem(STORAGE_KEY);
    state = defaultStateV2();
    saveState(state);
    activeRef = null;
    elPlayer.src = "about:blank";
    elPlaceholder.classList.remove("is-hidden");
    elOpenTab.hidden = true;
    elEmbedWarning.hidden = true;
    var start = pickStartRef(state);
    if (start) setPlayer(start);
    else renderList();
  });

  function exportJson() {
    var payload = {
      version: 2,
      lastPlayed: state.lastPlayed,
      seasons: state.seasons,
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = EXPORT_FILENAME;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function importJsonFile(file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(reader.result);
        if (!data || typeof data.seasons !== "object") {
          alert("Fichier JSON invalide : propriété « seasons » attendue.");
          return;
        }
        if (
          !confirm(
            "Remplacer les données locales par ce fichier ? Cette action est définitive."
          )
        ) {
          return;
        }
        state = {
          version: 2,
          lastPlayed: data.lastPlayed || null,
          seasons: data.seasons,
        };
        normalizeStateV2(state);
        if (!allRefs(state).length) {
          alert("Aucun épisode valide dans le fichier.");
          return;
        }
        saveState(state);
        var start = pickStartRef(state);
        if (start) setPlayer(start);
        else renderList();
      } catch (err) {
        alert("Impossible de lire le JSON.");
      }
    };
    reader.readAsText(file, "utf-8");
  }

  elBtnExport.addEventListener("click", exportJson);

  elBtnImport.addEventListener("click", function () {
    elFileImport.click();
  });

  elFileImport.addEventListener("change", function () {
    var f = elFileImport.files && elFileImport.files[0];
    elFileImport.value = "";
    if (f) importJsonFile(f);
  });

  var refs = allRefs(state);
  if (refs.length) {
    var start = pickStartRef(state);
    if (start) setPlayer(start);
    else renderList();
  } else {
    renderList();
  }
})();
