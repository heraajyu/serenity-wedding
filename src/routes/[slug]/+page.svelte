{#if data && ThemeComponent}
  <svelte:component this={ThemeComponent} {data} />
{:else}
  <p class="text-center mt-10 text-gray-600">Memuat data wedding...</p>
{/if}

<script>
  import { onMount } from "svelte";
  import { collection, getDocs } from "firebase/firestore";
  import { db } from "$lib/firebase";

  import Floral from "$lib/themes/floral/floral.svelte";
  import Luxury from "$lib/themes/luxury/Luxury.svelte";
  import Basic from "$lib/themes/basic.svelte";
  import Animasi from "$lib/themes/animasi.svelte";

  let data = null;
  let ThemeComponent;

  function buatSlug(pria, wanita) {
    if (!pria || !wanita) return null;
    return `${wanita.toLowerCase().replace(/\s+/g, "-")}-${pria.toLowerCase().replace(/\s+/g, "-")}`;
  }

  onMount(async () => {
    try {
      // 🔹 Ambil data dari Firestore
      const snapshot = await getDocs(collection(db, "DataWedding"));
      const currentSlug = window.location.pathname.split("/").pop();

      snapshot.forEach((doc) => {
        const d = doc.data();
        const autoSlug = buatSlug(
          d?.mempelai?.pria?.panggilan,
          d?.mempelai?.wanita?.panggilan,
        );

        if (autoSlug === currentSlug) {
          data = d;
          if (d.tema === "floral") ThemeComponent = Floral;
          else if (d.tema === "luxury") ThemeComponent = Luxury;
          else if (d.tema === "basic") ThemeComponent = Basic;
          else if (d.tema === "animasi") ThemeComponent = Animasi;
        }
      });

      if (!data) {
        console.warn("⚠️ Tidak ditemukan data dengan slug ini:", currentSlug);
      }
    } catch (err) {
      console.error("❌ Gagal ambil data:", err);
    }
  });
</script>
