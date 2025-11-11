<form
  on:submit|preventDefault={handleSubmit}
  class="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-lg space-y-6 border border-gray-200"
>
  <!-- MEMPELAI -->
  <fieldset class="p-4 border rounded-lg space-y-4">
    <legend class="font-semibold text-lg">Mempelai</legend>

    <!-- Nama Lengkap -->
    <div class="grid grid-cols-2 gap-4">
      <label class="block">
        Nama Lengkap Pria
        <input
          id="namaPria"
          bind:value={mempelai.pria.nama}
          required
          class="w-full border p-2 rounded mt-1"
        />
      </label>

      <label class="block">
        Nama Lengkap Wanita
        <input
          id="namaWanita"
          bind:value={mempelai.wanita.nama}
          required
          class="w-full border p-2 rounded mt-1"
        />
      </label>
    </div>

    <!-- Nama Panggilan -->
    <div class="grid grid-cols-2 gap-4">
      <label class="block">
        Nama Panggilan Pria
        <input
          id="panggilanPria"
          bind:value={mempelai.pria.panggilan}
          class="w-full border p-2 rounded mt-1"
        />
      </label>

      <label class="block">
        Nama Panggilan Wanita
        <input
          id="panggilanWanita"
          bind:value={mempelai.wanita.panggilan}
          class="w-full border p-2 rounded mt-1"
        />
      </label>
    </div>

    <!-- Urutan Anak -->
    <div class="grid grid-cols-2 gap-4">
      <label class="block">
        Urutan Anak Pria
        <input
          id="urutanPria"
          bind:value={mempelai.pria.urutan}
          class="w-full border p-2 rounded mt-1"
        />
      </label>

      <label class="block">
        Urutan Anak Wanita
        <input
          id="urutanWanita"
          bind:value={mempelai.wanita.urutan}
          class="w-full border p-2 rounded mt-1"
        />
      </label>
    </div>

    <!-- Nama Ayah -->
    <div class="grid grid-cols-2 gap-4">
      <label class="block">
        Nama Ayah Pria
        <input
          id="ayahPria"
          bind:value={mempelai.pria.ayah}
          class="w-full border p-2 rounded mt-1"
        />
      </label>

      <label class="block">
        Nama Ayah Wanita
        <input
          id="ayahWanita"
          bind:value={mempelai.wanita.ayah}
          class="w-full border p-2 rounded mt-1"
        />
      </label>
    </div>

    <!-- Nama Ibu -->
    <div class="grid grid-cols-2 gap-4">
      <label class="block">
        Nama Ibu Pria
        <input
          id="ibuPria"
          bind:value={mempelai.pria.ibu}
          class="w-full border p-2 rounded mt-1"
        />
      </label>

      <label class="block">
        Nama Ibu Wanita
        <input
          id="ibuWanita"
          bind:value={mempelai.wanita.ibu}
          class="w-full border p-2 rounded mt-1"
        />
      </label>
    </div>

    <!-- IG -->
    <div class="grid grid-cols-2 gap-4">
      <label class="block">
        IG Pria (opsional)
        <input
          id="igPria"
          bind:value={mempelai.pria.ig}
          class="w-full border p-2 rounded mt-1"
          placeholder="@username"
        />
      </label>

      <label class="block">
        IG Wanita (opsional)
        <input
          id="igWanita"
          bind:value={mempelai.wanita.ig}
          class="w-full border p-2 rounded mt-1"
          placeholder="@username"
        />
      </label>
    </div>
  </fieldset>

  <!-- ACARA -->
  <fieldset class="p-4 border rounded-lg space-y-4">
    <legend class="font-semibold text-lg">Acara</legend>
    {#each acara as item, index}
      <div class="grid grid-cols-2 gap-4 mb-2">
        <input
          bind:value={acara[index].nama}
          placeholder="Nama Acara"
          class="w-full border p-2 rounded"
        />
        <input
          type="date"
          bind:value={acara[index].tanggal}
          class="w-full border p-2 rounded"
        />
      </div>
      <div class="grid grid-cols-2 gap-4 mb-4">
        <input
          type="time"
          bind:value={acara[index].mulai}
          class="w-full border p-2 rounded"
        />
        <input
          type="time"
          bind:value={acara[index].selesai}
          class="w-full border p-2 rounded"
        />
      </div>
      <div class="grid grid-cols-2 gap-4 mb-4">
        <input
          bind:value={acara[index].tempat}
          placeholder="Tempat"
          class="w-full border p-2 rounded"
        />
        <input
          bind:value={acara[index].alamat}
          placeholder="Alamat"
          class="w-full border p-2 rounded"
        />
      </div>
    {/each}
  </fieldset>

  <!-- TEMA & RSVP -->
  <fieldset class="p-4 border rounded-lg space-y-4">
    <legend class="font-semibold text-lg">Pengaturan Tema</legend>

    <!-- Tema -->
    <label class="block">
      Tema
      <select
        id="tema"
        bind:value={tema}
        class="w-full border p-2 rounded mt-1"
        aria-label="Pilih tema undangan"
      >
        <option value="basic">Basic</option>
        <option value="adat">Adat</option>
        <option value="floral">Floral</option>
        <option value="luxury">Luxury</option>
        <option value="animasi">Animasi</option>
      </select>
    </label>

    <!-- RSVP URL -->
    <label class="block">
      RSVP URL (opsional)
      <input
        id="rsvp_url"
        bind:value={rsvp_url}
        class="w-full border p-2 rounded mt-1"
        placeholder="https://contoh.com/rsvp"
      />
    </label>
  </fieldset>

  <!-- FOTO COVER -->
  <fieldset class="p-4 border rounded-lg space-y-4">
    <legend class="font-semibold text-lg">Foto Cover</legend>

    <label class="block">
      Pilih Foto Cover
      <input
        id="fotoCover"
        type="file"
        accept="image/*"
        on:change={handleCoverChange}
        class="w-full border p-2 rounded mt-1"
        aria-label="Upload foto cover undangan"
      />
    </label>

    {#if previewCover}
      <img
        src={previewCover}
        alt="Pratinjau foto cover undangan"
        class="mt-2 w-full h-48 object-cover rounded-lg shadow-md"
      />
    {/if}
  </fieldset>

  <!-- GALERI -->
  <fieldset class="p-4 border rounded-lg space-y-4">
    <legend class="font-semibold text-lg">Galeri</legend>

    <!-- Input upload -->
    <label class="block">
      Upload Foto Galeri
      <input
        id="galeri"
        type="file"
        multiple
        accept="image/*"
        on:change={handleFileChange}
        class="w-full border p-2 rounded mt-1"
        aria-label="Upload foto-foto galeri"
      />
    </label>

    <!-- Preview foto galeri -->
    {#if galeri && galeri.length > 0}
      <div class="flex overflow-x-auto space-x-3 mt-2 pb-2">
        {#each galeri as file, i}
          <div
            class="relative w-[120px] h-[120px] border rounded-lg overflow-hidden flex-shrink-0"
          >
            <!-- Tombol buka crop modal -->
            <button
              type="button"
              class="w-full h-full p-0 border-0 bg-transparent cursor-pointer"
              on:click={() => openCropModal(file)}
              aria-label={`Edit foto galeri ${i + 1}`}
            >
              <img
                src={URL.createObjectURL(file)}
                alt={`Foto galeri ${i + 1}`}
                class="w-full h-full object-cover"
              />
            </button>

            <!-- Tombol hapus -->
            <button
              type="button"
              aria-label={`Hapus foto galeri ${i + 1}`}
              class="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400"
              on:click={() => removeImage(i)}
            >
              ✕
            </button>
          </div>
        {/each}
      </div>
    {/if}
  </fieldset>

  <!-- MODAL CROP -->
  {#if showModal}
    <div
      class="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
    >
      <div class="bg-white p-6 rounded-xl shadow-xl max-w-lg w-full">
        <h2 class="text-xl font-semibold mb-3 text-center">Crop Gambar</h2>
        <div class="w-full h-[400px] overflow-hidden rounded-lg border">
          <img
            id="crop-image"
            src={selectedImage}
            alt="Crop"
            class="max-w-full"
          />
        </div>
        <div class="flex justify-end gap-3 mt-4">
          <button
            type="button"
            class="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400"
            on:click={() => (showModal = false)}>Batal</button
          >
          <button
            type="button"
            class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            on:click={handleCrop}>Simpan</button
          >
        </div>
      </div>
    </div>
  {/if}

  <button
    type="submit"
    disabled={uploading}
    class="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:opacity-50"
  >
    {uploading ? "Mengunggah..." : "Simpan Data"}
  </button>

  {#if message}
    <p class="text-center mt-2 text-gray-700">{message}</p>
  {/if}
</form>

<script>
  import { db } from "$lib/firebase";
  import { doc, setDoc, serverTimestamp } from "firebase/firestore";
  import { supabase } from "$lib/supabase";
  import Cropper from "cropperjs";
  import "cropperjs/dist/cropper.css";
  import { tick } from "svelte";

  // ======================
  // MEMPELAI
  // ======================
  let mempelai = {
    pria: { nama: "", panggilan: "", urutan: "", ayah: "", ibu: "", ig: "" },
    wanita: { nama: "", panggilan: "", urutan: "", ayah: "", ibu: "", ig: "" },
  };

  // ======================
  // ACARA
  // ======================
  let acara = [
    {
      nama: "Akad",
      tanggal: "",
      mulai: "",
      selesai: "",
      tempat: "",
      alamat: "",
    },
    {
      nama: "Resepsi",
      tanggal: "",
      mulai: "",
      selesai: "",
      tempat: "",
      alamat: "",
    },
  ];

  // ======================
  // TEMA & SLUG
  // ======================
  let tema = "luxury";
  let slug = "";
  $: slug = generateSlug(mempelai.pria.panggilan, mempelai.wanita.panggilan);

  function generateSlug(priaPanggilan, wanitaPanggilan) {
    if (!priaPanggilan || !wanitaPanggilan) return "";
    const slugify = (str) =>
      str
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    return `${slugify(wanitaPanggilan)}-${slugify(priaPanggilan)}`;
    // biar urutannya sama kayak halaman undangan
  }

  let rsvp_url = "";

  // ======================
  // FOTO
  // ======================
  let foto_cover = null;
  let galeri = [];
  let previewCover = "";
  let showModal = false;
  let selectedImage = null;
  let cropper;

  let uploading = false;
  let message = "";

  // ======================
  // SUPABASE UPLOAD
  // ======================
  async function uploadToSupabase(file, folder, slug) {
    const fileName = `${Date.now()}-${file.name}`;
    const path = `${slug}/${fileName}`;
    const { data, error } = await supabase.storage
      .from(folder)
      .upload(path, file);
    if (error) throw error;
    const { data: urlData } = supabase.storage.from(folder).getPublicUrl(path);
    return urlData.publicUrl;
  }

  function handleCoverChange(e) {
    const file = e.target.files[0];
    foto_cover = file;
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => (previewCover = ev.target.result);
      reader.readAsDataURL(file);
    } else previewCover = "";
  }

  function handleFileChange(e) {
    const files = Array.from(e.target.files);
    galeri = [...galeri, ...files];
  }

  async function openCropModal(file) {
    selectedImage = URL.createObjectURL(file);
    showModal = true;
    await tick();
    initCropper();
  }

  function initCropper() {
    const image = document.getElementById("crop-image");
    if (!image) return;
    if (cropper) cropper.destroy();
    cropper = new Cropper(image, {
      aspectRatio: 1,
      viewMode: 1,
      dragMode: "move",
      autoCropArea: 1,
    });
  }

  async function handleCrop() {
    if (cropper) {
      const canvas = cropper.getCroppedCanvas({ width: 800, height: 800 });
      canvas.toBlob((blob) => {
        const croppedFile = new File([blob], "cropped.jpg", {
          type: "image/jpeg",
        });
        galeri = [...galeri, croppedFile];
      }, "image/jpeg");
    }
    showModal = false;
  }

  function removeImage(index) {
    galeri = galeri.filter((_, i) => i !== index);
  }

  // ======================
  // SUBMIT FORM
  // ======================
  async function handleSubmit(e) {
    e.preventDefault();
    if (!slug) {
      message = "❌ Nama pengantin belum lengkap.";
      return;
    }

    uploading = true;
    message = "Mengunggah data...";

    try {
      // Upload foto cover
      let fotoCoverUrl = "";
      if (foto_cover) {
        fotoCoverUrl = await uploadToSupabase(
          foto_cover,
          "wedding-cover",
          slug,
        );
      }

      // Upload galeri
      const galeriUrls = [];
      for (const file of galeri) {
        const url = await uploadToSupabase(file, "wedding-photos", slug);
        galeriUrls.push(url);
      }

      // Simpan ke Firebase
      await setDoc(
        doc(db, "DataWedding", slug),
        {
          mempelai,
          acara,
          tema,
          rsvp_url,
          foto_cover: fotoCoverUrl,
          galeri: galeriUrls,
          slug,
          timestamp: serverTimestamp(),
        },
        { merge: true }, // field baru otomatis ditambahkan tanpa hapus field lama
      );

      message = "✅ Data berhasil disimpan!";

      // reset form
      mempelai = {
        pria: {
          nama: "",
          panggilan: "",
          urutan: "",
          ayah: "",
          ibu: "",
          ig: "",
        },
        wanita: {
          nama: "",
          panggilan: "",
          urutan: "",
          ayah: "",
          ibu: "",
          ig: "",
        },
      };
      acara = [
        {
          nama: "Akad",
          tanggal: "",
          mulai: "",
          selesai: "",
          tempat: "",
          alamat: "",
        },
        {
          nama: "Resepsi",
          tanggal: "",
          mulai: "",
          selesai: "",
          tempat: "",
          alamat: "",
        },
      ];
      foto_cover = null;
      galeri = [];
      previewCover = "";
    } catch (err) {
      console.error(err);
      message = "❌ Terjadi kesalahan: " + err.message;
    } finally {
      uploading = false;
    }
  }
</script>
