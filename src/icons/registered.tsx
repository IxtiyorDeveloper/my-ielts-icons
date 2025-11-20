import * as React from "react";
import { IIconProps } from "../types";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={18}
    viewBox="0 0 18 18"
    fill="none"
    {...props}
  >
    <path
      fill="#FFB323"
      fillRule="evenodd"
      d="M.041 8.997a8.958 8.958 0 1 1 17.917 0 8.958 8.958 0 0 1-17.917 0Zm14.028 5.808a2.71 2.71 0 0 0-2.57-1.85h-5a2.71 2.71 0 0 0-2.569 1.85 7.677 7.677 0 0 0 5.07 1.9 7.676 7.676 0 0 0 5.069-1.9ZM8.999 2.539a3.958 3.958 0 1 0 0 7.917 3.958 3.958 0 0 0 0-7.917Z"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgComponent;
