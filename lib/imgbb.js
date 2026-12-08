export async function uploadToImgbb(file) {
  const key = process.env.NEXT_PUBLIC_IMGBB_KEY;
  if (!key) {
    throw new Error("imgbb key missing. Add NEXT_PUBLIC_IMGBB_KEY to .env.local and restart the client.");
  }
  if (file.size > 16 * 1024 * 1024) {
    throw new Error("Image is too large (max 16 MB)");
  }

  const form = new FormData();
  form.append("image", file);

  let res;
  try {
    res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, {
      method: "POST",
      body: form,
    });
  } catch {
    throw new Error("Could not reach imgbb. Check your internet connection.");
  }

  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.success) {
    throw new Error(json?.error?.message || "Image upload failed");
  }
  return json.data.display_url || json.data.url;
}