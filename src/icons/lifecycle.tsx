import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
import { textColors } from "../styles/theme";

const LifeCycle: FC<IIconProps> = (props) => (
  <svg
    viewBox="0 0 20 20"
    width={props.width || 20}
    height={props.height || 20}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M5.898 18.173a4.087 4.087 0 1 0-4.086-4.086"
      stroke={props?.color ?? textColors.yourShadow}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5.903 18.177a4.08 4.08 0 0 1-1.721-.378l-2.515.534.526-2.52a4.084 4.084 0 0 1-.381-1.727M5.464 10.023A5.515 5.515 0 0 1 5 7.811c0-3.348 2.998-6.034 6.667-6.034 3.668 0 6.666 2.686 6.666 6.034 0 1.978-1.051 3.72-2.665 4.818l-.001 2.37-2.616-1.288a7.343 7.343 0 0 1-3.09-.068"
      stroke={props?.color ?? textColors.yourShadow}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default LifeCycle;
