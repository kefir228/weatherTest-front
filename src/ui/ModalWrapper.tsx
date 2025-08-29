import React from "react";

import { ModalWrapperProps } from "@/types/interfaces";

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
