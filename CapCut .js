const rawBody = $response && $response.body;
if (!rawBody) {
  $done({});
} else {
  try {
    const data = JSON.parse(rawBody);
    if (data && typeof data === "object") {
      if ("is_pro" in data) data.is_pro = true;
      if ("is_premium" in data) data.is_premium = true;
      if ("is_vip" in data) data.is_vip = true;
      if ("vip" in data) data.vip = true;
    }
    $done({ body: JSON.stringify(data) });
  } catch (err) {
    $done({});
  }
}
