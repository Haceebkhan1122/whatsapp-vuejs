<template>
    <template v-if="msg.message_type === 'document'">
            <div class="files-list">
                <div v-for="(file, idx) in files" :key="file.url + idx" class="file-card" :title="file.nameFull">
                    <div class="file-left">
                        <div class="file-icon" v-html="getIconSvg(file.ext)"></div>
                        <div class="file-meta">
                            <div class="file-name">{{ truncateName(file.nameFull) }}</div>
                            <div class="file-sub text-start">{{ file.ext.toUpperCase() }} · {{ humanSize(file.size) }}
                            </div>
                        </div>
                    </div>

                    <div class="icon-wrappaer" v-if="!isAi">
                        <div class="icon-parent" @click="downloadDoc(file)">
                            <span class="downloadIcon"></span>
                        </div>
                    </div>
                </div>
            </div>
    </template>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  msg: { type: Object, required: true },
  isAi: { type: Boolean, required: false }
})

// Utilities
// REPLACE your old getDocumentUrls with this
const getDocumentUrls = (msg) => {
  if (Array.isArray(msg.files) && msg.files.length > 0) {
    return msg.files.map(f => {
      const rawUrl = f.url || ''
      // try to extract filename from URL if name not provided
      const urlName = rawUrl ? decodeURIComponent(rawUrl.split('/').pop().split('?')[0]) : ''
      // fallback name
      const baseName = f.name || urlName || `file_${f.media_id || Date.now()}`
      // ext from filename if present
      let ext = (baseName.includes('.') ? baseName.split('.').pop().toLowerCase() : '')
      // if ext missing, try mime_type
      const mime = (f.mime_type || '').toLowerCase()
      if (!ext && mime) {
        if (mime.includes('pdf')) ext = 'pdf'
        else if (mime.includes('word') || mime.includes('msword') || mime.includes('officedocument')) ext = 'docx'
        else if (mime.includes('excel') || mime.includes('spreadsheet')) ext = 'xlsx'
        else if (mime.includes('csv')) ext = 'csv'
        else if (mime.startsWith('image/')) ext = mime.split('/')[1]
      }

      return {
        url: rawUrl,
        size: f.size || f.byteSize || 0,
        nameFull: baseName,
        ext: ext || 'file',
        mime_type: f.mime_type || ''
      }
    }).filter(Boolean)
  }

  if (msg.document) {
    const name = msg.document
    return [{ url: name, size: 0, nameFull: name, ext: name.split('.').pop().toLowerCase(), mime_type: '' }]
  }
  return []
}


const files = computed(() => getDocumentUrls(props.msg))

function truncateName(name, max = 32) {
    if (!name) return ''
    return name.length > max ? name.slice(0, max - 2) + '…' : name
}

function humanSize(bytes = 0) {
    if (!bytes) return ''
    const thresh = 1024
    if (Math.abs(bytes) < thresh) return bytes + ' B'
    const units = ['KB', 'MB', 'GB', 'TB']
    let u = -1
    do {
        bytes /= thresh
        ++u
    } while (Math.abs(bytes) >= thresh && u < units.length - 1)
    return bytes.toFixed(bytes < 10 && u > -1 ? 1 : 0) + ' ' + units[u]
}

/* Minimal icon set inlined (SVG strings). Use Iconify or external images if you prefer. */
const ICONS = {
    pdf: `<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><rect rx="3" width="100%" height="100%" fill="#d9534f"/><text x="50%" y="60%" text-anchor="middle" font-size="10" fill="white" font-family="Arial" font-weight="700">PDF</text></svg>`,
    doc: `<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><rect rx="3" width="100%" height="100%" fill="#2f6fdf"/><text x="50%" y="60%" text-anchor="middle" font-size="10" fill="white" font-family="Arial" font-weight="700">DOC</text></svg>`,
    xls: `<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><rect rx="3" width="100%" height="100%" fill="#2ca853"/><text x="50%" y="60%" text-anchor="middle" font-size="10" fill="white" font-family="Arial" font-weight="700">XLS</text></svg>`,
    img: `<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><rect rx="3" width="100%" height="100%" fill="#5a5a5a"/><circle cx="8" cy="8" r="2.5" fill="#fff"/><path d="M3 17l4-5 4 4 6-8 4 7v3H3z" fill="#fff" opacity="0.9"/></svg>`,
    generic: `<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><rect rx="3" width="100%" height="100%" fill="#8a8a8a"/><text x="50%" y="60%" text-anchor="middle" font-size="9" fill="white" font-family="Arial">FILE</text></svg>`
}

