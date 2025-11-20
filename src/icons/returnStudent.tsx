import * as React from "react";
import { IIconProps } from "types";

const SvgComponent = (props: IIconProps) => (
  <svg
    viewBox="0 0 18 18"
    width={18}
    height={18}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M3.207 9.725a5.792 5.792 0 1 0 5.792-5.791H3.93M6.106 1.762 3.934 3.934M6.106 6.106 3.934 3.934"
      stroke="#23262F"
      strokeWidth={1.184}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.13 6.992a1.579 1.579 0 1 1 0 3.158 1.579 1.579 0 0 1 0-3.158M11.897 12.621a1.525 1.525 0 0 0-.382-.556v0a1.526 1.526 0 0 0-1.038-.409h-2.95c-.386 0-.757.146-1.04.409v0a1.539 1.539 0 0 0-.382.556"
      stroke="#23262F"
      strokeWidth={1.184}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
