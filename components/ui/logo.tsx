interface LogoProps {
  size?: number
}

export const Logo = ({ size = 128 }: LogoProps) => {
  return (
    <div
      className="flex items-center justify-center"
      style={{ width: size, height: size, background: "transparent" }}
    >
      <img
        src="/george1.space.logo.jpg"
        alt="Georg Links"
        className="w-full h-full object-contain"
        style={{
          background: "transparent",
          backgroundColor: "transparent",
          backgroundImage: "none",
        }}
      />
    </div>
  )
}
