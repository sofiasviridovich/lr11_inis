type RatingProps = {
  value: number;
  max?: number;
};

export default function Rating({ value, max = 5 }: RatingProps) {
  return (
    <div
      className="product-rating"
      role="img"
      aria-label={`Рейтинг ${value} из ${max}`}
    >
      {Array.from({ length: max }, (_, index) => (
        <span key={index} aria-hidden="true">
          {index < value ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
}
