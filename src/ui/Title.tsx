import { TitleProps } from "@/types/interfaces";

export const Title = ({ text, className }: TitleProps) => {
  return <h1 className={className}>{text}</h1>;
};
