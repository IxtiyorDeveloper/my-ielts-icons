import React, { FC } from "react";
import { IIconProps } from "types";

const Icon: FC<IIconProps> = (props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 12}
      height={props.height || 12}
      fill="none"
      viewBox="0 0 12 12"
    >
      <path
        fill={props.color || "#6084FF"}
        fillRule="evenodd"
        d="M6 9.49l-3.88 1.843.805-4.08L0 4.261l4.12-.514L6 0l1.88 3.747 4.12.514-2.925 2.992.806 4.08L6 9.49z"
        clipRule="evenodd"
      ></path>
    </svg>
  );
};

export default Icon;
