import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    width={props.width || 16}
    height={props.height || 16}
    fill="none"
    {...props}
  >
    <path
      stroke={props.color || "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.091}
      d="M7.239 8.764a8.423 8.423 0 0 1-1.759-2.54.5.5 0 0 1 .11-.55l.547-.546c.447-.447.447-1.08.056-1.47l-.782-.783a1.333 1.333 0 0 0-1.886 0l-.434.435c-.494.494-.7 1.206-.567 1.913.33 1.742 1.341 3.65 2.974 5.282 1.633 1.632 3.54 2.644 5.282 2.974.707.133 1.42-.073 1.913-.567l.434-.434c.521-.52.521-1.364 0-1.885l-.782-.782a1 1 0 0 0-1.414 0l-.602.603a.499.499 0 0 1-.55.11 8.44 8.44 0 0 1-2.54-1.76Z"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgComponent;
