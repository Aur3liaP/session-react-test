type CarouselButtonProps = {
  direction: "left" | "right";
  carouselRef: React.RefObject<HTMLDivElement | null>;
};

export default function CarouselButton({
  direction,
  carouselRef,
}: CarouselButtonProps) {
  const scroll = () => {
    if (!carouselRef.current) return
    carouselRef.current.scrollBy({
      left: direction === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  return (
    <>
      <button
        onClick={scroll}
        className={`btn btn-circle absolute top-1/2 -translate-y-1/2 z-10 ${direction === "left" ? "left-0" : "right-0"}`}
      >
        {direction === "left" ? "❮" : "❯"}
      </button>
    </>
  );
}
