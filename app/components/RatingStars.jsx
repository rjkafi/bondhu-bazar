// components/RatingStars.jsx
export default function RatingStars({ rating, size = "md" }) {
  const fullStars = Math.floor(rating);     // পূর্ণ স্টার সংখ্যা
  const hasHalf = rating % 1 >= 0.25 && rating % 1 < 0.75; // অর্ধেক স্টার কিনা
  const roundedStars = Math.round(rating); // fallback যদি exact পূর্ণের কাছাকাছি হয়

  return (
    <div className={`rating rating-${size} flex items-center`}>
      {/* Full Stars */}
      {[...Array(fullStars)].map((_, i) => (
        <input
          key={`full-${i}`}
          type="radio"
          className="mask mask-star-2 bg-orange-400"
          defaultChecked
          readOnly
        />
      ))}

      {/* Half Star */}
      {hasHalf && (
        <input
          type="radio"
          className="mask mask-star-2 mask-half-1 bg-orange-400"
          defaultChecked
          readOnly
        />
      )}

      {/* Empty Stars */}
      {[...Array(5 - fullStars - (hasHalf ? 1 : 0))].map((_, i) => (
        <input
          key={`empty-${i}`}
          type="radio"
          className="mask mask-star-2 bg-orange-400"
          readOnly
        />
      ))}

    </div>
  );
}
