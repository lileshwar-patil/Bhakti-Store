
import React from 'react';

export const HomeIcon: React.FC<{ className?: string }> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h7.5" />
    </svg>
);

export const ProductsIcon: React.FC<{ className?: string }> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
    </svg>
);

export const CartIcon: React.FC<{ className?: string }> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c.51 0 .962-.343 1.087-.835l1.838-5.513c.243-.728-.364-1.435-1.135-1.435H6.75M7.5 14.25L5.106 5.165A1.125 1.125 0 004.022 4.5H2.25" />
    </svg>
);

export const UserIcon: React.FC<{ className?: string }> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </svg>
);

export const ChatIcon: React.FC<{ className?: string }> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.76 9.76 0 01-2.53-.388m-5.12-3.07a8.25 8.25 0 01-3.344-5.244c0-4.556 4.03-8.25 9-8.25 4.97 0 9 3.694 9 8.25a8.25 8.25 0 01-1.613 4.912" />
    </svg>
);

export const SunIcon: React.FC<{ className?: string }> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
  </svg>
);

export const MoonIcon: React.FC<{ className?: string }> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
  </svg>
);

export const TrashIcon: React.FC<{ className?: string }> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.067-2.09 1.02-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
);

export const OmIcon: React.FC<{ className?: string }> = (props) => (
    <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M64 5.33c-32.4 0-58.67 26.27-58.67 58.67s26.27 58.67 58.67 58.67 58.67-26.27 58.67-58.67S96.4 5.33 64 5.33zm0 5.34c29.46 0 53.33 23.87 53.33 53.33s-23.87 53.33-53.33 53.33S10.67 93.46 10.67 64 34.54 10.67 64 10.67z" fill="currentColor"/>
        <path d="M51.2 37.01c-5.89 0-9.45 2.8-9.45 8.78 0 3.73 2.11 5.92 4.48 7.31 4.37 2.53 11.2 5.07 11.2 10.29 0 4.13-3.07 6.67-7.84 6.67-5.6 0-9.87-2.93-9.87-8.27 0-.93.13-1.87.4-2.8h-6.27a13.3 13.3 0 00-.66 4.4c0 8.54 6.8 13.6 16.4 13.6 9.73 0 15.6-5.2 15.6-12.27 0-5.73-3.73-8.8-8.8-11.2-3.87-1.87-8.93-3.73-8.93-7.07 0-2.4 1.6-4.13 4.53-4.13 3.33 0 5.47 1.73 5.47 4.93 0 .8-.13 1.73-.27 2.53h5.87c.26-.93.53-2.01.53-3.08 0-6.8-5.06-10.92-12.4-10.92zM74.13 37.33c-1.33 0-2.53.13-3.6.4l2.53 7.33h.13c1.6-3.86 3.6-4.66 5.87-4.66v5.87c-1.07 0-2.27.26-3.07 1.86l-6.26 15.47h-5.87L70.13 37.6c1.2-.27 2.4-.4 3.6-.4h.4zM96.24 49.37c-.18.57-.36 1.1-.54 1.63l-2.05 6.13a11.53 11.53 0 01-1.46 3.6c-1.45 2.53-3.46 3.73-6 3.73v-5.46c.8 0 1.6-.27 2.13-1.2l.27-.67c.67-1.6 1.2-3.33 1.6-5.2h-3.86l-3.34 16.4h-5.86l6.8-23.06c4.54-1.2 8.4-3.87 11.2-7.87h6.01l-4.94 11.87zM34.8 47.73c2.4 2.8 5.6 4.54 9.6 4.54 3.73 0 5.73-1.47 5.73-3.73s-2-3.6-5.73-3.6c-2.8 0-5.87 1.07-9.6 3.47v-4.53c4.13-1.87 7.86-2.67 11.2-2.67 8.13 0 12 4.4 12 10.13 0 4.8-2.67 8.54-8.13 10.14v-4.4c4.13-.8 6.53-3.07 6.53-6.4 0-2.67-1.74-4.27-5.07-4.27-2.67 0-5.47 1.2-8.53 3.6z" fill="currentColor"/>
    </svg>
);

export const SendIcon: React.FC<{ className?: string }> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
    </svg>
);
