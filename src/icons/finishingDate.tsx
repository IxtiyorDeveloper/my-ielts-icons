import * as React from "react";
import { FC } from "react";
import { IIconProps } from "../types";
const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 18}
    height={props.height || 18}
    fill="none"
    {...props}
  >
    <g filter="url(#a)">
      <path
        fill="#777E91"
        d="M6.005 1.512a.75.75 0 0 0-.75.75 3 3 0 0 0-3 3v.796l13.5-.046v-.75a3 3 0 0 0-3-3 .75.75 0 0 0-1.5 0h-4.5a.75.75 0 0 0-.75-.75Zm-3.75 6v5.25a3 3 0 0 0 3 3h7.5a3 3 0 0 0 3-3v-5.25h-13.5Zm9 1.5a.76.76 0 0 1 .54.21.772.772 0 0 1 0 1.079l-2.25 2.25a.772.772 0 0 1-1.08 0l-1.5-1.5a.772.772 0 0 1 0-1.079.772.772 0 0 1 1.08 0l.96.961 1.71-1.71a.76.76 0 0 1 .54-.211Z"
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
        <feBlend in2="shape" result="effect1_innerShadow_7926_561407" />
      </filter>
    </defs>
  </svg>
);
export default SvgComponent;
