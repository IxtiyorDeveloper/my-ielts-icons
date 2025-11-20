import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={18}
    fill="none"
    {...props}
  >
    <g filter="url(#a)">
      <path
        fill="#777E91"
        d="M6.004 1.516a.75.75 0 0 0-.75.75 3 3 0 0 0-3 3v7.5a3 3 0 0 0 3 3h7.5a3 3 0 0 0 3-3v-7.5a3 3 0 0 0-3-3 .75.75 0 0 0-1.5 0h-4.5a.75.75 0 0 0-.75-.75Zm0 3.75h6a.75.75 0 0 1 0 1.5h-6a.75.75 0 0 1 0-1.5Zm3.75 3.75a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Zm2.25 0a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Zm-6 3a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Zm2.25 0a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"
      />
    </g>
    <defs>
      <filter
        id="a"
        width={19}
        height={19}
        x={0}
        y={0}
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        />
        <feOffset dx={1} dy={1} />
        <feGaussianBlur stdDeviation={2} />
        <feComposite in2="hardAlpha" k2={-1} k3={1} operator="arithmetic" />
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.85 0" />
        <feBlend in2="shape" result="effect1_innerShadow_7747_528942" />
      </filter>
    </defs>
  </svg>
);
export default SvgComponent;
