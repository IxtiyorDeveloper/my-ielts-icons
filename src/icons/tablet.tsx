import * as React from 'react'
import { IIconProps } from 'types'

function TabletSvg(props: IIconProps) {
  return (
    <svg
      width={props.width ?? '33'}
      height={props.height ?? '32'}
      viewBox='0 0 33 32'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M21.9583 6H10.2916C9.14165 6 8.20831 6.93333 8.20831 8.08333V23.9167C8.20831 25.0667 9.14165 26 10.2916 26H21.9583C23.1083 26 24.0416 25.0667 24.0416 23.9167V8.08333C24.0416 6.93333 23.1083 6 21.9583 6ZM16.125 25.1667C15.4333 25.1667 14.875 24.6083 14.875 23.9167C14.875 23.225 15.4333 22.6667 16.125 22.6667C16.8166 22.6667 17.375 23.225 17.375 23.9167C17.375 24.6083 16.8166 25.1667 16.125 25.1667ZM22.375 21.8333H9.87498V8.5H22.375V21.8333Z'
        fill={props.color ?? '#353945'}
      />
    </svg>
  )
}

export default TabletSvg
