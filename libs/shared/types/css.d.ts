// libs/shared/types/css.d.ts
declare module 'csstype' {
  interface Properties {
    [key: `--${string}`]: string | number | undefined;
  }
}