function getIconSvg(fileOrExt = '') {
  // Accept either ext string or the file object (we pass file.ext or full file)
  let ext = ''
  let mime = ''

  if (typeof fileOrExt === 'string') {
    ext = fileOrExt.toLowerCase()
  } else if (fileOrExt && typeof fileOrExt === 'object') {
    ext = (fileOrExt.ext || '').toLowerCase()
    mime = (fileOrExt.mime_type || '').toLowerCase()
  }

  // Normalize: if ext contains query/hash, strip it
  ext = String(ext).split('?')[0].split('#')[0].trim()

  const PDF = new Set(['pdf'])
  const WORD = new Set(['doc', 'docx', 'dot', 'dotx', 'docm', 'dotm', 'rtf', 'odt', 'wpd'])
  const EXCEL = new Set(['xls', 'xlsx', 'xlsm', 'xlsb', 'xlt', 'xltx', 'xltm', 'csv'])

  if (PDF.has(ext)) return ICONS.pdf
  if (WORD.has(ext)) return ICONS.doc
  if (EXCEL.has(ext)) return ICONS.xls

  // fallback via mime_type
  if (mime.includes('pdf')) return ICONS.pdf
  if (mime.includes('word') || mime.includes('msword') || mime.includes('officedocument')) return ICONS.doc
  if (mime.includes('excel') || mime.includes('spreadsheet') || mime.includes('csv')) return ICONS.xls

  // final fallback
  return ICONS.generic
}

async function downloadDoc(file) {
  const { url, nameFull } = file;
  // 1) Try fetch -> blob (recommended; no new tab)
  try {
    const res = await fetch(url, { credentials: 'include' }); // change if you don't want cookies
    if (res.ok) {
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = nameFull || '';
      // no target!
      document.body.appendChild(a);
      a.click();
      a.remove();
      // revoke later
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
      return;
    } else {
      console.warn('downloadDoc: fetch returned non-OK', res.status, res.statusText);
    }
  } catch (err) {
    console.warn('downloadDoc: fetch failed (CORS/network?)', err);
  }

  // 2) Fallback: anchor download (works if server supports CORS or same-origin)
  try {
    const a = document.createElement('a');
    a.href = url;
    a.download = nameFull || '';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    return;
  } catch (err) {
    console.warn('downloadDoc: anchor fallback failed', err);
  }

  // 3) Last-resort: hidden iframe (triggers browser download for Content-Disposition: attachment)
  try {
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = url;
    document.body.appendChild(iframe);
    // remove after some time
    setTimeout(() => iframe.remove(), 60000);
    return;
  } catch (err) {
    console.error('downloadDoc: all methods failed', err);
    // final fallback: open in new tab (user will see it)
    window.open(url, '_blank', 'noopener');
  }
}

</script>

<style scoped>
/* Outer bubble similar to WhatsApp green rounded container */
.text-message.bubble {
    background: #e6f7e9;
    padding: 12px;
    border-radius: 12px;
    max-width: 420px;
    display: inline-block;
    box-shadow: none;
}

/* Files column */
.files-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

/* Single file card (looks like your screenshot) */
.file-card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px;
    background: #F5F7F9;
    min-height: 65px;
    width: 100%;
  height: 100%;
    overflow: hidden;
    word-break: break-all;
}


/* left area with icon and text */
.file-left {
    display: flex;
    gap: 12px;
}

/* svg icon wrapper */
.file-icon svg {
    display: block;
    border-radius: 4px;
    width: 44px;
    height: 44px;
}

/* meta text */
.file-meta {
    display: flex;
    flex-direction: column;
    line-height: 1;
}

.file-name {
    font-weight: 600;
    font-size: 13px;
    color: #0b3a2a;
    max-width: 160px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.file-sub {
    font-size: 12px;
    color: #6b6b6b;
    margin-top: 4px;
}

.downloadIcon {
    display: inline-block;
    width: 30px;
    height: 30px;
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none'><path d='M15 19.7356L9.66344 14.3991L10.9809 13.0434L14.0625 16.125V5.625H15.9375V16.125L19.0191 13.0434L20.3366 14.3991L15 19.7356ZM7.88469 24.375C7.25323 24.375 6.71875 24.1562 6.28125 23.7188C5.84375 23.2812 5.625 22.7468 5.625 22.1153V18.7259H7.5V22.1153C7.5 22.2116 7.5401 22.2997 7.62031 22.3797C7.70031 22.4599 7.78844 22.5 7.88469 22.5H22.1153C22.2116 22.5 22.2997 22.4599 22.3797 22.3797C22.4599 22.2997 22.5 22.2116 22.5 22.1153V18.7259H24.375V22.1153C24.375 22.7468 24.1562 23.2812 23.7188 23.7188C23.2812 24.1562 22.7468 24.375 22.1153 24.375H7.88469Z' fill='%2319B3B5'/></svg>");
    background-repeat: no-repeat;
    background-position: center;
    background-size: contain;
}

.icon-wrappaer {
    display: flex;
    justify-content: flex-end;
    margin-block: 10px;
}

.icon-parent {
    border: 1px solid #6b6b6b;
    border-radius: 50%;
    width: 35px;
    height: 35px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
}
</style>
