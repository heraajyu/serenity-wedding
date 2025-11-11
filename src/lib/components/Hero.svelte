<section
  class="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-gray-50 to-gray-100 text-center px-6"
>
  <h1 class="text-5xl md:text-6xl font-serif text-gray-800 font-bold">
    {invite?.nama_pria} & {invite?.nama_wanita}
  </h1>

  {#if namaTamu}
    <p class="mt-3 text-lg text-gray-600">Selamat datang, {namaTamu}</p>
  {/if}

  <p class="mt-2 text-gray-500">{invite?.tanggal_acara}</p>
  <p class="text-gray-500">{invite?.lokasi}</p>

  <a
    href={invite?.maps}
    target="_blank"
    class="mt-4 flex items-center gap-2 text-gray-700 hover:text-gray-900"
  >
    <!-- Map Pin Icon -->
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="w-5 h-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M12 11c1.104 0 2-.896 2-2s-.896-2-2-2-2 .896-2 2 .896 2 2 2z"
      />
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M12 2C8 8 6 11 6 14a6 6 0 0012 0c0-3-2-6-6-12z"
      />
    </svg>
    Lihat Lokasi
  </a>

  {#if invite?.tanggal_acara}
    <div class="mt-8 w-full max-w-md">
      <Countdown targetDate={invite.tanggal_acara} />
    </div>
  {/if}
</section>

<script>
  import Countdown from "$lib/components/Countdown.svelte";
  export let invite;
  export let namaTamu = "";
</script>
