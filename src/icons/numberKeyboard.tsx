import * as React from "react";
import { IIconProps } from "types";

function NumberKeyboardSvg(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 19}
      height={props.height ?? 24}
      viewBox="0 0 19 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <circle cx={1.5} cy={1.5} r={1.5} fill={props.color ?? "#777E91"} />
      <circle cx={1.5} cy={8.5} r={1.5} fill={props.color ?? "#777E91"} />
      <circle cx={1.5} cy={15.5} r={1.5} fill={props.color ?? "#777E91"} />
      <circle cx={9.5} cy={1.5} r={1.5} fill={props.color ?? "#777E91"} />
      <circle cx={9.5} cy={8.5} r={1.5} fill={props.color ?? "#777E91"} />
      <circle cx={9.5} cy={15.5} r={1.5} fill={props.color ?? "#777E91"} />
      <circle cx={9.5} cy={22.5} r={1.5} fill={props.color ?? "#777E91"} />
      <circle cx={17.5} cy={1.5} r={1.5} fill={props.color ?? "#777E91"} />
      <circle cx={17.5} cy={8.5} r={1.5} fill={props.color ?? "#777E91"} />
      <circle cx={17.5} cy={15.5} r={1.5} fill={props.color ?? "#777E91"} />
    </svg>
  );
}

export default NumberKeyboardSvg;
