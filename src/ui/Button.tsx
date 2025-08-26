interface ButtonProps {
  title: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

export const Button = ({ title, className, onClick, type }: ButtonProps) => {
  return (
    <div>
      <button className={className} onClick={onClick} type={type}>
        {title}
      </button>
    </div>
  );
};
