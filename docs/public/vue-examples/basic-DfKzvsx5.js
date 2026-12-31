import { p as R, r as Q, m as ee } from "./part-Bb0-4wn7.js";
import { c as te } from "./context-B4x2VTXs.js";
import { c as ie, a4 as ae, X as re, b as O, d as u, e as w, a5 as ne, f as se, w as oe, k as le, h as M, o as ce } from "./zag-QztyoWie.js";
import { r as pe } from "./raf-BdJpLtVt.js";
import { h as E, f as de, r as U, g as me, d as ue, c as fe, w as z, u as L, o as ge, a as C, b as B } from "./mount-SnJmq5X-.js";
import { v as _e } from "./visually-hidden-D4zWbAmo.js";
var ve = ie("file-upload").parts(
  "root",
  "dropzone",
  "item",
  "itemDeleteTrigger",
  "itemGroup",
  "itemName",
  "itemPreview",
  "itemPreviewImage",
  "itemSizeText",
  "label",
  "trigger",
  "clearTrigger"
), _ = ve.build(), xe = (e) => typeof e.getAsEntry == "function" ? e.getAsEntry() : typeof e.webkitGetAsEntry == "function" ? e.webkitGetAsEntry() : null, H = (e) => e.isDirectory, N = (e) => e.isFile, S = (e, t) => (Object.defineProperty(e, "relativePath", { value: t ? `${t}/${e.name}` : e.name }), e), Fe = (e, t) => Promise.all(
  Array.from(e).filter((a) => a.kind === "file").map((a) => {
    const i = xe(a);
    if (!i) return null;
    if (H(i) && t)
      return Y(i.createReader(), `${i.name}`);
    if (N(i) && typeof a.getAsFile == "function") {
      const r = a.getAsFile();
      return Promise.resolve(r ? S(r, "") : null);
    }
    if (N(i))
      return new Promise((r) => {
        i.file((p) => {
          r(S(p, ""));
        });
      });
  }).filter((a) => a)
), Y = (e, t = "") => new Promise((a) => {
  const i = [], r = () => {
    e.readEntries((p) => {
      if (p.length === 0) {
        a(Promise.all(i).then((d) => d.flat()));
        return;
      }
      const c = p.map((d) => {
        if (!d) return null;
        if (H(d))
          return Y(d.createReader(), `${t}${d.name}`);
        if (N(d))
          return new Promise((s) => {
            d.file((l) => {
              s(S(l, t));
            });
          });
      }).filter((d) => d);
      i.push(Promise.all(c)), r();
    });
  };
  r();
});
function he(e) {
  return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || /\w+\/[-+.\w]+/g.test(e);
}
function ye(e) {
  return /^.*\.[\w]+$/.test(e);
}
var q = (e) => he(e) || ye(e);
function Ee(e) {
  if (e != null)
    return typeof e == "string" ? e : Array.isArray(e) ? e.filter(q).join(",") : Object.entries(e).reduce((t, [a, i]) => [...t, a, ...i], []).filter(q).join(",");
}
var j = (e, t) => e.name === t.name && e.size === t.size && e.type === t.type, T = (e) => e != null;
function be(e, t, a) {
  if (T(e.size))
    if (T(t) && T(a)) {
      if (e.size > a) return [!1, "FILE_TOO_LARGE"];
      if (e.size < t) return [!1, "FILE_TOO_SMALL"];
    } else {
      if (T(t) && e.size < t)
        return [!1, "FILE_TOO_SMALL"];
      if (T(a) && e.size > a)
        return [!1, "FILE_TOO_LARGE"];
    }
  return [!0, null];
}
var we = "3g2_video/3gpp2[3gp,3gpp_video/3gpp[3mf_model/3mf[7z_application/x-7z-compressed[aac_audio/aac[ac_application/pkix-attr-cert[adp_audio/adpcm[adts_audio/aac[ai_application/postscript[aml_application/automationml-aml+xml[amlx_application/automationml-amlx+zip[amr_audio/amr[apk_application/vnd.android.package-archive[apng_image/apng[appcache,manifest_text/cache-manifest[appinstaller_application/appinstaller[appx_application/appx[appxbundle_application/appxbundle[asc_application/pgp-keys[atom_application/atom+xml[atomcat_application/atomcat+xml[atomdeleted_application/atomdeleted+xml[atomsvc_application/atomsvc+xml[au,snd_audio/basic[avi_video/x-msvideo[avci_image/avci[avcs_image/avcs[avif_image/avif[aw_application/applixware[bdoc_application/bdoc[bin,bpk,buffer,deb,deploy,dist,distz,dll,dmg,dms,dump,elc,exe,img,iso,lrf,mar,msi,msm,msp,pkg,so_application/octet-stream[bmp,dib_image/bmp[btf,btif_image/prs.btif[bz2_application/x-bzip2[c_text/x-c[ccxml_application/ccxml+xml[cdfx_application/cdfx+xml[cdmia_application/cdmi-capability[cdmic_application/cdmi-container[cdmid_application/cdmi-domain[cdmio_application/cdmi-object[cdmiq_application/cdmi-queue[cer_application/pkix-cert[cgm_image/cgm[cjs_application/node[class_application/java-vm[coffee,litcoffee_text/coffeescript[conf,def,in,ini,list,log,text,txt_text/plain[cpp,cxx,cc_text/x-c++src[cpl_application/cpl+xml[cpt_application/mac-compactpro[crl_application/pkix-crl[css_text/css[csv_text/csv[cu_application/cu-seeme[cwl_application/cwl[cww_application/prs.cww[davmount_application/davmount+xml[dbk_application/docbook+xml[doc_application/msword[docx_application/vnd.openxmlformats-officedocument.wordprocessingml.document[dsc_text/prs.lines.tag[dssc_application/dssc+der[dtd_application/xml-dtd[dwd_application/atsc-dwd+xml[ear,jar,war_application/java-archive[ecma_application/ecmascript[emf_image/emf[eml,mime_message/rfc822[emma_application/emma+xml[emotionml_application/emotionml+xml[eot_application/vnd.ms-fontobject[eps,ps_application/postscript[epub_application/epub+zip[exi_application/exi[exp_application/express[exr_image/aces[ez_application/andrew-inset[fdf_application/fdf[fdt_application/fdt+xml[fits_image/fits[flac_audio/flac[flv_video/x-flv[g3_image/g3fax[geojson_application/geo+json[gif_image/gif[glb_model/gltf-binary[gltf_model/gltf+json[gml_application/gml+xml[go_text/x-go[gpx_application/gpx+xml[gz_application/gzip[h_text/x-h[h261_video/h261[h263_video/h263[h264_video/h264[heic_image/heic[heics_image/heic-sequence[heif_image/heif[heifs_image/heif-sequence[htm,html,shtml_text/html[ico_image/x-icon[icns_image/x-icns[ics,ifb_text/calendar[iges,igs_model/iges[ink,inkml_application/inkml+xml[ipa_application/octet-stream[java_text/x-java-source[jp2,jpg2_image/jp2[jpeg,jpe,jpg_image/jpeg[jpf,jpx_image/jpx[jpm,jpgm_image/jpm[jpgv_video/jpeg[jph_image/jph[js,mjs_text/javascript[json_application/json[json5_application/json5[jsonld_application/ld+json[jsx_text/jsx[jxl_image/jxl[jxr_image/jxr[ktx_image/ktx[ktx2_image/ktx2[less_text/less[m1v,m2v,mpe,mpeg,mpg_video/mpeg[m4a_audio/mp4[m4v_video/x-m4v[md,markdown_text/markdown[mid,midi,kar,rmi_audio/midi[mkv_video/x-matroska[mp2,mp2a,mp3,mpga,m3a,m2a_audio/mpeg[mp4,mp4v,mpg4_video/mp4[mp4a_audio/mp4[mp4s,m4p_application/mp4[odp_application/vnd.oasis.opendocument.presentation[oda_application/oda[ods_application/vnd.oasis.opendocument.spreadsheet[odt_application/vnd.oasis.opendocument.text[oga,ogg,opus,spx_audio/ogg[ogv_video/ogg[ogx_application/ogg[otf_font/otf[p12,pfx_application/x-pkcs12[pdf_application/pdf[pem_application/x-pem-file[php_text/x-php[png_image/png[ppt_application/vnd.ms-powerpoint[pptx_application/vnd.openxmlformats-officedocument.presentationml.presentation[pskcxml_application/pskc+xml[psd_image/vnd.adobe.photoshop[py_text/x-python[qt,mov_video/quicktime[rar_application/vnd.rar[rdf_application/rdf+xml[rtf_text/rtf[sass_text/x-sass[scss_text/x-scss[sgm,sgml_text/sgml[sh_application/x-sh[svg,svgz_image/svg+xml[swf_application/x-shockwave-flash[tar_application/x-tar[tif,tiff_image/tiff[toml_application/toml[ts_video/mp2t[tsx_text/tsx[tsv_text/tab-separated-values[ttc_font/collection[ttf_font/ttf[vtt_text/vtt[wasm_application/wasm[wav_audio/wav[weba_audio/webm[webm_video/webm[webmanifest_application/manifest+json[webp_image/webp[wma_audio/x-ms-wma[wmv_video/x-ms-wmv[woff_font/woff[woff2_font/woff2[xls_application/vnd.ms-excel[xlsx_application/vnd.openxmlformats-officedocument.spreadsheetml.sheet[xml_application/xml[xz_application/x-xz[yaml,yml_text/yaml[zip_application/zip", je = new Map(
  we.split("[").flatMap((e) => {
    const [t, a] = e.split("_");
    return t.split(",").map((i) => [i, a]);
  })
);
function Ie(e) {
  const t = e.split(".").pop();
  return t && je.get(t) || null;
}
function Pe(e, t) {
  if (e && t) {
    const a = Array.isArray(t) ? t : typeof t == "string" ? t.split(",") : [];
    if (a.length === 0) return !0;
    const i = e.name || "", r = (e.type || Ie(i) || "").toLowerCase(), p = r.replace(/\/.*$/, "");
    return a.some((c) => {
      const d = c.trim().toLowerCase();
      return d.charAt(0) === "." ? i.toLowerCase().endsWith(d) : d.endsWith("/*") ? p === d.replace(/\/.*$/, "") : r === d;
    });
  }
  return !0;
}
function Te(e, t) {
  const a = e.type === "application/x-moz-file" || Pe(e, t);
  return [a, a ? null : "FILE_INVALID_TYPE"];
}
function De(e) {
  const t = /* @__PURE__ */ new Map();
  return function(i, r) {
    const p = i + (r ? Object.entries(r).sort((d, s) => d[0] < s[0] ? -1 : 1).join() : "");
    if (t.has(p))
      return t.get(p);
    let c = new e(i, r);
    return t.set(p, c), c;
  };
}
var Le = De(Intl.NumberFormat);
function Oe(e, t, a = {}) {
  return Le(t, a).format(e);
}
var Re = ["", "kilo", "mega", "giga", "tera"], ke = ["", "kilo", "mega", "giga", "tera", "peta"], Ae = (e, t = "en-US", a = {}) => {
  if (Number.isNaN(e)) return "";
  if (e === 0) return "0 B";
  const { unitSystem: i = "decimal", precision: r = 3, unit: p = "byte", unitDisplay: c = "short" } = a, d = i === "binary" ? 1024 : 1e3, s = p === "bit" ? Re : ke, l = e < 0;
  let f = Math.abs(e), v = 0;
  for (; f >= d && v < s.length - 1; )
    f /= d, v++;
  const x = parseFloat(f.toPrecision(r)), b = l ? -x : x;
  return Oe(b, t, {
    style: "unit",
    unit: s[v] + p,
    unitDisplay: c
  });
}, J = (e) => e.ids?.root ?? `file:${e.id}`, X = (e) => e.ids?.dropzone ?? `file:${e.id}:dropzone`, $ = (e) => e.ids?.hiddenInput ?? `file:${e.id}:input`, ze = (e) => e.ids?.trigger ?? `file:${e.id}:trigger`, Ce = (e) => e.ids?.label ?? `file:${e.id}:label`, Ne = (e, t) => e.ids?.item?.(t) ?? `file:${e.id}:item:${t}`, Se = (e, t) => e.ids?.itemName?.(t) ?? `file:${e.id}:item-name:${t}`, $e = (e, t) => e.ids?.itemSizeText?.(t) ?? `file:${e.id}:item-size:${t}`, Ue = (e, t) => e.ids?.itemPreview?.(t) ?? `file:${e.id}:item-preview:${t}`, Ve = (e, t) => e.ids?.itemDeleteTrigger?.(t) ?? `file:${e.id}:item-delete:${t}`, D = (e) => ae(`${e.name}-${e.size}`), Me = (e) => e.getById(J(e)), Z = (e) => e.getById($(e)), Be = (e) => e.getById(X(e));
function G(e) {
  const t = O(e);
  return e.dataTransfer ? e.dataTransfer.types.some((a) => a === "Files" || a === "application/x-moz-file") : !!t && "files" in t;
}
function qe(e, t, a) {
  const { prop: i, computed: r } = e;
  return !r("multiple") && t > 1 ? !1 : !r("multiple") && t + a.length === 2 ? !0 : !(t + a.length > i("maxFiles"));
}
function W(e, t, a = [], i = []) {
  const { prop: r, computed: p } = e, c = [], d = [], s = {
    acceptedFiles: a,
    rejectedFiles: i
  };
  return t.forEach((l) => {
    const [y, f] = Te(l, p("acceptAttr")), [v, x] = be(l, r("minFileSize"), r("maxFileSize")), b = a.some((o) => j(o, l)) || c.some((o) => j(o, l)), F = r("validate")?.(l, s), P = F ? F.length === 0 : !0;
    if (y && v && P && !b)
      c.push(l);
    else {
      const o = [f, x];
      b && o.push("FILE_EXISTS"), P || o.push(...F ?? []), d.push({ file: l, errors: o.filter(Boolean) });
    }
  }), qe(e, c.length, a) || (c.forEach((l) => {
    d.push({ file: l, errors: ["TOO_MANY_FILES"] });
  }), c.splice(0)), {
    acceptedFiles: c,
    rejectedFiles: d
  };
}
function Ze(e, t) {
  const a = re(e);
  try {
    if ("DataTransfer" in a) {
      const i = new a.DataTransfer();
      t.forEach((r) => {
        i.items.add(r);
      }), e.files = i.files;
    }
  } catch {
  }
}
var h = "accepted", Ge = "button, a[href], input:not([type='file']), select, textarea, [tabindex], [contenteditable]";
function K(e, t) {
  if (!e || e.getAttribute("type") === "file") return !1;
  const a = e.closest(Ge);
  return a != t && w(t, a);
}
function We(e, t) {
  const { state: a, send: i, prop: r, computed: p, scope: c, context: d } = e, s = !!r("disabled"), l = !!r("readOnly"), y = !!r("required"), f = r("allowDrop"), v = r("translations"), x = a.matches("dragging"), b = a.matches("focused") && !s, F = d.get("acceptedFiles"), P = r("maxFiles");
  return {
    dragging: x,
    focused: b,
    disabled: s,
    readOnly: l,
    transforming: d.get("transforming"),
    maxFilesReached: F.length >= P,
    remainingFiles: Math.max(0, P - F.length),
    openFilePicker() {
      s || l || i({ type: "OPEN" });
    },
    deleteFile(o, n = h) {
      s || l || i({ type: "FILE.DELETE", file: o, itemType: n });
    },
    acceptedFiles: F,
    rejectedFiles: d.get("rejectedFiles"),
    setFiles(o) {
      s || l || i({ type: "FILES.SET", files: o, count: o.length });
    },
    clearRejectedFiles() {
      s || l || i({ type: "REJECTED_FILES.CLEAR" });
    },
    clearFiles() {
      s || l || i({ type: "FILES.CLEAR" });
    },
    getFileSize(o) {
      return Ae(o.size, r("locale"));
    },
    createFileUrl(o, n) {
      const m = c.getWin(), g = m.URL.createObjectURL(o);
      return n(g), () => m.URL.revokeObjectURL(g);
    },
    setClipboardFiles(o) {
      if (s || l) return !1;
      const m = Array.from(o?.items ?? []).reduce((g, A) => {
        if (A.kind !== "file") return g;
        const V = A.getAsFile();
        return V ? [...g, V] : g;
      }, []);
      return m.length ? (i({ type: "FILE.SELECT", files: m }), !0) : !1;
    },
    getRootProps() {
      return t.element({
        ..._.root.attrs,
        dir: r("dir"),
        id: J(c),
        "data-disabled": u(s),
        "data-readonly": u(l),
        "data-dragging": u(x)
      });
    },
    getDropzoneProps(o = {}) {
      return t.element({
        ..._.dropzone.attrs,
        dir: r("dir"),
        id: X(c),
        tabIndex: s || l || o.disableClick ? void 0 : 0,
        role: o.disableClick ? "application" : "button",
        "aria-label": v.dropzone,
        "aria-disabled": s || l || void 0,
        "data-invalid": u(r("invalid")),
        "data-disabled": u(s),
        "data-readonly": u(l),
        "data-dragging": u(x),
        onKeyDown(n) {
          if (s || l || n.defaultPrevented) return;
          const m = O(n);
          w(n.currentTarget, m) && (K(m, n.currentTarget) || o.disableClick || n.key !== "Enter" && n.key !== " " || i({ type: "DROPZONE.CLICK", src: "keydown" }));
        },
        onClick(n) {
          if (s || l || n.defaultPrevented || o.disableClick) return;
          const m = O(n);
          w(n.currentTarget, m) && (K(m, n.currentTarget) || (n.currentTarget.localName === "label" && n.preventDefault(), i({ type: "DROPZONE.CLICK" })));
        },
        onDragOver(n) {
          if (s || l || !f) return;
          n.preventDefault(), n.stopPropagation();
          try {
            n.dataTransfer.dropEffect = "copy";
          } catch {
          }
          if (!G(n)) return;
          const g = n.dataTransfer.items.length;
          i({ type: "DROPZONE.DRAG_OVER", count: g });
        },
        onDragLeave(n) {
          s || l || f && (w(n.currentTarget, n.relatedTarget) || i({ type: "DROPZONE.DRAG_LEAVE" }));
        },
        onDrop(n) {
          s || l || (f && (n.preventDefault(), n.stopPropagation()), !G(n)) || Fe(n.dataTransfer.items, r("directory")).then((g) => {
            i({ type: "DROPZONE.DROP", files: ne(g) });
          });
        },
        onFocus() {
          s || l || i({ type: "DROPZONE.FOCUS" });
        },
        onBlur() {
          s || l || i({ type: "DROPZONE.BLUR" });
        }
      });
    },
    getTriggerProps() {
      return t.button({
        ..._.trigger.attrs,
        dir: r("dir"),
        id: ze(c),
        disabled: s || l,
        "data-disabled": u(s),
        "data-readonly": u(l),
        "data-invalid": u(r("invalid")),
        type: "button",
        onClick(o) {
          s || l || (w(Be(c), o.currentTarget) && o.stopPropagation(), i({ type: "OPEN" }));
        }
      });
    },
    getHiddenInputProps() {
      return t.input({
        id: $(c),
        tabIndex: -1,
        disabled: s || l,
        type: "file",
        required: r("required"),
        capture: r("capture"),
        name: r("name"),
        accept: p("acceptAttr"),
        webkitdirectory: r("directory") ? "" : void 0,
        multiple: p("multiple") || r("maxFiles") > 1,
        // exclude from accessibility tree since the dropzone/trigger provides the accessible interface
        "aria-hidden": !0,
        onClick(o) {
          o.stopPropagation(), o.currentTarget.value = "";
        },
        onInput(o) {
          if (s || l) return;
          const { files: n } = o.currentTarget;
          i({ type: "FILE.SELECT", files: n ? Array.from(n) : [] });
        },
        style: _e
      });
    },
    getItemGroupProps(o = {}) {
      const { type: n = h } = o;
      return t.element({
        ..._.itemGroup.attrs,
        dir: r("dir"),
        "data-disabled": u(s),
        "data-type": n
      });
    },
    getItemProps(o) {
      const { file: n, type: m = h } = o;
      return t.element({
        ..._.item.attrs,
        dir: r("dir"),
        id: Ne(c, D(n)),
        "data-disabled": u(s),
        "data-type": m
      });
    },
    getItemNameProps(o) {
      const { file: n, type: m = h } = o;
      return t.element({
        ..._.itemName.attrs,
        dir: r("dir"),
        id: Se(c, D(n)),
        "data-disabled": u(s),
        "data-type": m
      });
    },
    getItemSizeTextProps(o) {
      const { file: n, type: m = h } = o;
      return t.element({
        ..._.itemSizeText.attrs,
        dir: r("dir"),
        id: $e(c, D(n)),
        "data-disabled": u(s),
        "data-type": m
      });
    },
    getItemPreviewProps(o) {
      const { file: n, type: m = h } = o;
      return t.element({
        ..._.itemPreview.attrs,
        dir: r("dir"),
        id: Ue(c, D(n)),
        "data-disabled": u(s),
        "data-type": m
      });
    },
    getItemPreviewImageProps(o) {
      const { file: n, url: m, type: g = h } = o;
      if (!n.type.startsWith("image/"))
        throw new Error("Preview Image is only supported for image files");
      return t.img({
        ..._.itemPreviewImage.attrs,
        alt: v.itemPreview?.(n),
        src: m,
        "data-disabled": u(s),
        "data-type": g
      });
    },
    getItemDeleteTriggerProps(o) {
      const { file: n, type: m = h } = o;
      return t.button({
        ..._.itemDeleteTrigger.attrs,
        dir: r("dir"),
        id: Ve(c, D(n)),
        type: "button",
        disabled: s || l,
        "data-disabled": u(s),
        "data-readonly": u(l),
        "data-type": m,
        "aria-label": v.deleteFile?.(n),
        onClick() {
          s || l || i({ type: "FILE.DELETE", file: n, itemType: m });
        }
      });
    },
    getLabelProps() {
      return t.label({
        ..._.label.attrs,
        dir: r("dir"),
        id: Ce(c),
        htmlFor: $(c),
        "data-disabled": u(s),
        "data-required": u(y)
      });
    },
    getClearTriggerProps() {
      return t.button({
        ..._.clearTrigger.attrs,
        dir: r("dir"),
        type: "button",
        disabled: s || l,
        hidden: F.length === 0,
        "data-disabled": u(s),
        "data-readonly": u(l),
        onClick(o) {
          o.defaultPrevented || s || l || i({ type: "FILES.CLEAR" });
        }
      });
    }
  };
}
var Ke = se({
  props({ props: e }) {
    return {
      minFileSize: 0,
      maxFileSize: Number.POSITIVE_INFINITY,
      maxFiles: 1,
      allowDrop: !0,
      preventDocumentDrop: !0,
      defaultAcceptedFiles: [],
      ...e,
      translations: {
        dropzone: "dropzone",
        itemPreview: (t) => `preview of ${t.name}`,
        deleteFile: (t) => `delete file ${t.name}`,
        ...e.translations
      }
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop: e, bindable: t, getContext: a }) {
    return {
      acceptedFiles: t(() => ({
        defaultValue: e("defaultAcceptedFiles"),
        value: e("acceptedFiles"),
        isEqual: (i, r) => i.length === r?.length && i.every((p, c) => j(p, r[c])),
        hash(i) {
          return i.map((r) => `${r.name}-${r.size}`).join(",");
        },
        onChange(i) {
          const r = a();
          e("onFileAccept")?.({ files: i }), e("onFileChange")?.({ acceptedFiles: i, rejectedFiles: r.get("rejectedFiles") });
        }
      })),
      rejectedFiles: t(() => ({
        defaultValue: [],
        isEqual: (i, r) => i.length === r?.length && i.every((p, c) => j(p.file, r[c].file)),
        onChange(i) {
          const r = a();
          e("onFileReject")?.({ files: i }), e("onFileChange")?.({ acceptedFiles: r.get("acceptedFiles"), rejectedFiles: i });
        }
      })),
      transforming: t(() => ({
        defaultValue: !1
      }))
    };
  },
  computed: {
    acceptAttr: ({ prop: e }) => Ee(e("accept")),
    multiple: ({ prop: e }) => e("maxFiles") > 1
  },
  watch({ track: e, context: t, action: a }) {
    e([() => t.hash("acceptedFiles")], () => {
      a(["syncInputElement"]);
    });
  },
  on: {
    "FILES.SET": {
      actions: ["setFiles"]
    },
    "FILE.SELECT": {
      actions: ["setEventFiles"]
    },
    "FILE.DELETE": {
      actions: ["removeFile"]
    },
    "FILES.CLEAR": {
      actions: ["clearFiles"]
    },
    "REJECTED_FILES.CLEAR": {
      actions: ["clearRejectedFiles"]
    }
  },
  effects: ["preventDocumentDrop"],
  states: {
    idle: {
      on: {
        OPEN: {
          actions: ["openFilePicker"]
        },
        "DROPZONE.CLICK": {
          actions: ["openFilePicker"]
        },
        "DROPZONE.FOCUS": {
          target: "focused"
        },
        "DROPZONE.DRAG_OVER": {
          target: "dragging"
        }
      }
    },
    focused: {
      on: {
        "DROPZONE.BLUR": {
          target: "idle"
        },
        OPEN: {
          actions: ["openFilePicker"]
        },
        "DROPZONE.CLICK": {
          actions: ["openFilePicker"]
        },
        "DROPZONE.DRAG_OVER": {
          target: "dragging"
        }
      }
    },
    dragging: {
      on: {
        "DROPZONE.DROP": {
          target: "idle",
          actions: ["setEventFiles"]
        },
        "DROPZONE.DRAG_LEAVE": {
          target: "idle"
        }
      }
    }
  },
  implementations: {
    effects: {
      preventDocumentDrop({ prop: e, scope: t }) {
        if (!e("preventDocumentDrop") || !e("allowDrop") || e("disabled")) return;
        const a = t.getDoc(), i = (p) => {
          p?.preventDefault();
        }, r = (p) => {
          w(Me(t), O(p)) || p.preventDefault();
        };
        return le(M(a, "dragover", i, !1), M(a, "drop", r, !1));
      }
    },
    actions: {
      syncInputElement({ scope: e, context: t }) {
        queueMicrotask(() => {
          const a = Z(e);
          if (!a) return;
          Ze(a, t.get("acceptedFiles"));
          const i = e.getWin();
          a.dispatchEvent(new i.Event("change", { bubbles: !0 }));
        });
      },
      openFilePicker({ scope: e }) {
        pe(() => {
          Z(e)?.click();
        });
      },
      setFiles(e) {
        const { computed: t, context: a, event: i } = e, { acceptedFiles: r, rejectedFiles: p } = W(e, i.files);
        a.set(
          "acceptedFiles",
          t("multiple") ? r : r.length > 0 ? [r[0]] : []
        ), a.set("rejectedFiles", p);
      },
      setEventFiles(e) {
        const { computed: t, context: a, event: i, prop: r } = e, p = a.get("acceptedFiles"), c = a.get("rejectedFiles"), { acceptedFiles: d, rejectedFiles: s } = W(
          e,
          i.files,
          p,
          c
        ), l = (f) => {
          if (t("multiple")) {
            a.set("acceptedFiles", (v) => [...v, ...f]), a.set("rejectedFiles", s);
            return;
          }
          if (f.length) {
            a.set("acceptedFiles", [f[0]]), a.set("rejectedFiles", s);
            return;
          }
          s.length && (a.set("acceptedFiles", a.get("acceptedFiles")), a.set("rejectedFiles", s));
        }, y = r("transformFiles");
        y ? (a.set("transforming", !0), y(d).then(l).catch((f) => {
          oe(`[zag-js/file-upload] error transforming files
${f}`);
        }).finally(() => {
          a.set("transforming", !1);
        })) : l(d);
      },
      removeFile({ context: e, event: t }) {
        if (t.itemType === "rejected") {
          const a = e.get("rejectedFiles").filter((i) => !j(i.file, t.file));
          e.set("rejectedFiles", a);
        } else {
          const a = e.get("acceptedFiles").filter((i) => !j(i, t.file));
          e.set("acceptedFiles", a);
        }
      },
      clearRejectedFiles({ context: e }) {
        e.set("rejectedFiles", []);
      },
      clearFiles({ context: e }) {
        e.set("acceptedFiles", []), e.set("rejectedFiles", []);
      }
    }
  }
});
const I = Q.file_upload, k = te("FileUpload");
function He(e) {
  const t = ["B", "KB", "MB", "GB"];
  let a = 0;
  for (; e >= 1024 && a < t.length - 1; a++) e /= 1024;
  return `${e.toFixed(e < 10 && a > 0 ? 1 : 0)} ${t[a]}`;
}
const Ye = R("FileUpload", "div", {
  recipe: I.root,
  props: {
    id: String,
    name: String,
    modelValue: Array,
    accept: [String, Array],
    maxFiles: { type: Number, default: 1 },
    /** Bytes. */
    maxSize: Number,
    disabled: Boolean
  },
  emits: { "update:modelValue": (e) => !0, reject: (e) => !0 },
  setup(e, { emit: t }) {
    const { api: a } = ce(Ke, We, () => ({
      id: e.id,
      name: e.name && e.maxFiles > 1 && !e.name.endsWith("[]") ? `${e.name}[]` : e.name,
      accept: e.accept,
      maxFiles: e.maxFiles,
      maxFileSize: e.maxSize,
      disabled: e.disabled,
      acceptedFiles: e.modelValue,
      onFileAccept: ({ files: i }) => t("update:modelValue", i),
      onFileReject: ({ files: i }) => i.length > 0 && t("reject", i)
    }));
    return k.provide({ api: a, hasTrigger: U(!1) }), (i) => ({
      attrs: a.value.getRootProps(),
      children: [E("input", a.value.getHiddenInputProps()), i()]
    });
  }
}), Je = R("FileUploadDropzone", "div", {
  recipe: I.dropzone,
  setup(e, { attrs: t }) {
    const { api: a, hasTrigger: i } = k.use(), r = U();
    return de(() => {
      i.value = !!r.value?.querySelector("[data-part=trigger]");
    }), () => {
      const p = t["aria-label"], c = { ...a.value.getDropzoneProps(), ref: r };
      return { attrs: i.value ? { ...c, role: "group", tabindex: null, tabIndex: null, "aria-label": p ?? "File drop area" } : { ...c, "aria-label": p ?? null } };
    };
  }
}), Xe = R("FileUploadTrigger", "button", {
  recipe: I.trigger,
  setup() {
    const { api: e } = k.use();
    return () => ({ attrs: e.value.getTriggerProps() });
  }
}), Qe = R("FileUploadList", "ul", {
  recipe: I.list,
  defaults: { "aria-live": "polite" },
  setup() {
    const { api: e } = k.use(), t = /* @__PURE__ */ new Map(), a = (i) => (t.has(i) || t.set(i, URL.createObjectURL(i)), t.get(i));
    return me(() => t.forEach((i) => URL.revokeObjectURL(i))), () => {
      const i = e.value.acceptedFiles;
      for (const [r, p] of t)
        i.includes(r) || (URL.revokeObjectURL(p), t.delete(r));
      return {
        children: i.map((r) => E("li", { key: `${r.name}-${r.size}`, class: I.item.base }, [
          r.type.startsWith("image/") && E("img", { src: a(r), alt: "", class: "h-10 w-10 rounded object-cover" }),
          E("div", { class: "flex-1 min-w-0" }, [
            E("p", { class: "truncate font-medium" }, r.name),
            E("p", { class: "text-xs text-muted-foreground" }, He(r.size))
          ]),
          E("button", ee(e.value.getItemDeleteTriggerProps({ file: r }), { "aria-label": `Remove ${r.name}`, class: I.item_delete.base }), "✕")
        ]))
      };
    };
  }
}), st = /* @__PURE__ */ ue({
  __name: "basic",
  setup(e) {
    const t = U([]);
    return (a, i) => (ge(), fe(L(Ye), {
      modelValue: t.value,
      "onUpdate:modelValue": i[0] || (i[0] = (r) => t.value = r),
      name: "documents",
      "max-files": 3,
      class: "max-w-md"
    }, {
      default: z(() => [
        C(L(Je), { "aria-label": "Documents" }, {
          default: z(() => [
            i[2] || (i[2] = B(" Drop up to 3 files here ", -1)),
            C(L(Xe), null, {
              default: z(() => [...i[1] || (i[1] = [
                B("Choose files", -1)
              ])]),
              _: 1
            })
          ]),
          _: 1
        }),
        C(L(Qe))
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
});
export {
  st as default
};
