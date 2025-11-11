<h1 class="text-2xl font-bold">Test Koneksi 🔥</h1>

<h2>Firebase DataWedding:</h2>
<pre>{JSON.stringify(firebaseData, null, 2)}</pre>

<h2>Supabase Buckets:</h2>
<pre>{JSON.stringify(supabaseBuckets, null, 2)}</pre>

<script>
  import { onMount } from "svelte";
  import { db } from "$lib/firebase";
  import { collection, getDocs } from "firebase/firestore";
  import { supabase } from "$lib/supabase";

  let firebaseData = [];
  let supabaseBuckets = [];

             onMount(async () => {
    // Coba ambil data dari Firestore
    const querySnapshot = await getDocs(collection(db, "DataWedding"));
    firebaseData = querySnapshot.docs.map((doc) => doc.data());

    // Coba ambil daftar bucket dari Supabase Storage
    const { data: buckets, error } = await supabase.storage.listBuckets();
    if (error) console.error(error);
    supabaseBuckets = buckets;
  });
</script>
