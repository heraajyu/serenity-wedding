<div class={`w-full max-w-md mx-auto ${className}`}>
  <h2 class="text-center text-2xl font-semibold mb-4">Ucapan & Kehadiran 💌</h2>

  <form on:submit|preventDefault={kirim} class="space-y-3">
    <input
      class="w-full border border-gray-300 rounded-lg p-2"
      placeholder="Nama kamu"
      bind:value={nama}
    />
    <textarea
      class="w-full border border-gray-300 rounded-lg p-2"
      rows="3"
      placeholder="Tulis ucapan..."
      bind:value={ucapan}
    ></textarea>

    <select
      class="w-full border border-gray-300 rounded-lg p-2"
      bind:value={kehadiran}
    >
      <option value="hadir">Hadir</option>
      <option value="tidak hadir">Tidak Hadir</option>
      <option value="mungkin">Mungkin</option>
    </select>

    <!-- Tombol warna dinamis -->
    <button
      class="w-full py-2 rounded-lg text-white font-medium transition-colors duration-200"
      style={`background-color: ${buttonColor}; --hover-color: ${buttonHoverColor};`}
      on:mouseover={(e) =>
        (e.currentTarget.style.backgroundColor = buttonHoverColor)}
      on:mouseout={(e) => (e.currentTarget.style.backgroundColor = buttonColor)}
      on:focus={(e) =>
        (e.currentTarget.style.backgroundColor = buttonHoverColor)}
      on:blur={(e) => (e.currentTarget.style.backgroundColor = buttonColor)}
    >
      Kirim Ucapan
    </button>
  </form>

  <div class="mt-6 space-y-3 max-h-64 overflow-y-auto">
    {#each ucapanList as u (u.id)}
      <div
        class="p-4 bg-white/80 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
      >
        <!-- Header: nama kiri, kehadiran kanan -->
        <div class="flex justify-between items-center text-sm text-gray-600">
          <span class="font-semibold text-gray-800">{u.nama}</span>

          <span
            class={`px-2 py-[2px] rounded-full text-xs font-medium ${
              u.kehadiran === "hadir"
                ? "bg-green-100 text-green-700"
                : u.kehadiran === "mungkin"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-red-100 text-red-700"
            }`}
          >
            {u.kehadiran}
          </span>
        </div>

        <!-- Isi ucapan -->
        <p class="mt-2 text-gray-700 leading-relaxed text-sm">
          {u.ucapan}
        </p>

        <!-- Waktu kecil di bawah (opsional) -->
        <p class="text-xs text-gray-400 mt-1 italic">{u.waktu}</p>
      </div>
    {/each}
  </div>
</div>

<script>
  import { onMount } from "svelte";
  import { db } from "$lib/firebase";
  import {
    collection,
    query,
    where,
    addDoc,
    serverTimestamp,
    onSnapshot,
  } from "firebase/firestore";

  export let data = null; // jika dikirim seluruh data acara
  export let slug = ""; // fallback manual
  export let className = "";
  export let buttonColor = "#db2777"; // default pink
  export let buttonHoverColor = "#be185d";

  let ucapanList = [];
  let nama = "";
  let ucapan = "";
  let kehadiran = "hadir";

  // ambil slug dari props atau data
  $: aktifSlug = slug || data?.slug || "";

  onMount(() => {
    if (!aktifSlug) return;
    const q = query(
      collection(db, "RSVP_Ucapan"),
      where("slug", "==", aktifSlug),
    );
    const unsub = onSnapshot(q, (snapshot) => {
      ucapanList = snapshot.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort(
          (a, b) => (b.timestamp?.seconds || 0) - (a.timestamp?.seconds || 0),
        );
    });
    return () => unsub();
  });

  const kirim = async () => {
    if (!nama || !ucapan || !aktifSlug) return;
    await addDoc(collection(db, "RSVP_Ucapan"), {
      nama,
      slug: aktifSlug,
      ucapan,
      kehadiran,
      timestamp: serverTimestamp(),
      waktu: new Date().toLocaleString("id-ID"),
    });
    nama = "";
    ucapan = "";
    kehadiran = "hadir";
  };
</script>
