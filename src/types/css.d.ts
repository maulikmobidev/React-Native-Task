// Allow importing CSS modules (e.g. import classes from './foo.module.css')
declare module '*.module.css' {
  const classes: { [className: string]: string };
  export default classes;
}

// Allow global CSS side-effect imports (e.g. import '@/global.css')
declare module '*.css' {
  const styles: { [className: string]: string };
  export default styles;
}
