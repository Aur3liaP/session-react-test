export default function Hero() {
  return (
    <>
      <div className="relative w-full">
        <img
          className="w-full h-full object-cover"
          src="/hero.jpg"
          alt="film"
        />
        <div className="absolute inset-0 bg-linear-to-b from-transparent to-[#252525] flex pt-4 justify-center">
          <h1 className="text-red-800 text-5xl md:text-8xl font-bold">Netofulixu</h1>
        </div>
      </div>
    </>
  );
}
