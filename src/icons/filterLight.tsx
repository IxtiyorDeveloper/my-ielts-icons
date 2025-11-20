import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width ?? 16}
    height={props.height ?? 16}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12.995 2.167H3.002a.833.833 0 0 0-.636 1.372l3.177 3.75c.51.603.79 1.366.79 2.155v3.554a.833.833 0 0 0 1.182.757l1.666-.766a.833.833 0 0 0 .485-.758V9.445c0-.789.28-1.551.789-2.153l3.175-3.753a.833.833 0 0 0-.636-1.371ZM3.002.5h9.992c2.128 0 3.283 2.49 1.908 4.115l-3.175 3.752c-.254.301-.394.683-.394 1.077v2.787a2.5 2.5 0 0 1-1.455 2.272l-1.667.766c-1.656.762-3.545-.448-3.545-2.27V9.443c0-.394-.14-.776-.394-1.077L1.095 4.616C-.28 2.99.874.5 3.003.5Z"
      fill={props.color ?? "#23262F"}
    />
  </svg>
);

export default SvgComponent;
