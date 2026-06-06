function Icon({ icon, iconType, alt = "icon", className = "" }) {
  // Jika iconType adalah "image" atau icon dimulai dengan "/" atau "http", tampilkan gambar
  const isImage = iconType === "image" || 
                  (typeof icon === "string" && (icon.startsWith("/") || icon.startsWith("http")));

  if (isImage) {
    return (
      <img 
        src={icon} 
        alt={alt}
        className={`icon-image ${className}`}
      />
    );
  }

  // Jika bukan gambar, tampilkan sebagai emoji/text
  return (
    <span className={`icon-emoji ${className}`}>
      {icon}
    </span>
  );
}

export default Icon;
