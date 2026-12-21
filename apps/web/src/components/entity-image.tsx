import { cn } from "cn";

/** Miniatura de um brawler ou mapa. Sem imagem no catálogo, mostra as duas primeiras letras */
export function EntityImage({
  name,
  imageUrl,
  className,
  alt = "",
}: {
  name: string;
  imageUrl: string | null;
  className?: string;
  alt?: string;
}) {
  const frame = "shrink-0 rounded-sm border-2 border-black bg-black/40";
  if (!imageUrl) {
    return (
      <div className={cn(frame, "grid place-items-center font-heading", className)}>
        {name.slice(0, 2)}
      </div>
    );
  }
  return (
    <img
      src={imageUrl}
      alt={alt}
      width={48}
      height={48}
      loading="lazy"
      // Com CORS o service worker guarda o tamanho real da imagem; sem, o navegador reserva vários MB para cada
      crossOrigin="anonymous"
      className={cn(frame, "object-cover", className)}
    />
  );
}
