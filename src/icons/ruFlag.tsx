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
      <g clipPath="url(#clip0_6625_435969)">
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
            fill="#0034A9"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0 13.336h28v6.667H0v-6.667z"
            fill="#D7280F"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0 0h28v6.667H0V0z"
            fill="#fff"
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
        <clipPath id="clip0_6625_435969">
          <path fill="#fff" d="M0 0H28V20H0z" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default SvgComponent;
