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
        d="M13.498 1c-.2 0-.399.07-.54.21l-.75.751a.77.77 0 0 0 0 1.079l2.252 2.252a.771.771 0 0 0 1.078 0l.75-.751c.141-.14.212-.34.212-.54 0-.558-.243-1.32-.962-2.04-.72-.719-1.481-.961-2.04-.961Zm-5.253.75c-.6 0-1.207.223-1.665.68L4.947 3.982l-.454.011a.75.75 0 0 0 0 1.501h.75a.815.815 0 0 0 .553-.234l1.84-1.752c.328-.329.865-.351 1.193-.022l.565.543-6.19 6.187c-.423.423-.766 1.264-1.126 2.509-.15.522-.272 1.087-.4 1.642l-.163.75a.73.73 0 0 0 .867.868c.04-.008.557-.12.751-.164.555-.128 1.12-.248 1.642-.4 1.245-.36 2.086-.702 2.509-1.125l6.73-6.754a.74.74 0 0 0 0-1.055l-2.978-2.931-.047-.046L9.91 2.43a2.345 2.345 0 0 0-1.665-.68Z"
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
        <feBlend in2="shape" result="effect1_innerShadow_7747_528926" />
      </filter>
    </defs>
  </svg>
);
export default SvgComponent;
