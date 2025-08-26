import React from "react";

interface ModalWrapperProps {
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
  childClassName?: string;
}

const ModalWrapper = ({ children, onClose, className, childClassName }: ModalWrapperProps) => {
  return (
    <div className={className} onClick={onClose}>
      <div className={childClassName} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
};

export default ModalWrapper;
