interface InputProps {
  label: string;
  placeholder: string;
  value: string;
  type?: "text" | "email" | "password" | "number" | "url";
  large?: boolean;
  onChange: (value: string) => void;
}

export default function InputField({
  label,
  placeholder,
  value,
  type = "text",
  large = false,
  onChange,
}: InputProps) {
  const baseStyles =
    "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200";
  const largeStyles = "min-h-[120px] resize-vertical";

  return (
    <div className="w-full">
      <label className="block text-lg font-medium text-white mb-2">
        {label}
      </label>

      {large ? (
        <textarea
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${baseStyles} ${largeStyles}`}
          rows={4}
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={baseStyles}
        />
      )}
    </div>
  );
}
