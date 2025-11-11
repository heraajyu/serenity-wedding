<section class="relative w-full h-screen overflow-hidden bg-white">
  <!-- COVER (hanya tampil di desktop) -->
  {#if !isMobile}
    <div
      class={`absolute top-0 left-0 h-full transition-all duration-[1200ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
        showFull ? "md:w-[70%] w-full" : "w-full"
      }`}
    >
      <img
        src={data.foto_cover}
        alt="Cover"
        class="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        class="absolute inset-0 bg-black/40 transition-opacity duration-700"
      ></div>

      <div
        class="relative z-10 flex flex-col items-center justify-center text-center text-white h-full px-4"
      >
        <p class="text-sm tracking-[0.3em] uppercase text-[#d4af37]">
          The Wedding of
        </p>
        <h1 class="text-5xl md:text-6xl font-serif mt-2 drop-shadow-xl">
          {mempelai.pria.panggilan}
          <span class="text-[#d4af37]">&</span>
          {mempelai.wanita.panggilan}
        </h1>
        <p class="text-lg italic mt-3 text-[#d4af37]">
          {acara[0]?.tanggal || ""}
        </p>

        {#if !showFull}
          <button
            class="mt-10 px-10 py-3 rounded-xl bg-gradient-to-r from-[#e8c547] to-[#d4af37] text-black font-semibold tracking-wider shadow-lg hover:scale-105 transition-transform duration-300"
            on:click={() => (showFull = true)}
          >
            Buka Undangan
          </button>
        {/if}
      </div>
    </div>
  {/if}

  <!-- ISI UNDANGAN -->
  <div
    class={`absolute top-0 right-0 h-full bg-white text-[#111] overflow-y-auto transform transition-all duration-[1200ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
      (showFull && !isMobile) || isMobile
        ? "translate-x-0 md:w-[30%] w-full opacity-100"
        : "translate-x-full md:w-[30%] w-full opacity-0"
    }`}
    style={`background-image: linear-gradient(rgba(255,255,255,0.5), rgba(255,255,255,0.5)), url('${data.galeri[4]}'); background-size: cover; background-position: center;`}
  >
    <div class="pb-10">
      <!-- HERO -->
      {#if data.galeri && data.galeri.length > 0}
        <div class="relative w-full h-screen">
          <div
            class="absolute inset-0 bg-center bg-cover bg-no-repeat"
            style={`background-image: url('${data.galeri[0]}');`}
          ></div>
          <div class="absolute inset-0 bg-black/30"></div>
          <div
            class="relative z-10 flex flex-col items-center justify-center text-center text-white h-full px-6"
          >
            <h6 class="text-sm tracking-widest text-[#d4af37]">
              The Wedding Of
            </h6>
            <h2 class="text-5xl font-serif mt-2">
              {mempelai.pria.panggilan}
            </h2>
            <h2 class="text-3xl font-serif text-[#d4af37]">&</h2>
            <h2 class="text-5xl font-serif">
              {mempelai.wanita.panggilan}
            </h2>
            <p class="text-lg italic mt-3 text-[#d4af37]">
              {acara[0]?.tanggal || ""}
            </p>
          </div>
        </div>
      {/if}

      <!-- Konten -->

      <div class="p-10 bg-white">
        <h3
          class="text-3xl mb-4 font-serif text-[#d4af37] text-center uppercase tracking-wide"
        >
          Count The Date
        </h3>
        <Countdown
          slug={data.slug}
          buttonStyle="bg-[#d4af37] text-black hover:brightness-110"
        />
      </div>

      <div class="relative z-10 text-center p-10">
        <h2
          class="text-5xl md:text-4xl font-serif tracking-widest mb-6 text-[#d4af37] drop-shadow-[2px_4px_6px_rgba(0,0,0,0.8)]"
        >
          Bride & Groom
        </h2>

        {#if data.galeri && data.galeri.length > 0}
          <div class="mt-15 relative flex items-center justify-center mb-6">
            <div
              class="relative w-[50%] md:w-[70%] aspect-[3/4] overflow-hidden rounded-[35%] border-[1px] border-white shadow-[0_35px_90px_rgba(0,0,0,0.65)] transition-transform duration-700 ease-out hover:scale-105"
              style={`background-image: url('${data.galeri[1]}'); background-size: cover; background-position: center;`}
            >
              <div class="absolute inset-0 bg-black/30 rounded-[35%]"></div>
            </div>
          </div>
        {/if}

        <p class="text-md font-light italic text-black drop-shadow-md mt-2">
          putri ke {mempelai.wanita.urutan} dari {mempelai.wanita.ayah} & {mempelai
            .wanita.ibu}
        </p>

        {#if data.galeri && data.galeri.length > 0}
          <div class="mt-15 relative flex items-center justify-center mb-6">
            <div
              class="relative w-[50%] md:w-[70%] aspect-[3/4] overflow-hidden rounded-[35%] border-[1px] border-white shadow-[0_35px_90px_rgba(0,0,0,0.65)] transition-transform duration-700 ease-out hover:scale-105"
              style={`background-image: url('${data.galeri[1]}'); background-size: cover; background-position: center;`}
            >
              <div class="absolute inset-0 bg-black/30 rounded-[35%]"></div>
            </div>
          </div>
        {/if}

        <p class="text-md font-light italic text-black drop-shadow-md mt-2">
          putri ke {mempelai.pria.urutan} dari {mempelai.pria.ayah} & {mempelai
            .pria.ibu}
        </p>
      </div>
      <!-- HERO -->
      {#if data.galeri && data.galeri.length > 0}
        <div class="relative aspect-square">
          <div
            class="absolute inset-0 bg-center bg-cover bg-no-repeat"
            style={`background-image: url('${data.galeri[1]}');`}
          ></div>
          <div class="absolute inset-0 bg-black/30"></div>
        </div>
      {/if}
      <div
        class="relative w-full py-20 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#faf6e9] via-white to-[#fdf8e3]"
      >
        <!-- Lapisan kabut lembut -->
        <div
          class="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.6),transparent_70%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.6),transparent_70%)] backdrop-blur-[8px] opacity-90"
        ></div>

        <div class="relative z-10 w-full px-6 md:px-12 text-center">
          {#if acara.length > 0}
            <h2
              class="text-3xl md:text-4xl font-serif text-[#d4af37] mb-10 uppercase tracking-wide drop-shadow-[0_2px_3px_rgba(0,0,0,0.3)]"
            >
              Acara Pernikahan
            </h2>

            <div class="flex justify-center">
              <div
                class="relative w-full max-w-2xl bg-gradient-to-r from-[#fdf8e3] via-white to-[#fdf8e3] rounded-[8rem] border border-[#d4af37]/50 shadow-[0_0_40px_rgba(212,175,55,0.25)] text-center backdrop-blur-[4px] overflow-hidden"
              >
                {#if data.galeri && data.galeri.length > 0}
                  <div
                    class="relative aspect-square w-full rounded-t-[8rem] overflow-hidden mb-5 border-[1px] border-white"
                  >
                    <div
                      class="absolute inset-0 bg-center bg-cover bg-no-repeat"
                      style={`background-image: url('${data.galeri[1]}');`}
                    ></div>
                    <div class="absolute inset-0 bg-black/30"></div>
                  </div>
                {/if}

                <div
                  class="absolute inset-0 rounded-[2rem] bg-gradient-to-r from-[#d4af37]/15 to-transparent blur-3xl -z-10"
                ></div>

                <div class="space-y-8 text-gray-700 p-5">
                  {#each acara as a}
                    <div>
                      <h3 class="font-semibold text-lg text-[#d4af37]">
                        {a.nama}
                      </h3>
                      <p class="text-gray-800">{a.tanggal}</p>
                      <p class="text-gray-800">{a.mulai} - {a.selesai}</p>
                      <p class="text-gray-800">{a.tempat}</p>
                      <p class="text-gray-500 text-sm italic">{a.alamat}</p>
                    </div>

                    {#if a !== acara[acara.length - 1]}
                      <!-- Garis pemisah antar acara -->
                      <div
                        class="w-2/3 mx-auto border-t border-[#d4af37]/30"
                      ></div>
                    {/if}
                  {/each}
                </div>
              </div>
            </div>
          {/if}
        </div>
      </div>

      <section class="p-10 bg-[#ffffff]">
        <div class="max-w-5xl mx-auto">
          <h2
            class="text-3xl md:text-4xl font-serif text-[#d4af37] mb-8 uppercase tracking-wide text-center"
          >
            Our Gallery
          </h2>

          <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
            {#if data?.galeri && data.galeri.length > 0}
              {#each data.galeri as foto, i}
                <!-- layout variasi -->
                <div
                  class="relative overflow-hidden rounded-2xl shadow-lg"
                  class:col-span-2={i === 0}
                >
                  <img
                    src={foto}
                    alt={`Foto ${i + 1}`}
                    loading="lazy"
                    class="w-full h-full object-cover"
                  />
                </div>
              {/each}
            {:else}
              <p class="text-gray-200 text-center col-span-full">
                Tidak ada foto di galeri.
              </p>
            {/if}
          </div>
        </div>
      </section>

      <section
        class="relative w-full py-20 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#faf6e9] via-white to-[#fdf8e3]"
      >
        <!-- Lapisan kabut lembut -->
        <div
          class="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.5),transparent_70%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.5),transparent_70%)] backdrop-blur-[6px] opacity-90"
        ></div>

        <div class="relative z-10 w-full px-6 md:px-12 text-center">
          <div class="flex justify-center">
            <div
              class="relative w-full max-w-3xl bg-gradient-to-b from-[#d4af37]/30 via-white to-[#fdf8e3] rounded-t-[8rem] rounded-b-3xl border border-[#d4af37]/50 shadow-[0_0_50px_rgba(212,175,55,0.25)] backdrop-blur-[4px] overflow-hidden"
            >
              <div
                class="absolute inset-0 bg-gradient-to-b from-[#fff4cc]/60 via-transparent to-[#d4af37]/10 blur-2xl -z-10"
              ></div>

              <div class="relative space-y-8 text-gray-700 p-8 md:p-10">
                <!-- Judul -->
                <h2
                  class="text-3xl md:text-4xl font-serif text-[#d4af37] uppercase tracking-wide drop-shadow-[0_2px_3px_rgba(0,0,0,0.2)]"
                >
                  Wedding Gift 
                </h2>

                <!-- Deskripsi -->
                <p
                  class="text-gray-600 text-xs md:text-sm max-w-md mx-auto leading-relaxed"
                >
                  Doa restu anda merupakan karunia yang sangat berarti bagi
                  kami. Jika memberi adalah ungkapan tanda kasih, anda dapat
                  memberi kado secara cashless.
                </p>

                <!-- Tombol tampilkan rekening -->
                <button
                  on:click={() => (showGifts = !showGifts)}
                  class="px-6 py-2 rounded-full bg-[#d4af37] text-white font-medium shadow-md hover:bg-[#c09c2f] transition-all duration-300 text-sm"
                >
                  {showGifts ? "Tutup" : "Klik Disini"}
                </button>

                <!-- Kartu rekening -->
                {#if showGifts}
                  <div
                    in:fade={{ duration: 300 }}
                    out:fade={{ duration: 200 }}
                    class="space-y-4 pt-6"
                  >
                    {#each banks as b}
                      <div
                        transition:slide
                        class="relative bg-white/95 rounded-2xl px-6 py-4 shadow-md border border-[#d4af37]/20 hover:shadow-lg transition-all duration-300 text-left w-full"
                      >
                        <div
                          class="flex justify-between items-center gap-4 flex-wrap"
                        >
                          <div class="space-y-1">
                            <!-- Icon chip -->
                            <div>
                              <svg
                                width="32"
                                height="22"
                                viewBox="0 0 36 26"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <rect
                                  x="0.5"
                                  y="0.5"
                                  width="35"
                                  height="25"
                                  rx="4.5"
                                  stroke="#f3c24a"
                                  fill="rgba(255,255,255,0.02)"
                                />
                                <rect
                                  x="6"
                                  y="7"
                                  width="4"
                                  height="12"
                                  rx="1"
                                  fill="#f59e0b"
                                />
                                <rect
                                  x="12"
                                  y="7"
                                  width="4"
                                  height="12"
                                  rx="1"
                                  fill="#f59e0b"
                                />
                                <rect
                                  x="18"
                                  y="7"
                                  width="4"
                                  height="12"
                                  rx="1"
                                  fill="#f59e0b"
                                />
                              </svg>
                            </div>
                            <h3
                              class="text-[#d4af37] font-semibold text-sm mb-0.5"
                            >
                              {b.bank}
                            </h3>
                            <p
                              class="text-base md:text-lg font-medium text-gray-800 tracking-wide"
                            >
                              {b.number}
                            </p>
                            <p class="text-gray-500 text-xs italic">
                              a.n. {b.name}
                            </p>
                          </div>
                        </div>

                        <!-- Tombol salin -->
                        <div class="mt-3">
                          <button
                            on:click={() => copyRekening(b.number)}
                            class="px-4 py-1.5 bg-[#d4af37]/90 text-white rounded-full shadow-md hover:bg-[#c09c2f] transition-colors duration-300 text-xs"
                          >
                            {copied === b.number
                              ? "✔ Disalin"
                              : "Salin Rekening"}
                          </button>
                        </div>
                      </div>
                    {/each}
                  </div>
                {/if}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        class="w-full bg-white py-16 px-6 md:px-10 flex flex-col items-center justify-center"
      >
        <div class="w-full max-w-3xl">
          <RSVP
            slug={data.slug}
            buttonColor="#d4af37"
            buttonHoverColor="#92400e"
          />
        </div>

        <p class="mt-12 text-sm text-gray-500 italic text-center">
          Terima kasih telah menjadi bagian dari kebahagiaan kami
        </p>
      </section>
      {#if data.galeri && data.galeri.length > 0}
        <div class="relative aspect-square">
          <div
            class="absolute inset-0 bg-center bg-cover bg-no-repeat"
            style={`background-image: url('${data.galeri[1]}');`}
          ></div>
          <div class="absolute inset-0 bg-black/30"></div>
        </div>
      {/if}
    </div>
  </div>
</section>

<script>
  import { onMount } from "svelte";
  import RSVP from "$lib/components/RSVP.svelte";
  import Countdown from "$lib/components/Countdown.svelte";
  import { fade, slide } from "svelte/transition";

  let showGifts = false; // kontrol tampilan kartu rekening

  // contoh data rekening
  const banks = [
    {
      bank: "Bank BCA",
      number: "8106219821",
      name: "Febri Ardiansyah",
    },
    {
      bank: "Bank BRI",
      number: "000501172470501",
      name: "Asifa Elya Dimitri",
    },
  ];

  // fungsi salin rekening
  let copied = "";
  const copyRekening = async (num) => {
    try {
      await navigator.clipboard.writeText(num);
      copied = num;
      setTimeout(() => (copied = ""), 1500);
    } catch (err) {
      console.error("Gagal menyalin:", err);
    }
  };

  export let data;
  let mempelai = data?.mempelai || { pria: {}, wanita: {} };
  let acara = data?.acara || [];
  let showFull = false;
  let isMobile = false;

  function checkWidth() {
    isMobile = window.innerWidth < 768;
    if (isMobile) showFull = true; // langsung tampil konten kalau mobile
  }

  onMount(() => {
    const handleScroll = () => {
      scrollOffset = window.scrollY * 0.3; // atur 0.1 - 0.5 untuk kecepatan
      document.documentElement.style.setProperty(
        "--scroll-offset",
        `${scrollOffset}px`,
      );
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  });
</script>

<style>
  :global(body) {
    font-family: "Playfair Display", serif;
    background-color: #fff;
  }
</style>
