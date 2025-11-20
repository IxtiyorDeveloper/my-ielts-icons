import * as React from "react";
import { IIconProps } from "types";

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={30}
      height={21}
      viewBox="0 0 30 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_6625_436027)">
        <mask
          id="a"
          style={{
            maskType: "alpha",
          }}
          maskUnits="userSpaceOnUse"
          x={-1}
          y={0}
          width={31}
          height={21}
        >
          <path
            d="M26.598 0h-23.8a2.8 2.8 0 00-2.8 2.8v15.4a2.8 2.8 0 002.8 2.8h23.8a2.8 2.8 0 002.8-2.8V2.8a2.8 2.8 0 00-2.8-2.8z"
            fill="#fff"
          />
        </mask>
        <g mask="url(#a)">
          <path
            d="M26.6 0H2.8A2.8 2.8 0 000 2.8v15.4A2.8 2.8 0 002.8 21h23.8a2.8 2.8 0 002.8-2.8V2.8A2.8 2.8 0 0026.6 0z"
            fill="#D4112A"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0 15.398h29.4v5.6H0v-5.6z"
            fill="#20BD42"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0 0h29.4v5.6H0V0z"
            fill="#02A3BD"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0 6.998h29.4v7H0v-7zM7 5.48a2.1 2.1 0 110-3.962A2.101 2.101 0 007 5.48z"
            fill="#fff"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8.398 2.798h1.4v1.4h-1.4v-1.4zm1.4-1.4h1.4v1.4h-1.4v-1.4zm1.4 1.4h1.4v1.4h-1.4v-1.4zm1.4-1.4h1.4v1.4h-1.4v-1.4zm1.4 1.4h1.4v1.4h-1.4v-1.4zm-1.4 1.4h1.4v1.4h-1.4v-1.4zm-2.8 0h1.4v1.4h-1.4v-1.4z"
            fill="#78CDDB"
          />
          <path
            d="M26.6.703H2.8a2.1 2.1 0 00-2.1 2.1v15.4c0 1.16.94 2.1 2.1 2.1h23.8a2.1 2.1 0 002.1-2.1v-15.4a2.1 2.1 0 00-2.1-2.1z"
            stroke="#000"
            strokeOpacity={0.1}
            strokeWidth={1.4}
          />
        </g>
      </g>
      <defs>
        <clipPath id="clip0_6625_436027">
          <path fill="#fff" d="M0 0H29.4V21H0z" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default SvgComponent;
