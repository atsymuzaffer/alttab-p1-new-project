// Formun üstünde gösterilen, belirli bir alana ait olmayan hatalar.
import { Icon } from "./ui/Icon";

export function FormErrors({ errors }: { errors: string[] }) {
  if (errors.length === 0) return null;

  return (
    <div className="form-errors" role="alert">
      <Icon name="alert" />
      <ul>
        {errors.map((error) => (
          <li key={error}>{error}</li>
        ))}
      </ul>
    </div>
  );
}
