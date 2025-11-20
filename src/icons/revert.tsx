import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 16}
      height={props.height ?? 16}
      viewBox='0 0 16 16'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M12.078 4.4H4.96a2.962 2.962 0 00-2.958 2.957.562.562 0 001.125 0 1.835 1.835 0 011.833-1.833h7.12l-1.423 1.428a.57.57 0 00.02.835.563.563 0 00.764-.029l2.39-2.388a.579.579 0 000-.818l-2.39-2.387a.564.564 0 00-.96.398.563.563 0 00.165.398L12.078 4.4zm-8.156 7.2h7.119a2.962 2.962 0 002.958-2.957.563.563 0 00-1.125 0 1.835 1.835 0 01-1.833 1.833H3.92l1.423-1.428a.57.57 0 00-.02-.835.562.562 0 00-.764.029L2.17 10.63a.578.578 0 000 .817l2.39 2.389a.563.563 0 00.795-.797L3.922 11.6z'
        fill={props.color ?? '#FA791D'}
      />
    </svg>
  )
}

export default SvgComponent
