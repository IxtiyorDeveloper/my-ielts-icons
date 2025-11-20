import * as React from "react";
import { IIconProps } from "types";

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={28}
      height={20}
      viewBox="0 0 28 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_6625_435967)">
        <mask
          id="a"
          style={{
            maskType: "alpha",
          }}
          maskUnits="userSpaceOnUse"
          x={0}
          y={0}
          width={28}
          height={20}
        >
          <path
            d="M25.333 0H2.667A2.667 2.667 0 000 2.667v14.666A2.667 2.667 0 002.667 20h22.666A2.667 2.667 0 0028 17.333V2.667A2.667 2.667 0 0025.333 0z"
            fill="#fff"
          />
        </mask>
        <g mask="url(#a)">
          <path
            d="M25.333 0H2.667A2.667 2.667 0 000 2.667v14.666A2.667 2.667 0 002.667 20h22.666A2.667 2.667 0 0028 17.333V2.667A2.667 2.667 0 0025.333 0z"
            fill="#fff"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0 0h12v9.333H0V0z"
            fill="#444379"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M1.334 1.336v1.333h1.333V1.336H1.334zm2.667 0v1.333h1.333V1.336H4.001zm2.666 0v1.333h1.334V1.336H6.667zm2.667 0v1.333h1.333V1.336H9.334zM8.001 2.669v1.334h1.333V2.669H8.001zm-2.667 0v1.334h1.333V2.669H5.334zm-2.667 0v1.334h1.334V2.669H2.667zM1.334 4.003v1.333h1.333V4.003H1.334zm2.667 0v1.333h1.333V4.003H4.001zm2.666 0v1.333h1.334V4.003H6.667zm2.667 0v1.333h1.333V4.003H9.334zm-8 2.666v1.334h1.333V6.669H1.334zm2.667 0v1.334h1.333V6.669H4.001zm2.666 0v1.334h1.334V6.669H6.667zm2.667 0v1.334h1.333V6.669H9.334zM8.001 5.336v1.333h1.333V5.336H8.001zm-2.667 0v1.333h1.333V5.336H5.334zm-2.667 0v1.333h1.334V5.336H2.667z"
            fill="#A7B6E7"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 0v1.333h16V0H12zm0 2.667V4h16V2.667H12zm0 2.666v1.334h16V5.333H12zM12 8v1.333h16V8H12zM0 10.667V12h28v-1.333H0zm0 2.666v1.334h28v-1.334H0zM0 16v1.333h28V16H0zm0 2.667V20h28v-1.333H0z"
            fill="#ED4C49"
          />
          <path
            d="M25.333.664H2.666a2 2 0 00-2 2v14.667a2 2 0 002 2h22.667a2 2 0 002-2V2.664a2 2 0 00-2-2z"
            stroke="#000"
            strokeOpacity={0.1}
            strokeWidth={1.33333}
          />
        </g>
      </g>
      <defs>
        <clipPath id="clip0_6625_435967">
          <path fill="#fff" d="M0 0H28V20H0z" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default SvgComponent;
