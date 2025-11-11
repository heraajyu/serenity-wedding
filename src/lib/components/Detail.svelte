<section class="py-12 bg-gray-50 text-center px-6">
  <h2 class="text-3xl font-serif font-bold text-gray-800 mb-6">Detail Acara</h2>
  <div
    class="max-w-lg mx-auto bg-white shadow-md rounded-xl p-6 space-y-4 text-left"
  >
    <!-- Tanggal -->
    <div class="flex items-center space-x-3">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="w-5 h-5 text-gray-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
      <p class="text-gray-700">{invite?.tanggal_acara}</p>
    </div>

    <!-- Jam -->
    <div class="flex items-center space-x-3">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="w-5 h-5 text-gray-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <p class="text-gray-700">{invite?.jam_acara ?? "08:00 WIB"}</p>
    </div>

    <!-- Lokasi -->
    <div class="flex items-center space-x-3">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="w-5 h-5 text-gray-400"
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
      <a
        href={invite?.maps}
        target="_blank"
        class="text-gray-700 underline hover:text-gray-900">{invite?.lokasi}</a
      >
    </div>
  </div>
</section>

<script>
  export let invite;
</script>
