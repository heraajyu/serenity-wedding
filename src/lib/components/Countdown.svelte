<!-- Countdown -->
<div
  class="flex justify-center gap-6 mt-8 font-serif text-center text-gray-600"
>
  <div>
    <p class="text-3xl font-semibold">{days}</p>
    <p class="text-xs uppercase tracking-wide mt-1">hari</p>
  </div>
  <div>
    <p class="text-3xl font-semibold">{hours}</p>
    <p class="text-xs uppercase tracking-wide mt-1">jam</p>
  </div>
  <div>
    <p class="text-3xl font-semibold">{minutes}</p>
    <p class="text-xs uppercase tracking-wide mt-1">menit</p>
  </div>
  <div>
    <p class="text-3xl font-semibold">{seconds}</p>
    <p class="text-xs uppercase tracking-wide mt-1">detik</p>
  </div>
</div>

<!-- Tombol Save ke Kalender -->
<div class="flex justify-center mt-8">
  <button
    on:click={saveToCalendar}
    class={`inline-flex items-center justify-center gap-2 px-5 py-2 rounded-md text-sm font-medium transition-all duration-300 ${buttonStyle}`}
  >
    <CalendarDays class="w-4 h-4" />
    <span>Save to Calendar</span>
  </button>
</div>

<script>
  import { CalendarDays } from "lucide-svelte";
  import { onMount } from "svelte";

  export let slug;
  export let buttonStyle = "bg-gray-800 text-white hover:bg-gray-700";

  let days = 0,
    hours = 0,
    minutes = 0,
    seconds = 0;
  const targetDate = new Date("2025-12-31T00:00:00");

  function updateCountdown() {
    const now = new Date();
    const diff = targetDate - now;
    if (diff <= 0) return;
    days = Math.floor(diff / (1000 * 60 * 60 * 24));
    hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    minutes = Math.floor((diff / (1000 * 60)) % 60);
    seconds = Math.floor((diff / 1000) % 60);
  }

  function saveToCalendar() {
    const link = document.createElement("a");
    link.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=Wedding+${slug}&dates=20251231T000000Z/20251231T040000Z&details=Pernikahan&location=Indonesia`;
    link.target = "_blank";
    link.click();
  }

  onMount(() => {
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  });
</script>
