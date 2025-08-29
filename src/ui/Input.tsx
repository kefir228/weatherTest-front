import { InputProps } from "@/types/interfaces";

const Input = ({ title, placeholder, type, className, value, onChange, onBlur, error, name, disabled }: InputProps) => {
  return (
    <div className="flex flex-col gap-2">
      {title && <p className="text-[#242420] text-[21px] font-normal pl-3">{title}</p>}
      <input
        type={type}
        placeholder={placeholder}
        className={className}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        name={name}
        disabled={disabled}
      />
      {error && <div className="text-[#FFC1CB] text-[16px] pl-4">{error}</div>}
    </div>
  );
};

export default Input;
