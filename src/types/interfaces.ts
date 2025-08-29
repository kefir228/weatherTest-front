export interface ButtonProps {
  title: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export interface InputProps {
  title: string;
  name?: string;
  placeholder?: string;
  type: string;
  className: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
}

export interface ModalWrapperProps {
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
  childClassName?: string;
}

export interface TitleProps {
  text: string;
  className: string;
}

export interface WeatherProps {
  data: {
    city: string;
    temperature: number;
    weather: string;
    humidity: number;
    windSpeed: number;
    icon: string;
  };
}
