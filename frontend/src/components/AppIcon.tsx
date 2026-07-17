type AppIconProps = {
  src: string
  alt: string
  size?: number
}

export default function AppIcon({ src, alt, size = 22 }: AppIconProps) {
  return (
    <img
      src={src}
      alt={alt}
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        display: "block",
      }}
    />
  )
}