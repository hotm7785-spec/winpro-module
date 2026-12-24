const rawBody = $response && $response.body;
if (!rawBody) {
  $done({});
} else {
  try {
    const data = JSON.parse(rawBody);
    if (data && typeof data === "object") {
      if ("is_pro" in data) data.is_pro = true;
      if ("is_premium" in data) data.is_premium = true;
      if ("expires_at" in data) data.expires_at = "2099-12-31T23:59:59Z";
    }
    $done({ body: JSON.stringify(data) });
  } catch (err) {
    $done({});
  }
}
