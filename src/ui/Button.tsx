import { ButtonProps } from "@/types/interfaces";

export const Button = ({ title, className, onClick, type, disabled }: ButtonProps) => {
  return (
    <div>
      <button className={className} onClick={onClick} type={type} disabled={disabled}>
        {title}
      </button>
    </div>
  );
};
