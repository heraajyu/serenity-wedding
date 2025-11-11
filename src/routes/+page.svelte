<main>
  <Hero {data} />
  <Detail {data} />
  <Countdown targetDate={data?.invite?.date} />
  <Rsvp {data} />
  <Footer />
</main>

<script>
  import Hero from "$lib/components/Hero.svelte";
  import Detail from "$lib/components/Detail.svelte";
  import Rsvp from "$lib/components/Rsvp.svelte";
  import Footer from "$lib/components/Footer.svelte";
  import Countdown from "$lib/components/Countdown.svelte";

  import data from "$lib/data/invite.json";
</script>
