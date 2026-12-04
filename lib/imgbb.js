export async function uploadToImgbb(file) {
  const form = new FormData();
  form.append("image", file);
  const res = await fetch(
    `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`,
    { method: "POST", body: form }
  );
  const json = await res.json();
  if (!json.success) throw new Error("Image upload failed");
  return json.data.url;
}