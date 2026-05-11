const API = "https://notes-backend-420166052416.asia-southeast2.run.app/api/notes";

let deleteId = null;
let editId = null;

// ================= MODE =================
function showAddMode() {
  document.getElementById("list").classList.add("hidden");
  document.getElementById("add").classList.remove("hidden");
}

function showListMode() {
  document.getElementById("add").classList.add("hidden");
  document.getElementById("list").classList.remove("hidden");
}

// ================= GET =================
async function getNotes() {
  const res = await fetch(API);
  const data = await res.json();

  const container = document.getElementById("list");
  container.innerHTML = "";

  if (data.length === 0) {
    container.innerHTML = "<p>Tidak ada catatan</p>";
    return;
  }

  data.forEach(note => {
    const div = document.createElement("div");
    div.className = "note";

    div.innerHTML = `
  <div class="note-view">
    <h3>${escapeHTML(note.judul)}</h3>
    <p>${escapeHTML(note.isi)}</p>
    <small>${formatTanggal(note.tanggal_dibuat)}</small>

    <div class="actions">
      <button class="edit">Edit</button>
      <button class="delete">Hapus</button>
    </div>
  </div>

  <div class="note-edit hidden">
    <input value="${escapeHTML(note.judul)}" class="editJudul"/>
    <textarea class="editIsi">${escapeHTML(note.isi)}</textarea>

    <div class="edit-actions">
      <button class="save">Simpan</button>
      <button class="cancel">Batal</button>
    </div>
  </div>
`;

    // tombol edit
    div.querySelector(".edit").onclick = () => {
      div.querySelector(".note-view").classList.add("hidden");
      div.querySelector(".note-edit").classList.remove("hidden");
    };

    // tombol cancel
    div.querySelector(".cancel").onclick = () => {
      div.querySelector(".note-edit").classList.add("hidden");
      div.querySelector(".note-view").classList.remove("hidden");
    };

    // tombol save
    div.querySelector(".save").onclick = async () => {
      const judul = div.querySelector(".editJudul").value;
      const isi = div.querySelector(".editIsi").value;

      await fetch(`${API}/${note.id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ judul, isi })
      });

      getNotes();
    };

    // delete
    div.querySelector(".delete").onclick = () => openDelete(note.id);

    container.appendChild(div);
  });
}

// ================= ADD =================
async function tambahNote() {
  const judul = document.getElementById("judul").value.trim();
  const isi = document.getElementById("isi").value.trim();

  if (!judul || !isi) {
    alert("Isi dulu bro");
    return;
  }

  try {
    const res = await fetch(API, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ judul, isi })
    });

    if (!res.ok) {
      throw new Error("Gagal tambah");
    }

    const data = await res.json();
    console.log("SUCCESS:", data);

    document.getElementById("judul").value = "";
    document.getElementById("isi").value = "";

    showListMode();
    await getNotes(); // 🔥 tunggu selesai

  } catch (err) {
    console.error(err);
    alert("Error tambah note");
  }
}

// ================= DELETE =================
function openDelete(id) {
  deleteId = id;
  document.getElementById("modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}

async function confirmDelete() {
  await fetch(`${API}/${deleteId}`, { method: "DELETE" });
  closeModal();
  getNotes();
}

// ================= UTIL =================
function formatTanggal(date) {
  return new Date(date).toLocaleString("id-ID");
}

function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// ================= INIT =================
getNotes();