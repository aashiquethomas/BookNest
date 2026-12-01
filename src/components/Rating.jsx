import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { faStar as faStarEmpty } from '@fortawesome/free-regular-svg-icons';

// Shows 5 stars. "count" is optional - when given, the average and review count are shown too
function Rating({ value = 0, count }) {
  const rounded = Math.round(value)

  return (
    <span className="text-nowrap">
      {[1, 2, 3, 4, 5].map((star) => (
        <FontAwesomeIcon
          key={star}
          icon={star <= rounded ? faStar : faStarEmpty}
          className="text-warning me-1"
        />
      ))}
      {count !== undefined && (
        <small className="text-muted ms-1">
          {count > 0 ? `${value.toFixed(1)} (${count})` : 'No reviews yet'}
        </small>
      )}
    </span>
  )
}

export default Rating
