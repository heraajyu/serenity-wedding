<section
  class="min-h-screen bg-[#fdfdfb] text-gray-800 flex flex-col items-center py-16 px-4"
>
  <!-- Header -->
  <div class="text-center mb-10">
    <h1 class="text-5xl font-serif tracking-wide text-gray-700 mb-2">
      {data.nama_pria} & {data.nama_wanita}
    </h1>
    <p class="text-lg text-gray-500 italic">{data.tanggal_acara}</p>

    <div class="mt-6 h-[1px] w-24 bg-gray-300 mx-auto"></div>
  </div>

  <!-- Isi Undangan -->
  <div class="max-w-2xl text-center space-y-4 leading-relaxed">
    <p class="text-gray-600">
      Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan
      pernikahan kami.
    </p>

    <div class="bg-gray-50 border border-gray-200 rounded-xl py-6 shadow-sm">
      <p class="font-serif text-2xl text-gray-700">
        {data.tanggal_acara}
      </p>
      <p class="text-gray-500">{data.alamat}</p>
    </div>

    <p class="text-gray-600 italic">
      Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
      Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.
    </p>
  </div>

  <!-- RSVP -->
  <div class="mt-10 w-full">
    <RSVP
      slug={data.slug}
      className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
    />
  </div>

  <!-- Footer -->
  <p class="mt-12 text-sm text-gray-400 italic">
    Terima kasih atas doa dan kehadirannya 🌿
  </p>
</section>

<script>
  import RSVP from "$lib/components/RSVP.svelte";
  export let data;
</script>

<style>
  :global(body) {
    font-family: "Libre Baskerville", serif;
  }
</style>
