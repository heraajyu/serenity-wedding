<section class="relative w-full h-screen overflow-hidden">
  <!-- COVER -->
  <div
    class={`absolute inset-0 transition-all duration-700 ease-in-out ${
      showFull && !isMobile ? "md:w-[70%] w-full left-0" : "w-full left-0"
    }`}
  >
    <img
      src={data.foto_cover}
      alt="Cover"
      class="absolute inset-0 w-full h-full object-cover"
    />
    <div class="absolute inset-0 bg-black/50"></div>

    <div
      class="relative z-10 flex flex-col items-center justify-center text-center text-white h-full px-4"
    >
      <p class="text-sm tracking-widest uppercase">The Wedding of</p>
      <h1 class="text-5xl font-serif mt-2">
        {mempelai.pria.panggilan} & {mempelai.wanita.panggilan}
      </h1>
      <p class="text-lg italic mt-2">{acara[0]?.tanggal || ""}</p>

      {#if !showFull}
        <button
          class="mt-6 px-6 py-3 bg-rose-600 rounded-xl shadow-lg hover:bg-rose-700 transition"
          on:click={() => (showFull = true)}
        >
          Buka Undangan
        </button>
      {/if}
    </div>
  </div>

  <!-- ISI UNDANGAN -->
  {#if showFull}
    <div
      class={`absolute top-0 right-0 bg-white h-full overflow-y-auto transition-all duration-700 ease-in-out ${
        isMobile ? "w-full" : "w-[30%]"
      } animate-slideInRight`}
    >
      <div class="px-0 pb-10">
        <!-- px-0 agar background benar-benar full width -->

        <!-- HERO: Foto background full + teks overlay -->
        {#if data.galeri && data.galeri.length > 0}
          <div class="relative w-full h-[100vh]">
            <!-- 100% tinggi viewport panel -->
            <div
              class="absolute inset-0 bg-center bg-cover bg-no-repeat"
              style={`background-image: url('${data.galeri[0]}');`}
            ></div>
            <div class="absolute inset-0 bg-black/35"></div>
            <!-- overlay biar teks kontras -->
            <!-- Teks overlay -->
            <div
              class="relative z-10 flex flex-col items-center justify-center text-center text-white h-full px-6"
            >
              <h6 class="text-1xl font-serif">The Wedding Of</h6>

              <h2 class="text-5xl font-serif">{mempelai.pria.panggilan}</h2>
              <h2 class="text-3xl font-serif">&</h2>
              <h2 class="text-5xl font-serif">{mempelai.wanita.panggilan}</h2>
            </div>
          </div>
        {/if}

        <!-- Konten setelah hero -->
        <div class="px-5 pt-10">
          <!-- Info mempelai -->
          <div class="mt-10">
            <h3 class="text-3xl mb-4">Count the date</h3>
            <Countdown slug={data.slug} />
          </div>

          <!-- Acara -->
          {#if acara.length > 0}
            <div class="mt-10">
              <h2
                class="text-2xl font-serif text-rose-600 mb-4 text-center md:text-left"
              >
                Acara Pernikahan
              </h2>
              <div class="space-y-4">
                {#each acara as a}
                  <div
                    class="bg-white border border-rose-100 rounded-xl p-4 shadow-md"
                  >
                    <h3 class="font-semibold text-lg text-rose-700">
                      {a.nama}
                    </h3>
                    <p>{a.tanggal}</p>
                    <p>{a.mulai} - {a.selesai}</p>
                    <p>{a.tempat}</p>
                    <p>{a.alamat}</p>
                  </div>
                {/each}
              </div>
            </div>
          {/if}
          <!-- RSVP -->
          <div class="mt-10">
            <RSVP {data} buttonColor="#1e3a8a" buttonHoverColor="#1d4ed8" />
          </div>

          <p class="mt-12 text-sm text-gray-500 italic text-center">
            Terima kasih telah menjadi bagian dari kebahagiaan kami 💐
          </p>
        </div>
      </div>
    </div>
  {/if}
</section>

<script>
  import { onMount } from "svelte";
  import RSVP from "$lib/components/RSVP.svelte";
  import Countdown from "$lib/components/Countdown.svelte";

  export let data;

  let mempelai = data?.mempelai || { pria: {}, wanita: {} };
  let acara = data?.acara || [];
  let showFull = false;
  let isMobile = false;

  function checkWidth() {
    isMobile = window.innerWidth < 768;
  }

  onMount(() => {
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  });
</script>

<style>
  :global(body) {
    font-family: "Playfair Display", serif;
  }
</style>
