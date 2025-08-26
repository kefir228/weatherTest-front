interface InputProps {
  title: string;
  name?: string;
  placeholder?: string;
  type: string;
  className: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
}

const Input = ({ title, placeholder, type, className, value, onChange, onBlur, error, name }: InputProps) => {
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
      />
      {error && <div className="text-[#FFC1CB] text-[16px] pl-4">{error}</div>}
    </div>
  );
};

export default Input;
